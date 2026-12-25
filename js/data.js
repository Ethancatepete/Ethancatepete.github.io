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
      outcome: "Faster infrastructure rollout. I helped the team cut end-to-end deployment time by two-thirds.",
      highlights: [
        ["Client delivery", "I turn client workflows into product requirements, implement changes across search and REST APIs, then test the results against the client’s tasks."],
        ["Retrieval architecture", "I built a document pipeline that chunks text, embeds passages and indexes vectors for semantic search. A reranker selects the evidence the model sees."],
        ["Model training", "I train custom embedding models in PyTorch and adapt open-weight language models with supervised fine-tuning and LoRA. The product supports local inference through Ollama and hosted models through OpenRouter."],
        ["Evaluation", "I built an evaluation harness that measures retrieval hit rate separately from answer faithfulness. That distinction tells us whether the search missed the source or the model had the evidence and still gave an unsupported answer."],
        ["Cloud infrastructure", "I provision Huawei Cloud environments from scratch with Terraform and help configure the networking between application services."],
        ["Application delivery", "I take client-specific changes from GitLab through to deployment, packaging backend services in Docker and running them on Kubernetes."],
      ],
    },
    {
      organisation: "HKUST Firebird CTF Team",
      role: "Core Member & Course Lecturer",
      dates: "Feb 2026 – Present",
      metric: "1,000+",
      outcome: "students attended live CTF challenges I helped host on cloud and HKUST infrastructure.",
      highlights: [
        ["Course design", "One of seven students selected through COMP2633, COMP3633 and COMP4633. I now lecture in COMP2633, designing competitive cybersecurity material for students starting the same sequence."],
        ["Service operations", "I deploy challenge containers behind Cloudflare WAF and maintain the Linux hosts, REST APIs and SQLite databases that support the student-facing services."],
        ["Competition", "I represent HKUST with Firebird. Our team placed third overall and second in the student category at JerseyCTF VI, and 20th academically at Midnight Sun CTF."],
      ],
    },
    {
      organisation: "Technical Alignment Research Accelerator",
      role: "AI Safety Research Participant",
      dates: "Aug 2026 – Present",
      metric: "46 of 68",
      outcome: "backdoors detected by the retrained reviewer, versus two for the baseline at the same 1% false alarm rate.",
      highlights: [
        ["Study design", "In the Hong Kong cohort, I studied whether a reviewer’s gains survive when a code generator adapts. I tracked four rounds of changes across an experiment spanning 800 APPS programming problems."],
        ["Controlled comparison", "I trained a LoRA adapter and compared four reviewers on the same 412 examples. Holding the false alarm rate fixed prevented a model from appearing more effective just by flagging more code."],
        ["Interpreting results", "Overall AUROC barely changed. Reporting detection at a specific threshold revealed a difference the aggregate score obscured. I also measured how often a system could finish tasks without deferring to a human."],
      ],
    },
    {
      organisation: "Independent inventory application",
      role: "Mobile & Backend Developer",
      dates: "2024 – 2025",
      metric: "iOS + Android",
      outcome: "A shared Flutter application for managing stock, developed independently after requirements interviews with Redress staff.",
      highlights: [
        ["Inventory workflows", "I translated the interviews into workflows for adding, finding, editing and removing inventory. Staff can browse products by brand or category and attach images to records."],
        ["State and storage", "I separated search, navigation and catalogue state with Riverpod providers. I integrated Firebase Authentication and Cloud Firestore, and built a REST backend with SQL for inventory operations."],
        ["Testing", "I combined unit tests for application logic with Flutter widget tests and manual device checks on both platforms to verify complete user flows."],
      ],
    },
  ],

  additionalExperience: [
    {
      title: "Machine learning for traffic sign recognition",
      context: "2026 · HKUST COMP2211",
      text: "I compared a nearest-neighbour classifier using engineered image features with a convolutional network trained on images. I implemented grayscale conversion, convolution, edge magnitude and pooling in NumPy, then split the data by track to keep related frames together instead of treating them as independent examples.",
    },
    {
      title: "Multi-agent systems on AWS",
      context: "Spring 2026 · Independent engineering",
      text: "I built a Python harness connecting OpenClaude to Model Context Protocol servers. I organised recurring tasks into reusable workflows and designed handling for unavailable tools, malformed outputs and untrusted responses between agents. Isolated EC2 environments let me repeat experiments without sharing runtime state.",
    },
    {
      title: "Self-supervised computer vision",
      context: "2025 · Research study",
      text: "I trained ResNet models in PyTorch on a dog-breed dataset to compare contrastive representation learning with supervised classification. I tracked classification performance and representation efficiency across experiments and documented the baseline comparisons in a technical report.",
    },
    {
      title: "CIS Hackathon",
      context: "2024 · Team competition",
      text: "My team placed second out of 62 teams at the Microsoft-sponsored CIS Hackathon. The challenge was to scope and build a product within the event’s time limit.",
    },
    {
      title: "Code Your Own Universe · Creator & speaker",
      context: "2023 · ESF CoCo",
      text: "I presented a browser-based simulation to more than 200 students. I compiled the Rust engine to WebAssembly and exposed native functions to Rhai scripts. With Monaco embedded in the Yew interface, I could edit a cell’s rules during the talk and show the result without rebuilding the program.",
    },
    {
      title: "AIoT education programme · Image classification",
      context: "2022 – 2023 · HKGEF",
      text: "Selected for a fully funded programme with a 10% acceptance rate. I curated 160 images across ten nail categories, normalised them to 128 × 128 pixels and connected a TensorFlow classifier to a Streamlit interface. The small test set limited what I could conclude about performance on new photographs.",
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
