// All portfolio content lives here. Edit this file; no component code needs to change.
// Rules: no em dashes, no invented metrics, repo names only in GitHub links.

const data = {
  name: "Tejas Vaidya",
  headline: "AI/ML Engineer building production LLM systems.",
  // The role line decodes through these once, then settles on the first.
  roles: ["AI/ML Engineer", "GenAI Engineer", "Data Scientist", "MLOps Engineer"],
  status: "Open to full-time roles",
  focus: "Production LLM systems",
  location: "Atlanta, GA",
  email: "vaidyatejas.work@gmail.com",
  github: "https://github.com/Tejasvaidya10",
  linkedin: "https://www.linkedin.com/in/tejasvaidya1903/",
  siteUrl: "https://tejas-portfolio-10.vercel.app",
  resumeHref: "uploads/Tejas_Vaidya_Resume.pdf",
  photo: { webp: "portrait.webp", jpg: "portrait.jpg", width: 800, height: 1067 },
  bio:
    "I build production AI systems: multi-agent RAG, LLM evaluation, clinical predictive models, and the MLOps tooling that decides what is safe to ship. I hold an M.S. in Data Science and Analytics from Georgia State University with a 4.0 GPA, after a year as a data scientist and a degree in electronics and telecommunication engineering.",
  quote: { text: "Somewhere, something incredible is waiting to be known.", author: "Carl Sagan" },

  medium: {
    handle: "@vaidyatejas02",
    url: "https://medium.com/@vaidyatejas02",
    posts: [
      {
        title: "What I Learned Building a GenAI Insurance Underwriting Pipeline",
        date: "2026",
        readTime: "8 min",
        url: "https://medium.com/@vaidyatejas02/what-i-learned-building-a-genai-insurance-underwriting-pipeline-58a95823bdc1",
      },
    ],
  },

  experience: [
    {
      org: "Shepherd Center",
      role: "Research Scientist",
      period: "Aug 2026 to Dec 2026",
      location: "Atlanta, GA",
      summary: "Clinical predictive modeling on rehabilitation outcomes.",
      bullets: [
        "Developed and evaluated Random Forest, XGBoost, and Logistic Regression models on over 4,500 patient records, achieving an AUC of 0.84 in predicting functional independence at discharge.",
        "Engineered 35+ predictive features from patient demographics, diagnoses, clinical encounters, and physical therapy assessments across a 1-year longitudinal dataset, reducing missing data error rates by 18%.",
        "Analyzed admission and discharge SRS scores, balance, gait, and walking speed measurements to investigate rehabilitation progress and predictors of patient recovery.",
        "Designed reproducible Python-based modeling workflows, conducting exploratory data analysis and comparative model evaluation that cut experiment iteration time by 30% for the clinical research team.",
      ],
      stack: ["Python", "scikit-learn", "XGBoost", "Feature Engineering", "Statistics"],
    },
    {
      org: "Truist Financial",
      role: "Graduate Research Assistant",
      period: "Aug 2025 to Jul 2026",
      location: "Atlanta, GA",
      summary: "Built a multi-agent RAG system and the framework that evaluates it.",
      bullets: [
        "Built a cloud-agnostic multi-agent RAG system with 1 orchestrator agent and 4 specialized agents for retrieval, reasoning, synthesis, and validation, improving pipeline modularity by 50% by separating a single-flow RAG process into 5 reusable agent roles.",
        "Implemented MCP-based tool orchestration as a standardized bridge between 4 specialized agents and external tools, reducing tool integration effort by 40% by abstracting routing, tool execution, and backend implementation details behind a unified agent interface.",
        "Developed a self-monitoring layer to detect infinite loops, excessive token usage, failed tool calls, latency spikes, and abnormal agent behavior, improving runtime visibility by 45% across 5+ failure categories.",
        "Designed a robust RAG evaluation framework with 20+ metrics across response quality, retrieval quality, hallucination risk, latency, token usage, cost, and agent-level performance, increasing evaluation coverage by 3x compared to basic response-level scoring.",
        "Automated evaluation across 50+ test queries, generating trace-level reports that reduced root-cause analysis time by 40% by surfacing retrieval gaps, reasoning failures, orchestration issues, and agent-level failure patterns.",
      ],
      stack: ["Python", "AWS Bedrock", "Multi-Agent Systems", "RAG", "MCP", "LangChain", "LLM-as-Judge", "FastAPI", "OpenTelemetry", "scikit-learn", "pandas"],
    },
    {
      org: "SkyHigh Adventures",
      role: "Data Scientist",
      period: "Jun 2024 to Jul 2025",
      location: "Mumbai, India",
      summary: "NLP, forecasting, and recommendation models for travel offerings.",
      bullets: [
        "Developed NLP pipelines using TF-IDF, transformer embeddings, and sentiment analysis on 10K+ customer reviews and inquiries, extracting traveler intent and preference signals that improved campaign personalization by 15%.",
        "Experimented with LSTM-based forecasting models built in TensorFlow to predict seasonal booking demand across 12 months of travel data, improving forecast accuracy by 18% versus baseline statistical models.",
        "Created recommendation models using booking history, customer segments, and destination preferences, serving them via FastAPI on AWS Lambda, which contributed to a 10% increase in seasonal package revenue through personalized suggestions.",
      ],
      stack: ["Python", "TensorFlow", "NLP", "FastAPI", "AWS Lambda"],
    },
  ],

  education: [
    {
      school: "Georgia State University",
      degree: "M.S. Data Science and Analytics",
      period: "Aug 2025 to Dec 2026",
      gpa: "4.0",
      detail: "GPA 4.0 / 4.0",
    },
    {
      school: "University of Mumbai",
      degree: "B.E. Electronics and Telecommunication Engineering",
      period: "2020 to 2024",
      detail: "",
    },
  ],

  certifications: [
    {
      name: "Microsoft Certified: Machine Learning Operations Engineer Associate",
      date: "Oct 2026",
      url: "https://learn.microsoft.com/api/credentials/share/en-us/TejasSanjeevVaidya-7962/E2A9EA30E14836AC?sharingId=A6A18B1D605F81D4",
    },
  ],

  // Newest first. `id` becomes the project URL: /work/<id>
  projects: [
    {
      id: "modelguard",
      readouts: {
        problem: "Decide whether an ML model may reach production without trusting the owner's own numbers.",
        approach: "9 OPA/Rego rules across 3 risk tiers, run as a reusable GitHub Actions gate.",
        result: "Caught a real drift regression (score PSI 0.159 against a 0.10 limit) before release.",
      },
      name: "ModelGuard: Policy-as-Code ML Release Gate",
      tagline: "Decides whether an ML model may reach production, using SR 11-7-style model risk rules.",
      period: "Nov 2026 to Dec 2026",
      kind: "MLOps",
      venue: "Personal project",
      summary:
        "A release gate that independently trains, evaluates, and gates a model in CI against model risk rules written in OPA/Rego, registers allowed models in MLflow, and records every main-branch decision in a hash-chained audit log.",
      highlights: [
        "Encoded model risk controls (performance, drift, fairness, separation of duties, documentation) as 9 OPA/Rego rules across 3 risk tiers, verified by 121 passing policy tests.",
        "Validated a fraud model independently at ROC-AUC 0.887 on a 177,162-row temporal holdout in a reusable GitHub Actions workflow with MLflow registration.",
        "Caught a real drift regression before release (score PSI 0.159 against a 0.10 limit), traced it to community ids used as numeric features, and cut PSI to 0.005 after removing them. A later fix for temporal leakage in the feature code moved it to 0.020, still under the limit, in the latest gated release.",
      ],
      stack: ["Python", "OPA/Rego", "GitHub Actions", "MLflow", "Docker", "XGBoost", "pandas", "scikit-learn", "NumPy"],
      links: [{ label: "GitHub", href: "https://github.com/Tejasvaidya10/modelguard" }],
    },
    {
      id: "graph-fraud",
      readouts: {
        problem: "Find fraud in 590,540 card transactions where 3.46% are fraud.",
        approach: "Class-weighted XGBoost on 387 features, including NetworkX graph features.",
        result: "0.502 PR-AUC on a later held-out window, 14.5x the fraud rate.",
      },
      name: "Graph-Based Fraud Detection & Drift Monitoring",
      tagline: "Cost-aware fraud detection on 590,540 transactions with graph features and drift checks.",
      period: "Aug 2026 to Sep 2026",
      kind: "Data Science",
      venue: "Personal project",
      summary:
        "A Python fraud detection pipeline on the IEEE-CIS dataset that trains an XGBoost classifier on engineered, graph-based, and Vesta features, picks an operating threshold by business cost, and monitors drift with PSI and KS tests.",
      highlights: [
        "Reached 0.502 PR-AUC (14.5x the 3.46% fraud rate) and 0.880 ROC-AUC on a later, held-out window of 177,162 transactions with class-weighted XGBoost on 387 features.",
        "Cut simulated fraud-handling cost by 33% under an assumed cost model, choosing each threshold on held-out training data, never on the test window.",
        "Built graph features for about 254K reconstructed card and device entities with NetworkX, and made community detection reproducible across hash seeds.",
      ],
      stack: ["Python", "XGBoost", "NetworkX", "pandas", "scikit-learn", "MLflow", "GitHub Actions", "NumPy"],
      links: [{ label: "GitHub", href: "https://github.com/Tejasvaidya10/SentryNet" }],
    },
    {
      id: "ecommerce-fraud",
      readouts: {
        problem: "Score every payment for fraud in near real time, not in a nightly batch.",
        approach: "Debezium change data capture into Kafka, Spark Structured Streaming and Delta Lake.",
        result: "One explainable decision for each of 10,872 payments, a median 8.7 s after the write.",
      },
      name: "Real-Time E-Commerce Data & Fraud Detection Platform",
      tagline: "A change-data-capture lakehouse that scores every payment with explainable fraud rules.",
      period: "Aug 2026",
      kind: "Data Engineering",
      venue: "Personal project",
      summary:
        "A zero-cost CDC lakehouse that streams PostgreSQL commerce transactions through Debezium and Kafka into Spark Structured Streaming and Delta Lake, scores payments in near real time, and publishes reconciled KPIs, with a parallel Databricks build over the full Olist dataset.",
      highlights: [
        "Moved 31,944 change events into Bronze, Silver, and Gold Delta tables with 0 duplicate keys and 0 quarantined records.",
        "Issued exactly one explainable fraud decision for each of 10,872 payments, a median 8.7 s after the source database write.",
        "Published 4 Gold analytics tables that reconcile exactly to Silver totals, guarded by a 14-check verification job and 25 CI tests.",
      ],
      stack: ["PostgreSQL", "Debezium", "Kafka", "Spark Structured Streaming", "Delta Lake", "Databricks", "PySpark", "Python", "SQL", "Docker", "GitHub Actions"],
      links: [{ label: "GitHub", href: "https://github.com/Tejasvaidya10/real-time-ecommerce-data-fraud-platform" }],
    },
    {
      id: "deepfake-voice",
      readouts: {
        problem: "Audio deepfake detectors that ace benchmarks fail on real-world audio.",
        approach: "Frozen wav2vec2 XLS-R embeddings, per-speaker failure analysis, pre-registered augmentation.",
        result: "Real-world EER cut from 13.34% to 11.30%.",
      },
      name: "AI Deepfake Voice Detector",
      tagline: "Why audio deepfake detectors that ace benchmarks fail on real-world audio, and a fix.",
      period: "Jul 2026",
      kind: "Research",
      venue: "Personal research project",
      summary:
        "A research project that measures, diagnoses, and narrows the gap between benchmark and real-world accuracy in audio deepfake detection, using frozen wav2vec2 XLS-R embeddings, per-speaker failure analysis, a pre-registered augmentation experiment, and an LLM explainability layer.",
      highlights: [
        "Quantified an 11.94-point generalization gap (1.40% EER on unseen benchmark attacks vs 13.34% on In-the-Wild audio).",
        "Traced the gap to a recording-quality shortcut, then cut real-world EER from 13.34% to 11.30% with pre-registered channel augmentation.",
        "Reported a fine-tuning attempt that regressed to 24.40% EER as a negative result, and built a Claude explainability layer judged 4.54 to 4.73 out of 5 for faithfulness.",
      ],
      stack: ["PyTorch", "Hugging Face Transformers", "Claude", "LLM-as-Judge", "Python", "librosa"],
      links: [{ label: "GitHub", href: "https://github.com/Tejasvaidya10/VoxVerity" }],
    },
    {
      id: "grant-discovery",
      readouts: {
        problem: "Automate grant prospecting for a nonprofit serving Deaf, Hard of Hearing and DeafBlind Georgians.",
        approach: "16 targeted searches across 8 funding categories, scored by Claude against a 100-point rubric.",
        result: "An 8-tab Excel tracker that leadership can use directly.",
      },
      name: "AI-Powered Grant Discovery for a Deaf & Hard of Hearing Nonprofit",
      tagline: "Automated grant prospecting for GCDHH, delivered as a tracker leadership can use directly.",
      period: "May 2026 to Jul 2026",
      kind: "Data Challenge",
      venue: "TAG Data Challenge 2026 · GCDHH",
      summary:
        "An end-to-end AI pipeline that automates grant prospecting for a Georgia nonprofit serving Deaf, Hard of Hearing and DeafBlind residents. I built the backend pipeline; a separate team built the front end.",
      highlights: [
        "Runs 16 targeted searches across 8 funding categories, scores grants with Claude tool use against a 100-point rubric, and writes an 8-tab Excel tracker.",
        "Matches records in two stages (exact URL, then fuzzy name matching at 85% similarity) to sort results as new, updated, or duplicate.",
        "Shipped a FastAPI backend with 9 REST endpoints and scheduled scans, and fixed a silent bug that erased old records on every rewrite.",
      ],
      stack: ["Python", "Claude", "FastAPI", "Tavily", "pandas", "RapidFuzz"],
      links: [],
    },
    {
      id: "insurance-underwriting",
      readouts: {
        problem: "Turn an insurance claim PDF into a risk tier and an explanation an underwriter can check.",
        approach: "4 FastAPI microservices: spaCy NER, XGBoost with SHAP, FAISS retrieval, Claude narrative.",
        result: "86 tests across 4 FastAPI microservices, retrieval in 22 ms per case.",
      },
      name: "AI Insurance Risk Scoring & Underwriting Assistant",
      tagline: "Turns an insurance claim PDF into a risk tier, explained risk factors, and an underwriter narrative.",
      period: "Mar 2026 to Apr 2026",
      kind: "GenAI",
      venue: "Personal project",
      summary:
        "A GenAI underwriting assistant built as 4 FastAPI microservices: PDF ingestion with spaCy NER on PySpark, XGBoost risk scoring with SHAP explanations, FAISS retrieval over historical claims and SEC 10-K passages, and Claude tool use that writes the narrative.",
      highlights: [
        "Isolated ingestion, prediction, retrieval, and LLM orchestration behind typed contracts, with a Prometheus and Grafana stack in Docker Compose.",
        "Made the orchestrator degrade gracefully when a service fails, verified by an integration test that still returns a flagged fallback.",
        "Backed it with 81 unit and 5 integration tests in CI, and a React dashboard deployed on Vercel.",
      ],
      stack: ["Python", "FastAPI", "XGBoost", "SHAP", "FAISS", "Claude", "spaCy", "PySpark", "React", "Docker", "GitHub Actions", "scikit-learn", "Prometheus", "Grafana"],
      links: [
        { label: "Live demo", href: "https://aria-pi-blond.vercel.app" },
        { label: "GitHub", href: "https://github.com/Tejasvaidya10/ARIA" },
        { label: "Medium write-up", href: "https://medium.com/@vaidyatejas02/what-i-learned-building-a-genai-insurance-underwriting-pipeline-58a95823bdc1" },
      ],
    },
    {
      id: "medsift",
      readouts: {
        problem: "Medical scribes usually send patient conversations to cloud models.",
        approach: "Whisper, Presidio redaction and a local Ollama LLM, all on the device.",
        result: "38 of 49 extracted items (78%) rated grounded or likely grounded.",
      },
      name: "MedSift AI: Privacy-First Clinical Scribe",
      tagline: "A fully local medical scribe that redacts patient data before any model sees it.",
      period: "Feb 2026 to Mar 2026",
      kind: "Hackathon",
      venue: "Hacklytics 2026 · Georgia Tech",
      summary:
        "Turns a recorded or live doctor-patient conversation into a PHI-redacted transcript, a SOAP note, a plain-language care plan, matching clinical trials, and ranked literature, with a grounding score on every extracted item. Built solo.",
      highlights: [
        "Chained Whisper, Microsoft Presidio, and a local Ollama LLM into one pipeline behind 21 FastAPI routes, at $0 in API and cloud cost.",
        "Designed a hallucination grounding score: 38 of 49 extracted items (78%) rated grounded or likely grounded across 3 sample visits.",
        "Matched each visit to recruiting trials and citation-ranked papers from ClinicalTrials.gov, PubMed, and Semantic Scholar.",
      ],
      stack: ["Whisper", "Presidio", "Ollama", "FastAPI", "Next.js", "Python", "spaCy", "TypeScript", "React"],
      links: [{ label: "GitHub", href: "https://github.com/Tejasvaidya10/GTHack" }],
    },
    {
      id: "f1-telemetry",
      readouts: {
        problem: "FastF1 data takes pandas code and slow session loads to read.",
        approach: "A FastAPI service over FastF1 with a three-tier cache and distance-aligned lap deltas.",
        result: "Every season since 2018 through 14 REST endpoints, live at laplens.app.",
      },
      name: "F1 Telemetry Analytics Pipeline",
      tagline: "Head-to-head Formula 1 driver comparisons from official timing data, live at laplens.app.",
      period: "Dec 2025 to Jan 2026",
      kind: "Full-stack",
      venue: "Personal project",
      summary:
        "A full-stack telemetry app that turns official F1 timing data into driver comparisons (speed, throttle and brake, gear, lap delta, race pace, tire degradation) with plain-language insights.",
      highlights: [
        "Serves every season since 2018 through 14 REST endpoints, wrapping FastF1 in a FastAPI service.",
        "Built a distance-aligned lap delta from 1,000 interpolated points per lap that shows where one driver gains time on another.",
        "Added a three-tier cache to avoid slow FastF1 cold loads, plus per-user rate limits with Redis and Supabase auth.",
      ],
      stack: ["Python", "FastAPI", "FastF1", "pandas", "NumPy", "React", "TypeScript", "Redis", "Supabase", "PostgreSQL", "SQL", "Docker"],
      links: [
        { label: "Live app", href: "https://laplens.app" },
        { label: "GitHub", href: "https://github.com/Tejasvaidya10/laplens" },
      ],
    },
    {
      id: "sparkpath",
      readouts: {
        problem: "Underserved youth have little guidance into entertainment careers.",
        approach: "A chatbot assessment on AWS Bedrock (Claude) that maps 41+ careers to a 5-step pathway.",
        result: "3rd place at the AI for Good Hackathon.",
      },
      name: "SparkPath",
      tagline: "AI career discovery for underserved youth aiming at entertainment careers.",
      period: "2025",
      kind: "Hackathon",
      venue: "AI for Good Hackathon · 3rd place",
      summary:
        "A career discovery platform: a short chatbot assessment recommends a path from 41+ careers, then builds a 5-step pathway with matched mentors, progress tracking, and peer networking.",
      highlights: [
        "Placed 3rd at the AI for Good Hackathon.",
        "Used AWS Bedrock (Claude) for career analysis behind a Node.js and Express API with DynamoDB.",
        "Built the React and TypeScript front end covering signup, assessment, learning, and certificates.",
      ],
      stack: ["AWS Bedrock", "Claude", "Node.js", "React", "TypeScript", "DynamoDB"],
      links: [
        { label: "Devpost", href: "https://devpost.com/software/sparkpath-a923ob" },
        { label: "GitHub", href: "https://github.com/Tejasvaidya10/spark" },
      ],
    },
  ],

  skills: {
    "Languages & Data": ["Python", "SQL", "pandas", "NumPy", "PySpark"],
    "GenAI & LLMs": ["Multi-Agent Systems", "RAG", "MCP", "LangChain", "LangSmith", "AWS Bedrock", "Claude", "OpenAI API", "Azure AI Foundry", "LLM-as-Judge", "Ollama", "FAISS"],
    "Machine Learning": ["PyTorch", "scikit-learn", "XGBoost", "Hugging Face Transformers", "spaCy", "Whisper", "SHAP", "NetworkX", "Feature Engineering", "A/B Testing", "Statistics"],
    "Data Engineering": ["Kafka", "Debezium", "Spark Structured Streaming", "Delta Lake", "Databricks", "Snowflake", "PostgreSQL", "Redis"],
    "MLOps & Cloud": ["AWS Lambda", "Azure ML", "Docker", "GitHub Actions", "MLflow", "OPA/Rego", "OpenTelemetry", "Prometheus", "Grafana"],
    "Apps & Analytics": ["FastAPI", "React", "Next.js", "Node.js", "Supabase", "Tableau", "Power BI"],
  },
};

export default data;
