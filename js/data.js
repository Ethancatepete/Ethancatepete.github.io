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
      stack: ["Rust", "Yew", "WebAssembly", "Rhai", "Monaco", "Trunk"],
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
      stack: ["Next.js", "TypeScript", "MongoDB", "Redis", "BullMQ", "ChromaDB", "NextAuth"],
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
      stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Tailwind CSS"],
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
      stack: ["Python", "QLoRA", "PyTorch", "AUROC analysis", "LaTeX"],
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
      stack: ["Python", "QLoRA", "Research notes", "LaTeX"],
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
      stack: ["Python", "PyTorch", "torchaudio", "OpenCV", "EfficientNet"],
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
      stack: ["Python", "FastAPI", "SQLite", "Vite", "React", "JWT"],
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
      stack: ["HTML", "CSS", "JavaScript", "WebGL", "Three.js", "GSAP"],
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
      stack: ["C", "x86 assembly", "Go", "Python"],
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
      stack: ["Python", "LangChain", "LangGraph", "uv"],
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
      stack: ["Python", "TensorFlow", "Keras", "Jupyter"],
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
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      status: "experiment",
      link: null,
      featured: false,
    },
  ],

  stack: [
    {
      group: "Security",
      experience: "I teach CTF techniques and write course material for competitive cybersecurity. I use Burp Suite for web challenges and Ghidra and GDB to follow what a binary does at runtime.",
      items: ["Web and API security", "Reverse engineering", "Fuzzing", "Network monitoring", "OWASP Top 10"],
    },
    {
      group: "AI safety",
      experience: "I evaluate how well AI reviewers catch backdoors in generated code at a fixed false alarm rate. I’ve also tested how a deepfake detector responds when its audio and video inputs change.",
      items: ["Model evaluation", "Agent security", "PyTorch", "LoRA / QLoRA", "Supervised fine-tuning"],
    },
    {
      group: "Retrieval & ML",
      experience: "I’ve trained embedding models and built search pipelines that split documents, retrieve passages and rerank them. I measure both retrieval accuracy and whether the answers are supported by the sources.",
      items: ["RAG", "Vector search", "ChromaDB", "Ollama", "OpenRouter"],
    },
    {
      group: "Systems & infra",
      experience: "I’ve run containerised CTF challenges for more than 1,000 students and maintained the Linux servers and APIs behind them.",
      items: ["Linux", "Docker", "AWS EC2", "Cloudflare WAF", "SQLite", "PostgreSQL"],
    },
    {
      group: "Applications",
      experience: "I built background workers for email and GitHub sync in ToWin, and a cross-platform inventory app for an NGO. I test the APIs and the flows people use in the browser.",
      items: ["Next.js", "React", "Flutter", "FastAPI", "Redis", "BullMQ", "MongoDB", "Vitest", "Playwright"],
    },
    {
      group: "Languages",
      items: ["Python", "TypeScript", "C", "C++", "Rust", "Go", "Dart", "JavaScript", "SQL", "x86 assembly"],
    },
  ],

  trace: [
    {
      year: "2022",
      title: "First repositories",
      text: "I trained a TensorFlow model to classify photographs of nails.",
    },
    {
      year: "2023",
      title: "CYOU",
      text: "I built a programmable grid for a cellular automata talk at ESF CoCo.",
    },
    {
      year: "2026",
      title: "Coursework and security tooling",
      text: "Alongside COMP4634, I worked on matching software dependencies to public vulnerability reports.",
    },
    {
      year: "2026",
      title: "Deepfake detection",
      text: "I compared a standard detector with a more robust version on altered video clips.",
    },
    {
      year: "2026",
      title: "Interfaces",
      text: "I tried linking 3D scenes to scrolling and started a dashboard for my coding activity.",
    },
    {
      year: "2026",
      title: "Retrieval experiments",
      text: "I used LangChain and LangGraph to explore how documents get selected for an answer.",
    },
    {
      year: "2026",
      title: "AI-P2P-Experiment",
      text: "I studied what happens when the model writing code and the one reviewing it both get to adapt.",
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
