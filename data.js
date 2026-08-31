// Shared portfolio data
window.PORTFOLIO_DATA = {
  name: "Tejas Vaidya",
  role: "Data Scientist & GenAI Engineer",
  location: "Atlanta, GA",
  email: "vaidyatejas02@gmail.com",
  github: "https://github.com/Tejasvaidya10",
  linkedin: "https://www.linkedin.com/in/tejasvaidya1903/",
  resumeHref: "uploads/Tejas_Vaidya_Resume.pdf",
  quote: {
    text: "Somewhere, something incredible is waiting to be known.",
    author: "Carl Sagan",
  },
  about: {
    short: "MS Data Science and Analytics @ Georgia State (Robinson College of Business). Building production GenAI systems & evaluation frameworks. Graduating Dec 2026.",
    long: "I work on production AI systems, currently designing multi-agent evaluation frameworks for enterprise LLMs at Truist. Before this: one year as a data scientist and an undergraduate degree in electronics and telecom engineering. Now pursuing an M.S. in Data Science and Analytics with a 4.0 GPA.",
  },
  rotators: [
    "Data Scientist",
    "GenAI Engineer",
    "ML Researcher",
  ],
  photo: "uploads/portrait.jpg",
  medium: {
    handle: "@vaidyatejas02",
    url: "https://medium.com/@vaidyatejas02",
    posts: [
      {
        title: "What I learned building a GenAI insurance underwriting pipeline",
        date: "2025",
        readTime: "8 min",
        url: "https://medium.com/@vaidyatejas02/what-i-learned-building-a-genai-insurance-underwriting-pipeline-58a95823bdc1",
      },
    ],
  },
  stats: [
    { label: "GPA", value: "4.0 / 4.0" },
    { label: "Graduating", value: "Dec 2026" },
    { label: "Open-source projects", value: "4" },
  ],
  experience: [
    {
      org: "Truist Bank",
      role: "Graduate Research Assistant",
      period: "2025 — Present",
      location: "Atlanta, GA",
      summary: "Designed an evaluation framework for a multi-agentic RAG system serving enterprise LLMs.",
      bullets: [
        "Designed an LLM-as-Judge evaluation pipeline covering 20 metrics across 50+ parameters.",
        "Implemented orchestration on AWS Bedrock with LangChain and LangSmith tracing for full observability.",
        "Authored evaluation rubrics and golden datasets adopted by the AI platform team.",
        "Reduced manual QA time on retrieval quality by an order of magnitude.",
      ],
      stack: ["Python", "AWS Bedrock", "LangChain", "LangSmith", "RAG", "LLM-as-Judge"],
    },
    {
      org: "SkyHigh Adventures",
      role: "Data Scientist",
      period: "Jun 2024 — Jul 2025",
      location: "Mumbai, India",
      summary: "Built NLP, forecasting, and recommendation models to personalize travel offerings and predict booking demand.",
      bullets: [
        "Developed NLP pipelines using TF-IDF, transformer embeddings, and sentiment analysis on 10K+ customer reviews and inquiries, extracting traveler intent and preference signals that improved campaign personalization by 15%.",
        "Experimented with LSTM-based forecasting models built in TensorFlow to predict seasonal booking demand across 12 months of travel data, improving forecast accuracy by 18% versus baseline statistical models.",
        "Created recommendation models using booking history, customer segments, and destination preferences, deploying them via FastAPI on AWS Lambda, which contributed to a 10% increase in seasonal package revenue through personalized suggestions.",
      ],
      stack: ["Python", "TensorFlow", "NLP", "FastAPI", "AWS Lambda"],
    },
  ],
  education: [
    {
      school: "Georgia State University — Robinson College of Business",
      degree: "M.S. Data Science and Analytics",
      period: "2025 — Dec 2026",
      detail: "GPA 4.0 / 4.0",
    },
    {
      school: "University of Mumbai",
      degree: "B.E. Electronics & Telecommunication Engineering",
      period: "2020 — 2024",
      detail: "",
    },
  ],
  projects: [
    {
      id: "gcdhh",
      name: "Service Equity & Grant Intelligence Platform",
      tagline: "AI-powered service equity & grant intelligence for GCDHH",
      year: "2026",
      venue: "TAG 2026 Data Challenge · GCDHH",
      kind: "Data Challenge",
      summary:
        "Engineered a 6-service AI and analytics platform deployed for GCDHH to evaluate service equity across all 159 Georgia counties, synthesizing Census ACS, BLS, CDC PLACES, RSA-911, and GVRA data.",
      highlights: [
        "Architected an autonomous grant-discovery engine using Claude tool calling and Tavily Search, featuring an 8-category retrieval pipeline, 100-point weighted relevance scoring, fuzzy deduplication, and automated reporting.",
        "Implemented a priority-scoring model leveraging 1,000-resample bootstrapped confidence intervals and LLM analytics to surface key resource allocation gaps.",
        "Improved system reliability by debugging and resolving critical data-integrity issues within scheduled asynchronous deduplication workflows.",
      ],
      stack: ["Python", "FastAPI", "Claude API", "Tavily", "SQLAlchemy", "RapidFuzz", "React", "TypeScript"],
      links: [],
    },
    {
      id: "medsift",
      name: "MedSift AI",
      tagline: "Privacy-first audio → clinical notes pipeline",
      year: "2026",
      venue: "Hacklytics 2026 · Georgia Tech",
      kind: "Hackathon",
      summary:
        "End-to-end pipeline that turns clinician–patient audio into structured clinical notes — locally, with PHI redaction before any model call.",
      highlights: [
        "On-device transcription with redaction layer for PHI before LLM inference.",
        "Structured-output prompting maps free speech to SOAP-format notes.",
        "Built and demoed in 36 hours at Hacklytics 2026.",
      ],
      stack: ["Whisper", "Python", "LLM", "PHI redaction", "Structured outputs"],
      links: [{ label: "Devpost", href: "https://devpost.com/software/medsift-ai" }, { label: "GitHub", href: "https://github.com/Tejasvaidya10/MedSift-Ai" }],
    },
    {
      id: "sparkpath",
      name: "SparkPath",
      tagline: "AI for Good — 3rd place winning entry",
      year: "2025",
      venue: "AI for Good Hackathon · 3rd place",
      kind: "Hackathon · Award",
      summary:
        "AI-powered career & learning recommender that meets people where they are — connecting interests to actionable next steps.",
      highlights: [
        "Placed 3rd at the AI for Good Hackathon among a competitive cohort.",
        "Built end-to-end in a weekend: ingestion, recommendation, and front-end.",
        "Designed for low-resource users with mobile-first UX.",
      ],
      stack: ["Python", "LLM", "Recommender", "React"],
      links: [{ label: "Devpost", href: "https://devpost.com/software/sparkpath-a923ob" }, { label: "GitHub", href: "https://github.com/Tejasvaidya10/spark" }],
    },
    {
      id: "laplens",
      name: "LapLens",
      tagline: "F1 telemetry analytics platform",
      year: "2025",
      venue: "Personal project",
      kind: "Full-stack",
      summary:
        "Web app for exploring Formula 1 telemetry — lap traces, sector deltas, and tire-strategy comparisons across drivers and sessions.",
      highlights: [
        "FastAPI backend pulling from FastF1, served behind an Oracle Cloud edge.",
        "React frontend with synchronized lap-trace charts and driver compare views.",
        "Caching layer reduces FastF1 cold-load latency by ~80%.",
      ],
      stack: ["React", "FastAPI", "FastF1", "Oracle Cloud", "Python"],
      links: [{ label: "Live", href: "https://laplens.app" }, { label: "GitHub", href: "https://github.com/Tejasvaidya10/laplens" }],
    },
    {
      id: "aria",
      name: "ARIA",
      tagline: "Production-grade ML with CI/CD",
      year: "2025",
      venue: "Personal project",
      kind: "MLOps",
      summary:
        "An XGBoost classification project wrapped with Docker and a GitHub Actions pipeline — focused on the engineering around the model, not just the model.",
      highlights: [
        "Reproducible training in Docker; deterministic seeds and pinned dependencies.",
        "GitHub Actions CI runs tests, lint, and model-quality checks on every PR.",
        "Versioned artifacts with model cards generated per build.",
      ],
      stack: ["XGBoost", "Docker", "GitHub Actions", "Python"],
      links: [{ label: "Live", href: "https://aria-pi-blond.vercel.app" }, { label: "GitHub", href: "https://github.com/Tejasvaidya10/ARIA" }],
    },
  ],
  skills: {
    Languages: ["Python", "SQL", "JavaScript"],
    "ML / AI": ["PyTorch", "scikit-learn", "XGBoost", "Deep Learning", "Generative AI", "RAG"],
    "GenAI Stack": ["LangChain", "LangSmith", "AWS Bedrock", "LLM-as-Judge", "Prompt Engineering"],
    Cloud: ["AWS", "Oracle Cloud", "Docker", "GitHub Actions"],
    Web: ["React", "FastAPI", "REST APIs"],
    Analytics: ["Power BI", "Tableau", "Statistics", "A/B Testing"],
  },
};
