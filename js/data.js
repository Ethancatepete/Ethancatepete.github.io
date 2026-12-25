// Who is Ec — site content.
// Every claim below is sourced from the public GitHub API (api.github.com/users/Ethancatepete,
// fetched 2026-12-24), the public repositories' READMEs and source, or the local sibling
// projects under /home/ec/Desktop/Projects (read-only inspection, same date).
// No personal details beyond the public GitHub profile are included.

export const site = {
  identity: {
    name: "Ec",
    handle: "Ethancatepete",
    statement: "I like figuring out where a system’s assumptions break.",
    bio: [
      "I play CTFs and write about the web and binary challenges I solve. My favourite part is tracing a surprising result back to the line of code that explains it.",
      "In AI safety and security, I’m especially interested in how much we can trust automated code review. What happens when the model writing the code learns which mistakes the reviewer tends to miss?",
    ],
    since: 2022,
    links: { github: "https://github.com/Ethancatepete" },
  },

  projects: [
    {
      id: "ai-p2p",
      name: "AI-P2P — Adaptive Code Review Evaluation",
      dates: "Dec 2026 · AI Safety Research",
      description: "Evaluated four AI code reviewers on **412 shared examples** drawn from an experiment spanning 800 APPS problems. At a **1% false alarm rate**, the retrained reviewer identified **46 of 68 backdoors** compared with two for the baseline, despite little change in overall AUROC.",
      stack: ["Python", "PyTorch", "QLoRA", "APPS", "AUROC", "LaTeX"],
      link: "https://github.com/Ethancatepete/AI-P2P-Experiment",
    },
    {
      id: "towin",
      name: "ToWin — Developer Dashboard & Email Assistant",
      dates: "Jul – Sep 2026",
      description: "Built a unified workspace for GitHub, Codeforces, LeetCode, Gmail and task management. Implemented **22 REST endpoints and three background workers** for polling and synchronisation, isolated each account’s email search in a **dedicated ChromaDB collection**, and covered the application with **80+ automated tests**.",
      stack: ["Next.js", "TypeScript", "NextAuth", "MongoDB", "Redis", "BullMQ", "Ollama", "ChromaDB", "Vitest", "Playwright"],
    },
    {
      id: "cyou",
      name: "CYOU — Programmable Cellular Automata",
      dates: "2023 · ESF CoCo",
      description: "Developed a **browser-based simulation engine** for a live talk, compiling Rust to WebAssembly and pairing the grid with an embedded Monaco editor. **Per-state Rhai scripts** let the audience change how cells evolve without recompiling the application.",
      stack: ["Rust", "WebAssembly", "Yew", "Rhai", "Monaco", "Trunk"],
      link: "https://github.com/Ethancatepete/CYOU",
    },
    {
      id: "deepfake",
      name: "Audio-Visual Deepfake Detection",
      dates: "Apr 2026 · COMP4634",
      description: "Combined **two EfficientNet-B0 classifiers** trained on video frames and audio spectrograms into a single prediction. Demonstrated a misclassification on an altered clip, then compared the original detector with a **defensive wrapper** around the same models in a live presentation.",
      stack: ["Python", "PyTorch", "FFmpeg", "OpenCV", "torchaudio", "EfficientNet-B0"],
      link: "https://github.com/Ethancatepete/AI-Deepfake-Project",
    },
    {
      id: "braindead",
      name: "Braindead — Freelance Invoicing & Client Management",
      dates: "2026 · In development",
      description: "Designed a **relational billing model** linking client accounts, projects and invoices through explicit ownership records. Stored monetary values as **integer cents** to avoid rounding errors in invoice totals and began building the client interface in React.",
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS"],
    },
    {
      id: "tara",
      name: "TARA — Model Adaptation & Review Deferral",
      dates: "2026 · Technical Alignment Research Accelerator",
      description: "Tracked **four rounds of adaptation** between a code generator and a reviewer to measure whether earlier gains persisted. Compared detection under a **2% false positive budget** and examined how deferring uncertain decisions affected the number of tasks completed without human review.",
      stack: ["Python", "QLoRA", "Model Evaluation", "LaTeX"],
    },
    {
      id: "cve-scanner",
      name: "Automated CVE Scanner — Dependency Monitoring",
      dates: "Feb 2026",
      description: "Built a **dependency reporting dashboard** that matches uploaded package manifests against public advisories and displays affected versions, severity and available fixes. Added **hourly checks** so users receive updated results without uploading the same manifest again.",
      stack: ["Python", "FastAPI", "SQLite", "JWT", "React", "Vite"],
    },
    {
      id: "3d-animations",
      name: "3D Animations — Interactive WebGL Studies",
      dates: "Jul – Aug 2026",
      description: "Created **three standalone browser scenes** comparing time-driven and scroll-driven motion. Rendered Aurora Field with a WebGL shader, synchronised a 3D camera journey with **GSAP ScrollTrigger** in Cosmic Conduit, and separated SUMMIT’s design tokens from its canvas animation.",
      stack: ["JavaScript", "WebGL", "Three.js", "GSAP", "HTML", "CSS"],
      link: "https://github.com/Ethancatepete/3D-animations",
    },
    {
      id: "comp4634",
      name: "Network Monitoring & Systems Security",
      dates: "Mar – Sep 2026 · COMP4634",
      description: "Implemented a **network scan detector in Go** and compared how network traffic, process memory and web applications expose different evidence of suspicious behaviour. Used **C and x86 assembly** to connect source-level memory errors with their runtime effects.",
      stack: ["Go", "C", "x86 Assembly", "Python"],
      link: "https://github.com/Ethancatepete/COMP4634-Work",
    },
    {
      id: "rag",
      name: "RAG Project — Document Ingestion Experiments",
      dates: "Jun 2026 · Study",
      description: "Built a **document ingestion notebook** with LangChain loaders and pinned the Python environment with **uv** to make experiments reproducible. The notebook covers ingestion and setup; comparing retrieval quality across different passage sizes remains future work.",
      stack: ["Python", "LangChain", "LangGraph", "uv"],
    },
    {
      id: "nails",
      name: "Predicting Nails — Image Classification",
      dates: "Nov 2022 – Feb 2023 · Coursework",
      description: "Trained a **convolutional neural network** to classify nail conditions from labelled photographs. Normalised images in Colab, monitored **50 training epochs** with TensorBoard and evaluated the classifier on a held-out set of photographs.",
      stack: ["Python", "TensorFlow", "Keras", "TensorBoard", "Google Colab"],
      link: "https://github.com/Ethancatepete/Project",
    },
    {
      id: "safe-vibecoding",
      name: "Safe Vibecoding — Product Interface Prototype",
      dates: "Mar 2026 · Prototype",
      description: "Prototyped a landing page for an AI coding tool with a **simulated terminal**, feature walkthrough and sign-up form. Integrated **Supabase authentication helpers and NextAuth** before shelving the prototype at the interface stage.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "NextAuth"],
    },
  ],

  stack: [
    {
      group: "Security",
      items: ["Web and API security", "Reverse engineering", "Fuzzing", "Network monitoring", "Burp Suite", "Ghidra", "GDB"],
    },
    {
      group: "AI safety",
      items: ["Model evaluation", "Agent security", "PyTorch", "LoRA / QLoRA", "Supervised fine-tuning"],
    },
    {
      group: "Retrieval & ML",
      items: ["RAG", "Vector search", "ChromaDB", "Ollama", "OpenRouter"],
    },
    {
      group: "Systems & infra",
      items: ["Huawei Cloud", "Terraform", "Kubernetes", "Docker", "GitLab", "Linux", "AWS EC2", "Cloudflare WAF"],
    },
    {
      group: "Applications",
      items: ["Next.js", "React", "Flutter", "FastAPI", "Redis", "PostgreSQL", "MongoDB", "Vitest", "Playwright"],
    },
    {
      group: "Languages",
      items: ["Python", "TypeScript", "C", "C++", "Rust", "Go", "Dart", "JavaScript", "SQL", "x86 assembly"],
    },
  ],

  experience: [
    {
      organisation: "Wyni Tech",
      role: "Forward Deployed AI Engineer",
      dates: "Mar 2026 – Present",
      metric: "3×",
      outcome: "I helped cut end-to-end infrastructure deployment time to one-third of what it took before.",
      highlights: [
        ["Client delivery", "I translate client requirements into changes to our AI product. My work spans the full application, from adapting language models with LoRA to building the APIs that serve them."],
        ["Search quality", "I train embedding models in PyTorch and build retrieval pipelines that rerank passages. I measure two things separately: did we find the right source, and does it support the answer?"],
        ["Cloud deployment", "I help set up Huawei Cloud environments from scratch, provisioning infrastructure with Terraform and configuring networking. I use GitLab, Docker and Kubernetes to take services from source code to running containers."],
      ],
    },
    {
      organisation: "HKUST Firebird CTF Team",
      role: "Core Member & Course Lecturer",
      dates: "Feb 2026 – Present",
      metric: "1,000+",
      outcome: "students served by the live CTF challenges I helped host.",
      highlights: [
        ["Security education", "I was one of seven students selected through HKUST’s competitive cybersecurity course sequence. Now I design material and teach COMP2633, the course where that sequence starts."],
        ["Live events", "I maintain the Linux servers, containers and APIs that keep challenges available to students. I also compete with Firebird internationally."],
      ],
    },
    {
      organisation: "Technical Alignment Research Accelerator",
      role: "AI Safety Research Participant",
      dates: "Aug 2026 – Present",
      metric: "4 rounds",
      outcome: "of testing how a code reviewer performs when the model writing the code adapts to it.",
      highlights: [
        ["Experiment design", "I fine-tuned a reviewer and compared four models on the same 412 examples. I held the false alarm rate constant so a reviewer couldn’t score better simply by flagging more code."],
        ["Findings", "At a 1% false alarm rate, the retrained reviewer caught 46 of 68 backdoors. The baseline caught two. Looking only at the overall score would have hidden that difference."],
      ],
    },
    {
      organisation: "NGO inventory project",
      role: "Mobile App Developer",
      dates: "2024 – 2025",
      metric: "iOS + Android",
      outcome: "one inventory app built around the needs of an NGO’s staff.",
      highlights: [
        ["Product discovery", "I interviewed the people who would use the inventory system, then translated their requirements into a shared mobile interface using Flutter and Riverpod."],
        ["Quality assurance", "I built the REST backend with SQL and Firebase and tested the app at three levels: individual functions, interface components and complete flows on devices."],
      ],
    },
  ],

  contact: {
    heading: "Find me on GitHub",
    note: "I’m @Ethancatepete. If you have a question about a project, open an issue in its repository.",
    links: [
      { label: "GitHub", href: "https://github.com/Ethancatepete" },
      { label: "Source", href: "https://github.com/Ethancatepete/Ethancatepete.github.io" },
    ],
  },
};
