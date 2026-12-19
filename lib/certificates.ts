/**
 * Certificates. PDFs live in /public/certificates, preview images in
 * /public/images/certificates. Every entry links to Coursera's own verification page.
 */

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  verify: string;
  pdf?: string;
  topics: string[];
};

export const professionalCert = {
  title: "IBM RAG and Agentic AI",
  kind: "Professional Certificate · 10 courses",
  issuer: "IBM · Coursera",
  date: "Dec 2026",
  image: "/images/certificates/ibm-rag-agentic-ai.webp",
  verify: "https://coursera.org/verify/professional-cert/APUI4NWZJQEX",
  summary:
    "Building advanced generative-AI applications with RAG, agentic and multimodal AI: prompt design, function calling, LangChain orchestration, agents with memory and feedback loops, and multi-agent systems with CrewAI and LangGraph.",
  courses: [
    "Develop Generative AI Applications: Get Started",
    "Build RAG Applications: Get Started",
    "Vector Databases for RAG: An Introduction",
    "Advanced RAG with Vector Databases and Retrievers",
    "Build Multimodal Generative AI Applications",
    "Fundamentals of Building AI Agents",
    "Agentic AI with LangChain and LangGraph",
    "Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI",
    "Build AI Agents using MCP",
    "RAG and Agentic AI Capstone Project",
  ],
} as const;

export const certificates: Certificate[] = [
  {
    title: "Build AI Agents using MCP",
    issuer: "IBM · Coursera",
    date: "Dec 2026",
    image: "/images/certificates/ai-agents-mcp.webp",
    pdf: "/certificates/ai-agents-mcp.pdf",
    verify: "https://coursera.org/verify/XN9IH3N6V22V",
    topics: ["Model Context Protocol", "Tool calling", "AI agents"],
  },
  {
    title: "Agentic AI with LangGraph, CrewAI, AutoGen and BeeAI",
    issuer: "IBM · Coursera",
    date: "Dec 2026",
    image: "/images/certificates/agentic-ai-langgraph-crewai-autogen-beeai.webp",
    pdf: "/certificates/agentic-ai-langgraph-crewai-autogen-beeai.pdf",
    verify: "https://coursera.org/verify/CZGQD4Q15YBN",
    topics: ["Multi-agent systems", "CrewAI", "AutoGen", "BeeAI"],
  },
  {
    title: "Agentic AI with LangChain and LangGraph",
    issuer: "IBM · Coursera",
    date: "Dec 2026",
    image: "/images/certificates/agentic-ai-langchain-langgraph.webp",
    pdf: "/certificates/agentic-ai-langchain-langgraph.pdf",
    verify: "https://coursera.org/verify/RL7WGYE3807G",
    topics: ["LangChain", "LangGraph", "Agent workflows"],
  },
  {
    title: "Advanced RAG with Vector Databases and Retrievers",
    issuer: "IBM · Coursera",
    date: "Dec 2026",
    image: "/images/certificates/advanced-rag-vector-databases.webp",
    pdf: "/certificates/advanced-rag-vector-databases.pdf",
    verify: "https://coursera.org/verify/RD4X75ESV8M6",
    topics: ["RAG", "Vector databases", "Retrievers"],
  },
  {
    title: "Build Multimodal Generative AI Applications",
    issuer: "IBM · Coursera",
    date: "Dec 2026",
    image: "/images/certificates/multimodal-generative-ai.webp",
    pdf: "/certificates/multimodal-generative-ai.pdf",
    verify: "https://coursera.org/verify/WWRGW2FNO4N9",
    topics: ["Multimodal AI", "Text, image & speech", "Generative AI"],
  },
];

/** IT Park course certificates (paper certificates, scanned). No online verification: the ID is printed on each one. */
export type LocalCertificate = {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  image: string;
  width: number;
  height: number;
  pdf: string;
  topics: string[];
};

export const itParkCertificates: LocalCertificate[] = [
  {
    title: "Frontend Development",
    issuer: "IT Park · IT Center",
    date: "Apr 2022",
    credentialId: "C1586",
    image: "/images/certificates/it-park-frontend.webp",
    width: 1000,
    height: 666,
    pdf: "/certificates/it-park-frontend.pdf",
    topics: ["HTML & CSS", "JavaScript", "Responsive UI"],
  },
  {
    title: "Backend Development",
    issuer: "IT Park · IT Center",
    date: "Jul 2022",
    credentialId: "C3591",
    image: "/images/certificates/it-park-backend.webp",
    width: 1000,
    height: 737,
    pdf: "/certificates/it-park-backend.pdf",
    topics: ["Server-side", "APIs", "Databases"],
  },
];
