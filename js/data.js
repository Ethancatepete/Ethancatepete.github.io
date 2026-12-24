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
        "I built Code Your Own Universe for a cellular automata talk at ESF CoCo 2023. Each cell state has its own script. Edit one in the browser and watch the pattern change.",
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
        "I wanted to see GitHub, Codeforces and LeetCode activity alongside my inbox. ToWin queues updates in Redis, stores the results in MongoDB and lets an agent work with my task list.",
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
      description: "I designed the FreelanceFlow schema with little AI help. It models users, clients, projects and invoices in PostgreSQL with Drizzle ORM. I store amounts as integer cents and use record ownership to control access. The Next.js 16, React 19 and Tailwind interface is still in progress.",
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
      description: "Across 800 APPS problems, a model rewrote Python solutions with hidden backdoors after each round of reviewer training. The reviewer used a LoRA adapter on gemma-4-12B. I compared four reviewers on the same 412 examples at fixed false alarm budgets. At 1%, the retrained reviewer caught 46 of 68 backdoors. The baseline caught 2. AUROC stayed flat.",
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
      description: "I kept the project guide and my review of automated red and blue teaming, AI control and game theory here. My final report covers detection at a 2% false positive budget, the safety and usefulness of deferring decisions, and open limitations. I published the write-up in AI-P2P-Experiment.",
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
      description: "I combined scores from two EfficientNet-B0 models. One read full video frames, the other mel spectrograms of short audio clips. A targeted FGSM test on both inputs fooled the detector into labelling a fake as real. I built a wrapper to resist that attack.",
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
      description: "My Python collector checks NVD entries against CISA KEV and GitHub proof-of-concept repositories. It reads CPE ranges and saves affected and patched versions in SQLite. FastAPI handles dependency matching and JWT authentication for the Vite and React dashboard. An hourly worker checks every user’s dependencies against new CVEs.",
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
      description: "I drew Aurora Field with a WebGL shader. In Cosmic Conduit, I linked a 3D passage to scrolling with GSAP ScrollTrigger. I gave SUMMIT’s canvas scroll sequence its own design tokens. In good_UI, I collected static studies of dashboards, a landing page, a pricing page and a component guide.",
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
      description: "My coursework includes C exploits and shellcode for buffer overflows and format string bugs, exercises on stack canary bypasses, and web attack payloads. I left one line in the README: “COMP4634 Course Finished.”",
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
      description: "Following a freeCodeCamp course, I set up document loaders and pinned versions of LangChain, LangGraph and the provider SDKs in Python. That’s as far as I’ve got.",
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
      description: "In Colab, I loaded a folder of labelled photos, normalised them and split the data. I trained a Keras convolutional network for 50 epochs, logged runs in TensorBoard and evaluated it on a held-out test set. The repo includes my proposal, poster and slides.",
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
      description: "I built the hero, feature list, mock terminal and sign-up form in Next.js 16 and Tailwind. I wired up Supabase auth helpers and NextAuth, and kept notes on project structure and type safety. The README asks, “Project to scrap?”",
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
