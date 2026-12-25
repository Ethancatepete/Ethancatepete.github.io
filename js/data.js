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
    // source: https://github.com/Ethancatepete/CYOU (created 2023-06-24, pushed 2024-11-15)
    // README.md, Cargo.toml, src/main.rs, src/cell.rs
    {
      id: "cyou",
      name: "CYOU",
      year: "2023",
      kind: "Personal project",
      summary:
        "A scriptable cellular automata sandbox that runs in the browser, built with Rust, Yew and Rhai.",
      description:
        "I built Code Your Own Universe for a talk at ESF CoCo 2023. I wanted the audience to be able to change a simulation while watching it. Rust and WebAssembly run the grid in the browser, and the Yew interface puts a Monaco editor alongside it.",
      insight: "Each cell state gets its own Rhai script. That separates the rules from the simulation engine: you can edit how one state behaves without rebuilding the Rust application.",
      stack: {
        Simulation: "Rust compiled to WebAssembly runs the grid in the browser.",
        Scripting: "Rhai defines each cell state’s rules. Monaco lets visitors edit them live.",
        Interface: "Yew renders the controls and editor. Trunk builds the browser app.",
      },
      status: "archived",
      link: "https://github.com/Ethancatepete/CYOU",
      featured: true,
    },

    // source: local /home/ec/Desktop/Projects/ToWin (git history from 2026-07-13, last 2026-09-17)
    // README.md, package.json, src/connectors, src/features, src/models, docs/operations.md
    {
      id: "towin",
      name: "ToWin",
      year: "2026",
      kind: "Personal project",
      summary:
        "A dashboard for my coding activity, tasks and email.",
      description:
        "ToWin brings my GitHub, Codeforces and LeetCode activity together with my tasks and Gmail. I built 22 REST endpoints and three background workers so email polling, GitHub sync and queued updates don’t have to run during a page request.",
      insight: "The assistant can look up relevant messages before acting on a task. Local Ollama models embed the email, and each account has a separate ChromaDB collection. I covered the app with over 80 automated tests, including browser flows in Playwright.",
      stack: {
        Dashboard: "Next.js 15, React 19 and TypeScript, with Tailwind CSS for styling and React Hook Form with Zod for forms.",
        Accounts: "NextAuth handles sign-in. Mongoose connects the application to MongoDB.",
        "Background jobs": "BullMQ queues work in Redis. Three workers handle Gmail polling, GitHub sync and queued updates outside the request cycle.",
        "Mail search": "Ollama creates embeddings locally. ChromaDB keeps a separate search collection for each account.",
        Testing: "Vitest and React Testing Library for application tests, Playwright for end-to-end browser flows.",
      },
      status: "active",
      link: null,
      featured: true,
    },

    // source: local /home/ec/Desktop/Projects/Braindead (git history from 2026-04-03)
    // docs/SCHEMA.md, package.json, src/lib/db/schema/*.ts, note.txt
    {
      id: "braindead",
      name: "Braindead",
      year: "2026",
      kind: "Personal project",
      summary: "I rebuilt a freelance invoicing and client management app by hand to practise system design.",
      description: "I started with the data behind a freelance invoice. A client can have several projects, and every invoice has to belong to the right account. I modelled those relationships in PostgreSQL with Drizzle ORM before building the Next.js interface.",
      insight: "Two decisions shape the schema: storing amounts as integer cents avoids floating-point rounding in totals, and tracking ownership lets the app check who can access each record. The React interface is still in progress.",
      stack: {
        Interface: "Next.js 16 and React 19 with TypeScript, Tailwind CSS and PostCSS. The client and invoice screens are still in progress.",
        Storage: "PostgreSQL stores clients, projects and invoices. The pg driver connects the application to the database.",
        "Data model": "Drizzle ORM defines ownership and relationships in TypeScript. Drizzle Kit manages schema changes. Invoice totals use integer cents.",
      },
      status: "active",
      link: null,
      featured: false,
    },

    // source: https://github.com/Ethancatepete/AI-P2P-Experiment (created 2026-12-10)
    // README.md; local /home/ec/Desktop/Projects/TARA (FINAL_REPORT.md, PROJECT_GUIDE.md, results/)
    {
      id: "ai-p2p",
      name: "AI-P2P-Experiment",
      year: "2026",
      kind: "Experiment",
      summary: "I tested whether retraining a code reviewer still helps when the model writing the code adapts to it.",
      description: "Across 800 APPS problems, a model rewrote Python solutions after each round of reviewer training. I trained a LoRA adapter for the reviewer and compared four reviewers on the same 412 examples, holding the allowed false alarm rate constant.",
      insight: "At a 1% false alarm rate, the retrained reviewer caught 46 of 68 backdoors. The baseline caught two. The overall AUROC barely changed, so looking only at that metric would have hidden the difference at the threshold I cared about.",
      stack: {
        Training: "Python and PyTorch for the reviewer training loop, with QLoRA for adapter tuning.",
        Evaluation: "APPS programming tasks, a shared set of 412 examples and a fixed false alarm rate for comparing reviewers.",
        Reporting: "LaTeX for the report comparing AUROC with detection at the chosen operating threshold.",
      },
      status: "experiment",
      link: "https://github.com/Ethancatepete/AI-P2P-Experiment",
      featured: false,
    },

    // source: local /home/ec/Desktop/Projects/TARA (Ideas/PROJECT_GUIDE.md, Ideas/FINAL_REPORT.md,
    // Ideas/CHECKPOINT.md, Research/SOURCES.md, results/)
    {
      id: "tara",
      name: "TARA",
      year: "2026",
      kind: "Experiment",
      summary: "I logged four rounds of the attacker and reviewer adapting to each other.",
      description: "I tracked four rounds of adaptation between two models. The question was whether a reviewer’s earlier gains would survive once the model producing code could respond to its decisions. I kept the research plan, experiment logs and reading notes together here.",
      insight: "The final report compares detection at a 2% false positive budget and examines when to defer a decision. Deferring more cases can reduce risk, but it also leaves fewer tasks the system can complete on its own. I published the report with AI-P2P-Experiment.",
      stack: {
        Experiments: "Python and QLoRA for repeated rounds of model adaptation.",
        Analysis: "Round-by-round research logs track detection and the trade-off between deferring decisions and completing tasks.",
        Reporting: "LaTeX for the final report and comparisons at a 2% false positive budget.",
      },
      status: "experiment",
      link: null,
      featured: false,
    },

    // source: https://github.com/Ethancatepete/AI-Deepfake-Project (created 2026-04-25)
    // note.txt, requirements.txt, detector.py, adversarial_gen.py, wrapper_robust.py
    {
      id: "deepfake",
      name: "AI Deepfake Detection",
      year: "2026",
      kind: "Coursework",
      summary: "I built a video deepfake detector for COMP4634 and demonstrated a defense live.",
      description: "I split each clip into video frames and short audio segments with FFmpeg. One EfficientNet-B0 model analysed the frames, while another read mel spectrograms that represent how the sound changes over time. I combined their scores into one prediction.",
      insight: "I used an 85/15 training and validation split. For the live demonstration, I showed a fake clip that the combined detector misclassified after changes to both inputs, then demonstrated a defensive wrapper around the same models.",
      stack: {
        Video: "FFmpeg splits clips into frames and audio. OpenCV handles image processing in Python.",
        Audio: "torchaudio converts short audio segments into mel spectrograms.",
        Inference: "PyTorch runs two EfficientNet-B0 models, one per input, before combining their scores.",
      },
      status: "archived",
      link: "https://github.com/Ethancatepete/AI-Deepfake-Project",
      featured: false,
    },

    // source: local /home/ec/Desktop/Projects/learning_NextJS (git history from 2026-02-15)
    // README.md, ARCHITECTURE.md, Backend/*.py, Data_Collector/main_controller.py, vite-frontend/
    {
      id: "cve-scanner",
      name: "Automated CVE Scanner",
      year: "2026",
      kind: "Personal project",
      summary: "I built a dashboard that flags vulnerable dependencies in an uploaded package.json and shows patched versions.",
      description: "I built a Python collector to merge vulnerability records from NVD and other public sources into SQLite. It keeps affected version ranges alongside the severity score and whether CISA lists the issue as exploited in the wild.",
      insight: "The React dashboard shows which installed versions match an advisory and which release contains a fix. FastAPI scopes each query to the signed-in user. An hourly worker revisits saved dependencies so a new advisory doesn’t require a fresh upload.",
      stack: {
        Data: "Python normalises public advisory records into SQLite, including version ranges and severity.",
        Backend: "FastAPI and JWT for account-scoped requests. An hourly worker refreshes saved reports.",
        Dashboard: "React and Vite for the package upload interface and patched-version comparisons.",
      },
      status: "experiment",
      link: null,
      featured: false,
    },

    // source: https://github.com/Ethancatepete/3D-animations (created 2026-07-26, pushed 2026-08-10)
    // tree: aurora-field.html, cosmic-conduit-scroll.html, summit-scroll-sequence.html,
    // good_UI/*.html; local /home/ec/Desktop/Projects/learning_OpenDesign (same files + vendor/)
    {
      id: "3d-animations",
      name: "3D Animations & UI Studies",
      year: "2026",
      kind: "UI study",
      summary: "I made three single-file HTML scenes to experiment with shaders and scroll-driven animation.",
      description: "I built three standalone scenes to compare how motion feels when it follows a clock versus a reader’s scroll. Aurora Field draws a field with a WebGL shader. Cosmic Conduit connects the journey through a 3D passage to scroll position with GSAP ScrollTrigger.",
      insight: "For SUMMIT I separated the visual settings from the canvas sequence using design tokens. I also explored the same typography and spacing questions in static dashboards, pricing layouts and a component guide.",
      stack: {
        Rendering: "WebGL shaders for Aurora Field and Three.js for the 3D scenes.",
        Motion: "GSAP ScrollTrigger maps scroll position to movement through Cosmic Conduit.",
        Layout: "Standalone HTML, CSS and JavaScript with design tokens separating SUMMIT’s visual settings from its canvas sequence.",
      },
      status: "archived",
      link: "https://github.com/Ethancatepete/3D-animations",
      featured: false,
    },

    // source: https://github.com/Ethancatepete/COMP4634-Work (created 2026-03-17, pushed 2026-09-22)
    // tree: Project_1_Work (shellcode, format strings), Project_2_Work (attacks), Project_3_Work
    // (Go detector), Written_Assignment_1 (stack canaries), Test_Prep/C_Learning
    {
      id: "comp4634",
      name: "COMP4634 Coursework",
      year: "2026",
      kind: "Coursework",
      summary: "I wrote a network scan detector in Go and studied memory corruption and web attacks.",
      description: "The network portion of COMP4634 involved writing a detector in Go. The systems exercises shifted the focus to individual programs, where I used C and x86 assembly to relate source-level memory mistakes to runtime behaviour.",
      insight: "The coursework spans three layers: network traffic, process memory and web applications. I kept the exercises together to compare what evidence is available at each layer and where defensive checks belong.",
      stack: {
        Networking: "Go for a detector that recognises scanning activity in network traffic.",
        Systems: "C and x86 assembly for comparing source code with runtime memory behaviour.",
        Coursework: "Python for exercise scripts alongside the systems and web coursework.",
      },
      status: "archived",
      link: "https://github.com/Ethancatepete/COMP4634-Work",
      featured: false,
    },

    // source: local /home/ec/Desktop/Projects/RAG_Project (git history from 2026-06-13)
    // README.md, main.py, document_loaders.py, pyproject.toml
    {
      id: "rag",
      name: "RAG Project",
      year: "2026",
      kind: "Experiment",
      summary: "I’m learning how to build different retrieval-augmented generation pipelines and when to use each one.",
      description: "This is my learning notebook for retrieval-augmented generation. I started with document loaders from a freeCodeCamp course and used uv to pin LangChain, LangGraph and the model-provider SDKs so I could reproduce the same environment.",
      insight: "The comparison I want to make is whether changing how a document is split changes which passages a question retrieves. This repository covers ingestion and setup so far, not a completed retrieval benchmark.",
      stack: {
        Ingestion: "Python 3.13 and LangChain Community document loaders for the initial ingestion notebook.",
        Environment: "uv pins LangGraph and the LangChain integrations for OpenAI and Anthropic. The retrieval comparison is still planned.",
      },
      status: "experiment",
      link: null,
      featured: false,
    },

    // source: https://github.com/Ethancatepete/Project (created 2022-11-28, pushed 2023-02-14)
    // Predicting_nails.ipynb, app.ipynb, Project_Documents/
    {
      id: "nails",
      name: "Predicting Nails",
      year: "2022",
      kind: "Coursework",
      summary: "I trained a TensorFlow model to classify nail conditions from photos.",
      description: "In one of my first machine learning projects, I built a Colab notebook that reads labelled photographs from folders, normalises the images and separates training data from the test set. I trained a Keras convolutional network for 50 epochs.",
      insight: "TensorBoard let me follow the training curves over time. I then evaluated the model on photographs held out of training. The repository includes the proposal, poster and slides alongside the notebook.",
      stack: {
        Dataset: "Python in a Google Colab notebook for loading, normalising and splitting labelled photographs.",
        Training: "TensorFlow and Keras for a convolutional classifier trained over 50 epochs.",
        Evaluation: "TensorBoard for training curves, followed by evaluation on held-out images.",
      },
      status: "archived",
      link: "https://github.com/Ethancatepete/Project",
      featured: false,
    },

    // source: local /home/ec/Desktop/Projects/safe_vibecoding (git history from 2026-03-08)
    // README.md ("Project to scrap?"), REVAMP.md, read.md ("Abandon project?"),
    // safe_vibecoding/package.json, src/components/{Hero,Features,SignUpForm,Navbar}.tsx
    {
      id: "safe-vibecoding",
      name: "Safe Vibecoding",
      year: "2026",
      kind: "Experiment",
      summary: "I started a landing page about writing code safely with AI, then shelved it.",
      description: "I prototyped a landing page for a tool about writing code safely with AI. A mock terminal illustrated the intended experience, while the feature list and sign-up form described what a visitor could expect from the product.",
      insight: "I connected Supabase authentication helpers and NextAuth and recorded notes on project structure and type safety. I shelved it at the interface stage; the terminal was a visual demonstration, not a working code analyser.",
      stack: {
        Prototype: "Next.js and TypeScript for the landing page, with Tailwind CSS for the simulated terminal and sign-up form.",
        Accounts: "Supabase authentication helpers and NextAuth for the sign-in prototype. The code analysis feature was never built.",
      },
      status: "experiment",
      link: null,
      featured: false,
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
