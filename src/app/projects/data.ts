export const categories = ["AI & ML", "Data & Analytics", "Data Engineering", "Product & UX", "Development"] as const;
type Category = (typeof categories)[number];

export type ArtworkVariant = "agents" | "matching" | "retrieval" | "transit" | "experiment" | "feedback";

type Project = {
  slug: string;
  title: string;
  categories: [Category, ...Category[]];
  artwork: ArtworkVariant;
  featured?: boolean;
  summary: string;
  context: string;
  approach: string[];
  topics: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "fixgap-ai",
    title: "FixGap AI",
    categories: ["AI & ML", "Development"],
    artwork: "agents",
    featured: true,
    summary: "An autonomous multi-agent system for finding and resolving discrepancies in simulated Airbnb listings.",
    context: "FixGap AI uses simulated Airbnb listings to explore how AI agents can identify and resolve conflicting listing information.",
    approach: [
      "Built a multi-agent workflow around ReAct, large language models, retrieval-augmented generation, and dynamic tool selection.",
      "Added a supervisor to validate proposed resolutions and an audit log to record the workflow’s actions.",
    ],
    topics: ["TypeScript", "Next.js", "ReAct", "RAG", "Pinecone", "Supabase", "Vercel"],
    links: [
      { label: "Live demo", href: "https://autonomous-airbnb-agent.vercel.app/" },
      { label: "GitHub repository", href: "https://github.com/opalzvieli-kaia/FixGap-AI" },
    ],
  },
  {
    slug: "personamatch",
    title: "PersonaMatch",
    categories: ["Data Engineering", "Product & UX", "Development"],
    artwork: "matching",
    summary: "An interactive Airbnb recommendation app that scores listings for different traveler personas.",
    context: "PersonaMatch explores how different traveler preferences can shape which Airbnb listings an app recommends.",
    approach: [
      "Used Python, PySpark, and Databricks to process listing data at scale and engineer features for recommendations.",
      "Built an interactive application around persona-based scoring and validated its outputs with teammates.",
    ],
    topics: ["Python", "PySpark", "Databricks", "Feature engineering", "Recommendation systems"],
    links: [
      { label: "Live demo", href: "https://persona-match-6b33514a.base44.app/" },
      { label: "GitHub repository", href: "https://github.com/opalzvieli-kaia/PersonaMatch" },
    ],
  },
  {
    slug: "medium-article-rag-assistant",
    title: "Medium Article RAG Assistant",
    categories: ["AI & ML", "Development"],
    artwork: "retrieval",
    summary: "A retrieval-augmented assistant built around a collection of more than 7,600 Medium articles.",
    context: "This Python assistant uses retrieval-augmented generation to work with a collection of more than 7,600 Medium articles.",
    approach: [
      "Used OpenAI embeddings and Pinecone to support vector search across the article collection.",
      "Built the assistant with REST APIs and deployed it on Vercel.",
    ],
    topics: ["Python", "RAG", "OpenAI embeddings", "Pinecone", "REST APIs", "Vercel"],
    links: [
      { label: "Live demo", href: "https://medium-rag-assignment.vercel.app/" },
      { label: "GitHub repository", href: "https://github.com/opalzvieli-kaia/medium-rag-assignment" },
    ],
  },
  {
    slug: "public-transportation-usage-analysis",
    title: "Public Transportation Usage Analysis",
    categories: ["Data & Analytics", "Data Engineering"],
    artwork: "transit",
    summary: "A Tableau analysis of transportation usage in routine and emergency periods.",
    context: "This project examined public transportation usage during routine and emergency periods, with attention to usage trends and demographics.",
    approach: [
      "Cleaned and transformed large transportation datasets for analysis.",
      "Analyzed usage patterns and communicated conclusions through Tableau maps and dashboards.",
    ],
    topics: ["Tableau", "Data cleaning", "Exploratory analysis", "Mapping", "Dashboards"],
  },
  {
    slug: "experimental-design-and-ab-testing",
    title: "Experimental Design and A/B Testing",
    categories: ["Data & Analytics"],
    artwork: "experiment",
    summary: "A Facebook A/B experiment examining click-through rate and cost per click.",
    context: "For a Human Factors course, I designed and conducted a Facebook A/B experiment.",
    approach: [
      "Applied statistical methods to analyze click-through rate (CTR) and cost per click (CPC).",
      "Used those analyses to draw conclusions from the experiment.",
    ],
    topics: ["A/B testing", "Statistical analysis", "Experimental design", "Facebook", "CTR", "CPC"],
  },
  {
    slug: "focuscheck",
    title: "FocusCheck",
    categories: ["Product & UX"],
    artwork: "feedback",
    summary: "Feedback flows and dashboards for students, teachers, parents, and administrators.",
    context: "FocusCheck is a UX design and interactive systems project centered on feedback in an educational setting.",
    approach: [
      "Designed feedback flows and interfaces for students, teachers, parents, and administrators.",
      "Designed dashboards for those audiences as part of the interactive system.",
    ],
    topics: ["UX design", "User flows", "Interface design", "Dashboard design"],
    links: [
      { label: "Live demo", href: "https://opalzvieli-kaia.github.io/FocusCheck/FocusCheck.html" },
      { label: "GitHub repository", href: "https://github.com/opalzvieli-kaia/FocusCheck" },
    ],
  },
];
