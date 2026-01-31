import type { Highlight, ServiceItem, UseCaseGroup } from "../types";

export const serviceList: ServiceItem[] = [
  {
    title: "Knowledge Graphs",
    description:
      "Connect complex data points into a single, searchable network of insights using AI Graph Technology. This makes it easier to see relationships that traditional databases miss.",
  },
  {
    title: "Fraud Detection & Analytics",
    description:
      "Identify suspicious activity in real time. With AI Graph Technology, patterns of fraud are uncovered faster, helping organizations reduce losses and strengthen trust.",
  },
  {
    title: "Supply Chain Management",
    description:
      "Visualize global supply chains, track assets, and identify risks. AI Graph Technology helps organizations improve resilience and efficiency in logistics.",
  },
  {
    title: "Data Privacy, Risks & Compliance",
    description:
      "Stay ahead of regulations by mapping data flows and risks across systems. AI Graph Technology supports transparent compliance monitoring and data protection.",
  },
  {
    title: "Generative AI for Enterprise",
    description:
      "Enhance enterprise workflows with AI Graph Technology that provides context-aware responses, smarter automation, and personalized business insights.",
  },
  {
    title: "Government & Financial Services",
    description:
      "Empower institutions with AI Graph Technology to detect fraud, monitor compliance, and deliver secure, data-driven services at scale.",
  },
];

export const serviceUseCaseGroups: UseCaseGroup[] = [
  {
    title: "AI & Generative AI Use Cases",
    items: [
      {
        title: "AI Systems & Agentic AI",
        description:
          "GraphAI provides the foundation for context-aware, production-grade AI systems. By modeling data as a graph, AI systems gain access to rich relationships that enable multi-hop reasoning, explainability, and accurate decision-making.",
        bullets: [
          "Knowledge graphs as AI memory layers",
          "Contextual reasoning across connected data",
          "Explainable AI decisions",
          "High-performance relationship traversal",
        ],
      },
      {
        title: "Generative AI & GraphRAG",
        description:
          "GraphAI combines knowledge graphs, vector search, and graph analytics into GraphRAG, grounding LLM responses with structured, relationship-aware context.",
        bullets: [
          "LLM grounding using knowledge graphs",
          "Vector + graph hybrid retrieval",
          "Semantic context enrichment",
          "Explainable generative responses",
        ],
      },
    ],
  },
  {
    title: "Data Analytics & Predictive Intelligence",
    items: [
      {
        title: "Graph Data Science & Advanced Analytics",
        description:
          "GraphAI supports advanced data analytics through graph algorithms such as centrality analysis, community detection, similarity scoring, pathfinding, and link prediction.",
      },
      {
        title: "Predictive Analytics & Machine Learning",
        description:
          "GraphAI enables predictive analytics by forecasting risks, behaviors, and trends using graph-derived features and ML integration.",
      },
    ],
  },
  {
    title: "Business & Enterprise Use Cases",
    items: [
      {
        title: "Fraud Detection & Financial Crime Analytics",
        description:
          "GraphAI detects connected fraud patterns across accounts, devices, and transactions.",
      },
      {
        title: "Real-Time Recommendation Engines",
        description:
          "GraphAI delivers real-time personalized recommendations through relationship analysis.",
      },
      {
        title: "Customer Experience Optimization",
        description: "GraphAI enables a 360-degree customer intelligence model.",
      },
      {
        title: "Supply Chain Management & Predictive Risk",
        description:
          "GraphAI provides end-to-end supply chain visibility and predictive disruption analysis.",
      },
      {
        title: "Identity & Access Management",
        description: "GraphAI models identity relationships for secure access control.",
      },
      {
        title: "Risk, Compliance & Data Privacy",
        description:
          "GraphAI enables proactive compliance through graph-based governance.",
      },
      {
        title: "IT & Network Operations",
        description:
          "Make sense of the complex interdependencies central to managing your network and IT infrastructure.",
      },
    ],
  },
  {
    title: "Technical & Platform Use Cases",
    items: [
      {
        title: "Knowledge Graphs",
        description: "Semantic data integration for AI and analytics.",
      },
      {
        title: "Pattern Matching & Anomaly Detection",
        description: "Detection of structural patterns and anomalies.",
      },
      {
        title: "Digital Twins",
        description: "Real-time system modeling and simulation.",
      },
      {
        title: "Metadata Management & Data Lineage",
        description: "Graph-based metadata governance.",
      },
    ],
  },
];

export const serviceHighlights: Highlight[] = [
  {
    title: "Graph-native intelligence",
    description: "Model relationships as first-class signals for AI and analytics.",
  },
  {
    title: "Real-time decisioning",
    description: "Surface signals instantly for fraud, risk, and personalization.",
  },
  {
    title: "Explainable outcomes",
    description: "Make AI decisions traceable with rich relationship context.",
  },
];
