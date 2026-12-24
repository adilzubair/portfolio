// Single source of truth for everything shown on the site.
// Update facts here; components and SEO metadata read from this file.

export const site = {
  url: "https://www.muhamedadil.com",
  name: "Muhamed Adil",
  fullName: "Muhamed Adil Edavana Valappil",
  role: "Applied AI Engineer",
  location: "the UAE",
  city: "Abu Dhabi",
  email: "muhamedadil03@gmail.com",
  resume: "/resume.pdf",
  // Toggles the "open to roles" badge in the hero.
  availability: {
    open: false,
    label: "Open to on-site roles in the UAE",
  },
  headline: "I build AI tools and run the GPU cluster that serves our models.",
  intro: [
    "At Intel, I worked on getting TinyLlama to run on laptop CPUs. Later, at Greentruth, I moved model inference in-house so sensitive data could stay on the company’s own machines.",
    "How much can you do with the hardware you already have? I keep coming back to that question. That’s how I ended up building FindIt for a USB drive and Loomin-Docs for teams working on air-gapped networks.",
  ],
  socials: [
    { label: "GitHub", handle: "adilzubair", href: "https://github.com/adilzubair" },
    { label: "LinkedIn", handle: "in/muhamedadil", href: "https://www.linkedin.com/in/muhamedadil/" },
    { label: "X", handle: "@adilwritescode", href: "https://x.com/adilwritescode" },
  ],
  // Spelling variants people search for; used in meta keywords and JSON-LD.
  alternateNames: [
    "Muhammed Adil",
    "Mohamed Adil",
    "Mohammed Adil",
    "Muhammad Adil",
    "Mohammad Adil",
    "Muhamed Adhil",
    "Muhammed Adhil",
    "Mohamed Adhil",
    "Mohammed Adhil",
    "Muhammad Adhil",
    "Mohammad Adhil",
    "Muhammed Adil Edavana Valappil",
    "Mohamed Adil Edavana Valappil",
    "Mohammed Adil Edavana Valappil",
    "Muhammad Adil Edavana Valappil",
    "Mohammad Adil Edavana Valappil",
    "Muhamed Adhil Edavana Valappil",
    "Muhammed Adhil Edavana Valappil",
    "Mohamed Adhil Edavana Valappil",
    "Mohammed Adhil Edavana Valappil",
    "Muhammad Adhil Edavana Valappil",
    "Mohammad Adhil Edavana Valappil",
  ],
  contactFormEndpoint: "https://getform.io/f/aqomozwa",
};

export type Role = {
  company: string;
  title: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    company: "Cyber Core Technology",
    title: "AI Engineer",
    start: "Jul 2026",
    end: "Present",
    location: "Abu Dhabi, UAE",
    summary: "I bring GPU nodes online, deploy models and build the internal tools that use them.",
    highlights: [
      "Develop internal AI applications from implementation through deployment.",
      "Set up GPU compute nodes, from operating system installation to integration into a Kubernetes cluster.",
      "Run day-to-day operations of the GPU-backed Kubernetes infrastructure.",
      "Deploy and serve AI models on the cluster.",
    ],
  },
  {
    company: "Greentruth Technology",
    title: "Software Engineer",
    start: "Aug 2025",
    end: "Jun 2026",
    location: "Dubai, UAE",
    summary:
      "I fine-tuned language models with LoRA, moved inference on-premises and built an evaluation pipeline.",
    highlights: [
      "Designed and deployed decision support applications using LLMs and SLMs to automate operational workflows.",
      "Led the move to local LLM inference with Ollama, cutting external API dependency and keeping sensitive data on-premise.",
      "Built evaluation pipelines combining BLEU, ROUGE and human review to track factuality and drive down hallucinations.",
      "Shipped LLM inference behind FastAPI with JWT auth, rate limiting and structured output validation.",
      "Fine-tuned BERT, GPT-2 and Phi-3 on domain data with LoRA and QLoRA on consumer GPUs.",
      "Built Stable Diffusion image generation and vision-enabled chat workflows.",
    ],
  },
  {
    company: "Cooee",
    title: "Software Engineer",
    start: "May 2025",
    end: "Jul 2025",
    location: "Remote, Australia",
    summary: "I cut notification latency by 90% by reworking RabbitMQ queues and background jobs.",
    highlights: [
      "Reworked async workflows and RabbitMQ queues, cutting end-to-end notification latency by 90%.",
      "Profiled API and database query paths to fix bottlenecks affecting 1,000+ users.",
      "Optimized PostgreSQL queries and schema migrations, cutting database response times by 40%.",
      "Built a transactional number-porting API with validation, audit trail and admin controls.",
      "Implemented JWT auth, OAuth flows and audit logging for sensitive operations.",
    ],
  },
  {
    company: "National Chung Cheng University",
    title: "Research Intern",
    start: "Jul 2024",
    end: "Sep 2024",
    location: "Chiayi, Taiwan",
    summary:
      "I co-authored two papers on using machine learning to interpret hyperspectral images.",
    highlights: [
      "Co-authored “Modern Trends and Recent Applications of Hyperspectral Imaging” (Technologies, 2025), analyzing 150+ studies on ML/DL for classification and detection across healthcare, agriculture, remote sensing, and environmental monitoring.",
      "Co-authored “Advancing Urban Development: Applications of Hyperspectral Imaging in Smart City Innovations and Sustainable Solutions” (Smart Cities, 2025), reviewing AI/IoT-enabled HSI for air and water quality, waste management, transportation, and energy, with focus on edge computing and real-time processing.",
    ],
  },
  {
    company: "Intel Corporation",
    title: "Industrial Trainee, GenAI Edge Deployment",
    start: "May 2024",
    end: "Jul 2024",
    location: "Bangalore, India",
    summary: "I optimized TinyLlama for laptop CPUs and automated inference benchmarks with OpenVINO.",
    highlights: [
      "Quantized and graph-optimized TinyLlama inference for Intel AI laptops.",
      "Automated model conversion and latency/throughput benchmarking across hardware.",
      "Built a Gradio interface for real-time inference with tunable decoding parameters.",
    ],
  },
  {
    company: "Al Wafaa Group",
    title: "Data Analyst Intern",
    start: "Aug 2023",
    end: "Sep 2023",
    location: "Dubai, UAE",
    summary: "I built a data pipeline for over 3,000 customer records and automated lead qualification.",
    highlights: [
      "Automated an ETL pipeline over 3,000+ customer records to surface upsell and retention insights.",
      "Automated lead qualification and CRM workflows in Python, reducing manual effort by 70%.",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  repo?: string;
  live?: string;
  status?: string;
  topic: "Inference" | "Agents" | "Search" | "Training" | "Apps";
  icon: string;
  featured?: boolean;
  evidence?: { title: string; detail: string; href: string; label: string };
};

// Featured projects lead with production-style AI work: retrieval, agents, on-device inference, deployment.
export const projects: Project[] = [
  {
    slug: "mynf",
    title: "mynf",
    topic: "Inference",
    icon: "mac",
    featured: true,
    tagline: "A Metal inference engine that runs a 35B model on my M5 Pro MacBook.",
    description: "I built mynf for one model and one machine. It runs Qwen4-35B-A3B on an M5 Pro MacBook Pro with 48 GB of unified memory. I repacked quantized weights for the GPU’s matrix units and used DFlash2 to predict a tree of tokens that the model checks in a single pass.",
    evidence: {
      title: "153–158 tokens per second on Python code",
      detail: "I measured warm runs generating 512 tokens with greedy decoding. On the same machine, mynf reached 84–91 tokens per second on prose and 96–113 on a question about a 6,253-token source file.",
      href: "/writing/mynf",
      label: "Read the interactive write-up",
    },
    stack: ["Metal", "Objective-C++", "GGUF", "Apple Silicon", "Qwen4", "DFlash2"],
    repo: "https://github.com/adilzubair/mynferance",
  },
  {
    slug: "findit",
    topic: "Search",
    icon: "search",
    title: "FindIt",
    featured: true,
    tagline: "Search photos, videos and voice notes by meaning, right from a USB drive.",
    status: "Development preview",
    evidence: {
      title: "Testing on a physical drive",
      detail: "I tested exact and semantic search on an 8 GB FAT32 USB stick, then used the prepared drive on a second PC. The indexing worker passed 25 recovery tests, including interrupted writes and a simulated full disk.",
      href: "https://github.com/adilzubair/FindIt/blob/main/docs/validation.md",
      label: "View validation results",
    },
    description:
      "I wanted to find a scene in a video by describing it, even on a PC without an internet connection. FindIt runs from a USB drive on Windows. It combines keyword and vector search with Whisper transcripts to find matching moments in video and audio.",
    stack: ["C# / .NET", "Whisper", "USearch", "EmbeddingGemma 2", "SQLite FTS5"],
    repo: "https://github.com/adilzubair/FindIt",
    live: "https://findit.muhamedadil.com/",
  },
  {
    slug: "cortex",
    topic: "Agents",
    icon: "agents",
    title: "Cortex",
    featured: true,
    tagline: "A local coding agent that traces Python symbols and searches your codebase.",
    evidence: {
      title: "Incremental indexing",
      detail: "I use a SHA-256 hash for each file so a small edit only triggers new embeddings for the files that changed.",
      href: "/writing/how-cortex-reads-your-code",
      label: "Read the engineering notes",
    },
    description:
      "Cortex indexes a repository so its agents can plan changes, explore the code and implement a solution. It hashes files to index only what changed, uses Jedi to trace Python symbols and reranks search results before sending context to a model. It works with local models through Ollama or with OpenAI.",
    stack: ["Python", "LangGraph", "Ollama", "ChromaDB", "Jedi LSP", "LangChain"],
    repo: "https://github.com/adilzubair/cortex",
  },
  {
    slug: "loomin-docs",
    topic: "Apps",
    icon: "docs",
    title: "Loomin-Docs",
    tagline: "Collaborative writing with a grounded AI assistant, fully air-gapped.",
    description:
      "A team can edit documents together and ask questions about its own PDFs and notes without an internet connection. The assistant retrieves relevant passages and masks personal information before sending them to a local model. The entire editor ships as an offline Docker bundle for RHEL 9.",
    stack: ["FastAPI", "React", "Ollama", "FAISS", "Docker", "RHEL 9"],
    repo: "https://github.com/adilzubair/Loomin-Docs",
  },
  {
    slug: "scout",
    topic: "Search",
    icon: "scout",
    title: "Scout",
    tagline: "A private launcher for Windows 11, with optional local AI.",
    description:
      "Open apps, search files and browser history, change settings or restore a workspace from one shortcut. Scout runs locally on Windows 11. Optional on-device models rank results and help match queries to what you meant. Available in public beta.",
    stack: ["C#", ".NET", "WPF", "EmbeddingGemma", "Local AI"],
    repo: "https://github.com/adilzubair/scout",
    live: "https://scout.muhamedadil.com/",
  },
  {
    slug: "ai-harness-basics",
    topic: "Agents",
    icon: "harness",
    title: "AI Harness Basics",
    tagline: "An agent harness, built up in five runnable stages.",
    description:
      "A Python take on TejasQ's basically-ai-harness: a raw tool-using loop, then guardrails and context trimming, a harness that owns the environment, verification with retries, and deterministic recovery logic.",
    stack: ["Python", "Agents"],
    repo: "https://github.com/adilzubair/AI-harness-basics",
  },
  {
    slug: "agents-from-scratch",
    topic: "Agents",
    icon: "bot",
    title: "Agents from Scratch",
    tagline: "Agent design patterns, built from the ground up in Python.",
    description:
      "Building blocks and workflows for AI agents: tool use, retrieval, structured outputs, prompt chaining, routing, parallelization and orchestration.",
    stack: ["Python", "LLMs"],
    repo: "https://github.com/adilzubair/agents-from-scratch",
  },
  {
    slug: "fine-tuning",
    topic: "Training",
    icon: "training",
    title: "Phi-3 QLoRA",
    tagline: "Fine-tuning a language model for medical Q&A on a consumer GPU.",
    evidence: {
      title: "Training setup",
      detail: "I configured the run for 15,000 examples with rank-16 adapters. Each GPU processes two examples at a time and accumulates gradients over eight steps before updating the weights.",
      href: "https://github.com/adilzubair/phi3-medical-qlora/blob/master/src/train.py",
      label: "View training configuration",
    },
    description:
      "I wanted to adapt Phi-3 Mini to medical questions on a consumer GPU. I loaded the base model in 4-bit precision, froze its weights and trained LoRA adapters on the attention and feed-forward layers.",
    stack: ["PyTorch", "PEFT", "bitsandbytes", "QLoRA"],
    repo: "https://github.com/adilzubair/phi3-medical-qlora",
  },
  {
    slug: "openvino-llm",
    topic: "Inference",
    icon: "cpu",
    title: "TinyLlama on Intel CPUs",
    tagline: "A local chatbot optimized for Intel laptops with OpenVINO.",
    description:
      "Converts and compresses TinyLlama to OpenVINO for CPU inference, served through a Gradio chat UI with tunable temperature, top-p, top-k and repetition penalty. Built during the Intel industrial training.",
    stack: ["OpenVINO", "Python", "Gradio"],
    repo: "https://github.com/adilzubair/Bitmasters_Intel_LLM",
  },
  {
    slug: "local-rag",
    topic: "Search",
    icon: "books",
    title: "Local RAG Agents",
    tagline: "An agent that searches local documents parsed with Docling.",
    description:
      "A set of local RAG systems running Mistral and Phi-3 through Ollama: an agentic chat with semantic chunking over ChromaDB, a Docling-based multi-format document agent with LangGraph, and streaming and Wikipedia-sourced variants.",
    stack: ["LangGraph", "LangChain", "Docling", "ChromaDB", "FastAPI"],
    repo: "https://github.com/adilzubair/local-rag-agents",
  },
  {
    slug: "prism",
    topic: "Apps",
    icon: "prism",
    title: "PRISM",
    tagline: "Multi-model, multimodal chat with per-user cost tracking.",
    description:
      "A full-stack chat platform with streaming responses, image input, conversation memory and switching between OpenAI and Gemini. Every request is metered so token usage and API cost are visible per user, with JWT-isolated conversations on a React, Radix and Tailwind frontend.",
    stack: ["FastAPI", "React", "TypeScript", "OpenAI", "Gemini"],
    repo: "https://github.com/adilzubair/switch-chat",
  },
  {
    slug: "odin",
    topic: "Agents",
    icon: "chart",
    title: "Odin",
    tagline: "Multi-agent trading companion with autonomous trading and alerts.",
    description:
      "A team of analyst, trader and risk-manager agents reviews a stock from different angles, alongside autonomous trading through Alpaca, real-time monitoring and alerts that fire when past market conditions recur. Built with collaborators.",
    stack: ["FastAPI", "Next.js", "ChromaDB", "PostgreSQL", "Alpaca"],
    repo: "https://github.com/adilzubair/Odin-AI-Trading-Companion",
  },
  {
    slug: "iftarinuae",
    topic: "Apps",
    icon: "moon",
    title: "IftarInUAE",
    tagline: "A community guide to Iftar spots across the UAE.",
    description:
      "I built a way for people to find and share Iftar spots near them. More than 40,000 people visited the site, and the community contributed nearly 200 places across the UAE.",
    stack: ["React", "Express", "PostgreSQL", "Firebase Auth", "TanStack Query", "Vite"],
    repo: "https://github.com/adilzubair/iftarinuae",
    live: "https://www.iftarinuae.com/",
  },
  {
    slug: "deckspring",
    topic: "Apps",
    icon: "deck",
    title: "Deckspring",
    tagline: "Create and edit slide decks with AI — hosted or local.",
    description:
      "Generates a deck from a prompt, keeps each slide as editable React source, and exports to HTML, PDF or editable PowerPoint. Run it locally with any OpenAI-compatible model, or use the hosted version with a private deck library.",
    stack: ["TypeScript", "React", "pnpm + Turbo"],
    repo: "https://github.com/adilzubair/deckspring",
    live: "https://deckspring.muhamedadil.com/",
  },
  {
    slug: "transformer-lab",
    title: "Transformer Lab",
    topic: "Training",
    icon: "network",
    tagline: "Three language models built from scratch, from bigrams to a GPT-style transformer.",
    description: "I implemented the same next-token prediction task three ways in PyTorch. The first model uses only the previous token. The second adds learned embeddings, and the third uses positional embeddings and multi-head attention.",
    stack: ["Python", "PyTorch", "Transformers"],
    repo: "https://github.com/adilzubair/transformer-lab",
  },
  {
    slug: "portflow",
    title: "Portflow",
    topic: "Apps",
    icon: "wallet",
    tagline: "One view of holdings across brokers, markets and asset classes.",
    description: "Portflow tracks holdings and portfolio allocation across markets including India, the US and the UAE. It can extract positions from screenshots for review, import and export holdings as JSON, and refresh prices across markets.",
    stack: ["Next.js", "Supabase", "PWA"],
    repo: "https://github.com/adilzubair/portflow",
  },
  {
    slug: "gpt2-lora",
    title: "GPT-2 LoRA",
    topic: "Training",
    icon: "tune",
    tagline: "Teaching GPT-2 Medium to follow instructions with LoRA adapters.",
    description: "I trained adapters on filtered Alpaca examples using the instruction, input and response format. Keeping the 355 million base parameters frozen let me train just the low-rank updates.",
    stack: ["GPT-2", "LoRA", "Alpaca"],
    repo: "https://github.com/adilzubair/gpt2-medium-lora-instruct",
  },
  {
    slug: "distilbert",
    title: "DistilBERT on AG News",
    topic: "Training",
    icon: "news",
    tagline: "Comparing full fine-tuning and LoRA on the same news classification task.",
    description: "I used AG News to compare updating every DistilBERT parameter against training low-rank adapters. The two experiments let me compare classification accuracy and the number of trainable weights.",
    stack: ["DistilBERT", "PEFT", "LoRA"],
    repo: "https://github.com/adilzubair/agnews-distilbert",
  },
  {
    slug: "bluetooth-off",
    title: "Bluetooth Off",
    topic: "Apps",
    icon: "bluetooth",
    tagline: "Turn off Bluetooth on a Windows PC from an Apple Shortcut.",
    description: "A Windows tray app lets my Shortcut check Bluetooth status and turn it off over a private Tailscale connection. The app exposes just those two operations.",
    stack: ["Windows", "Tailscale", "Shortcuts"],
    repo: "https://github.com/adilzubair/bluetooth-off",
  },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "LLM & ML",
    items: ["RAG", "Agentic workflows", "LangGraph", "LangChain", "LoRA / QLoRA", "PEFT", "PyTorch", "Transformers", "Evaluation (BLEU, ROUGE, human)"],
  },
  { group: "Serving & inference", items: ["Model serving on Kubernetes", "Ollama", "OpenVINO", "Quantization", "Gradio"] },
  { group: "Backend", items: ["FastAPI", "Go", "Node.js", "RabbitMQ", "JWT / OAuth"] },
  { group: "Data", items: ["PostgreSQL", "SQLite", "MongoDB", "ChromaDB", "FAISS", "SQLAlchemy"] },
  { group: "Infra", items: ["Kubernetes", "GPU nodes", "Docker", "Linux", "GitHub Actions", "AWS"] },
  { group: "Languages", items: ["Python", "Go", "TypeScript", "C#", "SQL", "C"] },
];

export type Publication = {
  title: string;
  venue: string;
  year: string;
  // The entry matching `me` is highlighted when rendered.
  authors: string[];
  me: string;
  doi: string;
  href: string;
};

// Peer-reviewed papers from the NCCU research internship.
export const publications: Publication[] = [
  {
    title: "Modern Trends and Recent Applications of Hyperspectral Imaging: A Review",
    venue: "Technologies 13(5), 170",
    year: "2025",
    authors: ["M.-F. Cheng", "A. Mukundan", "R. Karmakar", "M. A. Edavana Valappil", "J. Jouhar", "H.-C. Wang"],
    me: "M. A. Edavana Valappil",
    doi: "10.3390/technologies13050170",
    href: "https://www.mdpi.com/2227-7080/13/5/170",
  },
  {
    title:
      "Advancing Urban Development: Applications of Hyperspectral Imaging in Smart City Innovations and Sustainable Solutions",
    venue: "Smart Cities 8(2), 51",
    year: "2025",
    authors: ["A. Mukundan", "R. Karmakar", "J. Jouhar", "M. A. Edavana Valappil", "H.-C. Wang"],
    me: "M. A. Edavana Valappil",
    doi: "10.3390/smartcities8020051",
    href: "https://www.mdpi.com/2624-6511/8/2/51",
  },
];

export const achievements: { title: string; detail: string; year?: string }[] = [
  { title: "Winner, Yukthi Hackathon", detail: "GPT-powered WhatsApp ordering bot", year: "2024" },
  { title: "Runner-up, FrostCode Hackathon", detail: "AI chatbot development" },
  { title: "Finalist, EY CTF Challenge", detail: "Cybersecurity meets machine learning" },
  {
    title: "President, Saintgits AI Club",
    detail: "Led workshops, hackathons and speaker events; mentored members",
    year: "2024 – 2025",
  },
];

export const education = {
  school: "Saintgits College of Engineering",
  degree: "B.Tech, Computer Science and Engineering",
  years: "2021 – 2025",
  location: "Kerala, India",
};
