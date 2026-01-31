import type {
  ClientStory,
  Highlight,
  Stat,
  SuccessStat,
} from "../types";

export const homeHighlights: Highlight[] = [
  {
    title: "Fraud Detection",
    description:
      "Detect anomalies in real time. AI Graph Technology uncovers hidden fraud patterns faster, strengthening security and trust.",
  },
  {
    title: "Supply Chain Intelligence",
    description:
      "Visualize logistics, track assets, and predict risks. Build resilient supply chains powered by AI-driven graph insights.",
  },
  {
    title: "Compliance & Governance",
    description:
      "Map data flows and risks across your ecosystem. Ensure transparency, reduce regulatory risk, and protect customer data.",
  },
];

export const homeStats: Stat[] = [
  {
    label: "Real-time graph analytics",
    value: "Multi-hop insights",
  },
  {
    label: "AI-ready knowledge graphs",
    value: "Context-aware AI",
  },
  {
    label: "Enterprise-grade governance",
    value: "Explainable decisions",
  },
];

export const homeSuccessStats: SuccessStat[] = [
  {
    value: "1,500+",
    label: "Global organizations rely on GraphAI",
  },
  {
    value: "74",
    label: "Fortune 100 companies are GraphAI customers",
  },
  {
    value: "58%",
    label: "of the Fortune 500 power their business with GraphAI",
  },
];

export const homeClients: ClientStory[] = [
  {
    name: "UBS",
    description: "Data lineage tool to improve Risk Management, drives compliance",
    logo: "/logos/ubs.png",
  },
  {
    name: "Uber",
    description: "Powers cross domain config validation",
    logo: "/logos/uber.svg",
  },
  {
    name: "Bflows",
    description: "Driving faster cash flow management",
    logo: "/logos/bflows.png",
  },
  {
    name: "Transport for London",
    description: "Cuts congestion by 10% with digital twin powered by GraphAI",
    logo: "/logos/tfl.svg",
  },
  {
    name: "DHL",
    description: "Global logistics and international shipping at scale",
    logo: "/logos/dhl.svg",
  },
  {
    name: "US Army",
    description: "Keeps the Army running by tracking equipment maintenance",
    logo: "/logos/us-army.svg",
  },
  {
    name: "BASF",
    description: "Transform global value chain analysis with GraphAI",
    logo: "/logos/basf.svg",
  },
  {
    name: "BaseCamp Research",
    description: "Building the largest knowledge graph of life on earth",
    logo: "/logos/basecamp-research.jpg",
  },
  {
    name: "Cisco",
    description:
      "Real-time graph analysis of documents saved over 4 million employee hours",
    logo: "/logos/cisco.svg",
  },
  {
    name: "Caterpillar",
    description:
      "Natural language processing at scale, making equipment repair more efficient",
    logo: "/logos/caterpillar.svg",
  },
  {
    name: "CAST",
    description:
      "Graph technology fuels rapid development of IT architecture visibility solutions",
    logo: "/logos/cast.png",
  },
];
