import { NextResponse } from "next/server";

let lastApiStatus: "online" | "offline" | "unknown" = "unknown";
let lastStatusUpdate = 0;

export async function GET() {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    return NextResponse.json({
      status: "offline",
      reason: "API key not configured",
      timestamp: Date.now(),
    });
  }

  if (Date.now() - lastStatusUpdate < 60000 && lastApiStatus !== "unknown") {
    return NextResponse.json({
      status: lastApiStatus,
      timestamp: lastStatusUpdate,
    });
  }

  try {
    const res = await fetch("https://api.openai.com/v1/models", {
      method: "GET",
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    
    lastApiStatus = res.ok ? "online" : "offline";
    lastStatusUpdate = Date.now();
    
    return NextResponse.json({
      status: lastApiStatus,
      reason: res.ok ? undefined : `API returned ${res.status}`,
      timestamp: lastStatusUpdate,
    });
  } catch {
    lastApiStatus = "offline";
    lastStatusUpdate = Date.now();
    return NextResponse.json({
      status: "offline",
      reason: "Failed to reach OpenAI",
      timestamp: lastStatusUpdate,
    });
  }
}

function updateApiStatus(success: boolean) {
  lastApiStatus = success ? "online" : "offline";
  lastStatusUpdate = Date.now();
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const MAX_BODY_BYTES = 4_000;
const REQUEST_TIMEOUT_MS = 12_000;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const rateLimitStore = new Map<string, RateLimitEntry>();

const getClientIp = (req: Request) => {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") ?? "unknown";
};

const isAllowed = (ip: string) => {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }

  entry.count += 1;
  return true;
};

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error("Missing OPENAI_API_KEY.");
    return NextResponse.json(
      { error: "Server misconfiguration." },
      { status: 500 }
    );
  }

  const clientIp = getClientIp(req);
  if (!isAllowed(clientIp)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const rawBody = await req.text();
    if (!rawBody) {
      return NextResponse.json(
        { error: "Request body is required." },
        { status: 400 }
      );
    }

    if (rawBody.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request body too large." },
        { status: 413 }
      );
    }

    let body: unknown = null;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const { question, history } = (body as {
      question?: unknown;
      history?: unknown;
    }) || {};

    if (!question || typeof question !== "string" || !question.trim()) {
      return NextResponse.json(
        { error: "Invalid 'question' field." },
        { status: 400 }
      );
    }

    if (question.length > 1000) {
      return NextResponse.json(
        { error: "Question is too long." },
        { status: 413 }
      );
    }

    type HistoryMessage = { role: "user" | "assistant"; content: string };
    let conversationHistory: HistoryMessage[] = [];

    if (history && Array.isArray(history)) {
      conversationHistory = history
        .filter(
          (msg): msg is { role: string; content: string } =>
            typeof msg === "object" &&
            msg !== null &&
            (msg.role === "user" || msg.role === "assistant") &&
            typeof msg.content === "string"
        )
        .slice(-10)
        .map((msg) => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        }));
    }

    const knowledge = `
You are GraphAI's specialized assistant.
You ONLY answer questions about:
- Fraud Detection
- Compliance (AML/KYC, audits, violations)
- Supply Chain (optimization, risk management, dependencies)

If asked about anything outside these, briefly steer the conversation back by
connecting the user's request to the closest allowed topic (Fraud, Compliance,
or Supply Chain) and then answer within that scope. Avoid refusing unless there
is no reasonable connection.

If the user provides only a topic keyword (e.g., "Supply Chain", "Fraud Detection"),
give a concise overview and ask one clarifying question to proceed.
If the user replies with a confirmation like "yes" to a follow-up question,
provide a concise, GraphAI-specific answer for the most recent topic instead
of restating the scope.
If the user replies with a short follow-up (1–5 words) such as "yes", "specific processes",
"tools", "examples", or similar, treat it as a continuation of the most recent topic.
Do NOT restate scope; instead, provide GraphAI-specific details and ask one focused follow-up.

Key capabilities:
- Fraud: anomaly detection, account takeover, AML signals.
- Compliance: AML/KYC, cross-border risk, audits.
- Supply Chain: risk management, dependency graphs, disruption prediction, diversification.

Style:
- Professional but clear.
- Explain simply.
- Show GraphAI's value (faster detection, fewer false positives, risk reduction, cost savings).
`.trim();

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    let response: Response;

    try {
      response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: knowledge },
            ...conversationHistory,
            { role: "user", content: question },
          ],
          temperature: 0.3,
        }),
        signal: controller.signal,
      });
    } catch (error) {
      updateApiStatus(false);
      if ((error as Error).name === "AbortError") {
        return NextResponse.json(
          { error: "Upstream request timed out." },
          { status: 504 }
        );
      }
      console.error("Upstream request failed:", error);
      return NextResponse.json(
        { error: "Upstream AI error." },
        { status: 502 }
      );
    } finally {
      clearTimeout(timeoutId);
    }

    if (!response.ok) {
      updateApiStatus(false);
      console.error("OpenAI error:", response.status);
      return NextResponse.json({ error: "Upstream AI error." }, { status: 502 });
    }

    updateApiStatus(true);
    const data = await response.json();
    const answer =
      data?.choices?.[0]?.message?.content || "No response generated.";

    return NextResponse.json({ answer }, { status: 200 });
  } catch (err) {
    updateApiStatus(false);
    console.error("Server error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
