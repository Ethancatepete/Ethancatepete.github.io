// Who is Ec — site content.
// Every claim below is sourced from the public GitHub API (api.github.com/users/Ethancatepete,
// fetched 2026-12-24), the public repositories' READMEs and source, or the local sibling
// projects under /home/ec/Desktop/Projects (read-only inspection, same date).
// No personal details beyond the public GitHub profile are included.

export const site = {
  identity: {
    name: "Ec",
    handle: "Ethancatepete",
    tagline: "I build small systems that simulate, learn, and defend.",
    statement:
      "I write software to find out how things work: a cellular automaton you can script, a detector that learns to see fakes and then learns to be fooled by them, a dashboard that keeps an eye on my own work. Most of it starts as a question and ends as a repository.",
    bio: [
      "I build things end to end, from the data layer to the interface. The work tends toward systems that can be observed and taken apart: cellular automata, agent dashboards, security tooling.",
      "My first repository dates to 2022; the first one I built myself was a TensorFlow notebook predicting nail classes. Since then the stack has widened to Rust, C, Python and TypeScript, but the method has stayed the same: read the spec, build the smallest thing that proves the idea.",
      "I am most interested in the places where AI systems meet security: adversarial examples, backdoored code, monitors that score what an attacker writes. CYOU, my scriptable cellular automata sandbox, is the project I still return to.",
    ],
    since: 2022,
    links: { github: "https://github.com/Ethancatepete" },
  },

  // Verified from https://api.github.com/users/Ethancatepete on 2026-12-24:
  // public_repos: 8, followers: 4. Language count is the distinct set of `language`
  // values returned by /users/Ethancatepete/repos (Python, HTML, C, Rust, Jupyter Notebook = 5).
  stats: [
    { value: "8", label: "Public repositories" },
    { value: "5", label: "Languages across repositories" },
    { value: "4", label: "GitHub followers" },
    { value: "2022", label: "First repository" },
  ],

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
        "Code Your Own Universe is a web simulator where each cell state carries its own Rhai script, edited in an embedded Monaco editor, so the rules governing cells are written by the user. It was built as an interactive playground for a hackathon lecture on cellular automata at ESF CoCo 2023. Compiles to WebAssembly with Trunk and ships an introductory PDF.",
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
        "A personal agent dashboard that pulls coding activity and email into one place and lets an LLM agent act on it.",
      description:
        "Next.js 15 application with connectors for GitHub, Codeforces, LeetCode and Gmail, stored in MongoDB and queued through Redis and BullMQ with an outbox pattern. An agent loop calls tenant-scoped tools over the user's tasks, attention items and notifications, and email is indexed into ChromaDB for retrieval. Built with TypeScript, NextAuth, Tailwind and Vitest/Playwright tests.",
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
      summary:
        "A freelance invoicing and client-management schema and app, rebuilt by hand as a system-design exercise.",
      description:
        "The data model, documented as FreelanceFlow, covers users, clients, projects and invoices with Drizzle ORM on PostgreSQL, money stored as integer cents and per-user ownership as the security boundary. The Next.js 16, React 19 and Tailwind front end is a work in progress, with the author deliberately writing the design and schema without heavy AI assistance.",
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
      summary:
        "An end-to-end test of whether retraining a monitor keeps it working once the attacker has seen it.",
      description:
        "On 800 APPS problems, an attacker model writes Python solutions with concealed backdoors while a monitor model — a LoRA adapter on gemma-4-12B — scores each submission; the attacker rewrites after every retrain. Four monitors are compared on the same 412 rows at fixed false-alarm budgets. Retraining helped in the low-false-alarm tail (46 of 68 backdoors at a 1% budget versus 2 for the base monitor) with no change in AUROC.",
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
      summary:
        "The research workspace behind the co-evolving attacker/monitor study: guides, literature notes, runs and the final report.",
      description:
        "TARA holds the project guide, a structured review of automated red-teaming, blue-teaming, AI control and game-theoretic methods, and the experiment log across four rounds of attacker and monitor adaptation. The final report records detection results at a 2% false-positive budget, deferral safety and usefulness numbers, and a list of open limitations. The public write-up lives in AI-P2P-Experiment.",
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
      summary:
        "A video deepfake detector built for COMP4634, plus an adversarial attack that bypasses it and a wrapper meant to resist that attack.",
      description:
        "The detector combines an EfficientNet-B0 visual model on full frames with a second EfficientNet-B0 on mel-spectrogram audio windows, fused into one score. A targeted FGSM generator perturbs both frames and audio to flip a fake to real, and a robust wrapper is the defense demonstrated live. Built with PyTorch, torchaudio and OpenCV.",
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
      summary:
        "A vulnerability intelligence tool that matches CVEs against a user's dependency list and reports the patched version.",
      description:
        "A Python collector pulls CVEs from NVD, cross-references CISA KEV and GitHub proof-of-concept repositories, and parses CPE ranges to record affected and patched versions in SQLite. A FastAPI backend with JWT auth parses an uploaded package.json, matches it against the CVE ranges and serves a Vite/React dashboard, with an hourly worker cross-checking new threats against every user's assets.",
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
      summary:
        "Single-file, scroll-driven 3D and interface experiments built with WebGL, Three.js, GSAP and plain HTML.",
      description:
        "Three self-contained scenes: Aurora Field, a WebGL shader aurora; Cosmic Conduit, a scroll-linked 3D passage driven by GSAP ScrollTrigger; and SUMMIT, a canvas scroll sequence with its own design tokens. The good_UI folder adds static studies of dashboards, a landing page, a pricing page and a component guide.",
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
      summary:
        "A computer security course's projects: memory-corruption exploits, stack canaries, web attacks and a Go network detector.",
      description:
        "The repository collects C exploit code and shellcode for buffer overflow and format string targets, stack-canary bypass work, a set of web attack payloads, and a Go program that detects scanning. The README reads simply: COMP4634 Course Finished.",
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
      summary:
        "A practical learning repository for retrieval-augmented generation with LangChain and LangGraph.",
      description:
        "Following a freeCodeCamp course, the project sets up document loaders and a Python environment pinned to LangChain, LangGraph and provider SDKs, with the stated goal of implementing different RAG structures and explaining why each one is needed. Currently at the setup and loader stage.",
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
      summary:
        "A TensorFlow image-classification notebook that predicts nail classes from photographs.",
      description:
        "The Colab notebook loads a labelled image directory, normalises and splits it, then trains a Keras convolutional model for 50 epochs with TensorBoard logging and evaluates it on a held-out test set. Project documents include a proposal, poster and deck.",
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
      summary:
        "An abandoned Next.js landing-page prototype about writing code safely with AI, with Supabase and NextAuth wired up.",
      description:
        "A Next.js 16 and Tailwind prototype with a hero, feature list, terminal mock and sign-up form, plus Supabase auth helpers and notes on structuring a Next.js project and keeping types honest. The repository's own README asks whether to scrap it; it was left unfinished.",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      status: "experiment",
      link: null,
      featured: false,
    },
  ],

  stack: [
    {
      group: "Languages",
      items: ["Rust", "C", "Go", "Python", "TypeScript", "JavaScript", "SQL"],
    },
    {
      group: "Systems & back end",
      items: ["Next.js", "Node.js", "FastAPI", "MongoDB", "PostgreSQL", "Redis", "BullMQ", "Drizzle ORM", "Docker"],
    },
    {
      group: "AI & data",
      items: ["PyTorch", "TensorFlow", "LangChain", "LangGraph", "ChromaDB", "QLoRA", "RAG"],
    },
    {
      group: "Interfaces",
      items: ["React", "Tailwind CSS", "HTML / CSS", "Three.js", "GSAP", "Yew", "WebAssembly"],
    },
    {
      group: "Tools",
      items: ["Git", "Vitest", "Playwright", "Trunk", "SQLite"],
    },
  ],

  trace: [
    {
      year: "2022",
      title: "First repositories",
      text: "GEF2021_aiot_exercises arrives in July, followed by Project, a TensorFlow notebook predicting nail classes, in November.",
    },
    {
      year: "2023",
      title: "CYOU",
      text: "A scriptable cellular automata sandbox in Rust, Yew and Rhai, built as a playground for a hackathon lecture at ESF CoCo 2023; last pushed in 2024.",
    },
    {
      year: "2026",
      title: "Coursework and security tooling",
      text: "COMP4634 exploit and detector work lands in March, alongside an automated CVE scanner that matches NVD, KEV and GitHub proof-of-concepts to a dependency list.",
    },
    {
      year: "2026",
      title: "Deepfake detection",
      text: "A COMP4634 demo pairs an audio-visual EfficientNet detector with an FGSM attack that bypasses it and a robust wrapper that catches the bypass.",
    },
    {
      year: "2026",
      title: "Interfaces",
      text: "Scroll-driven 3D scenes and UI studies in Three.js and GSAP, and the start of ToWin, a Next.js agent dashboard over MongoDB, Redis and BullMQ.",
    },
    {
      year: "2026",
      title: "RAG and abandoned prototypes",
      text: "A LangChain and LangGraph RAG learning repository, plus Safe Vibecoding, a landing-page prototype left unfinished.",
    },
    {
      year: "2026",
      title: "Co-evolving attacker and monitor",
      text: "AI-P2P-Experiment tests whether a retrained monitor still catches concealed backdoors once the attacker has seen it; the research workspace is TARA.",
    },
  ],

  contact: {
    heading: "Find the work",
    note: "Everything public lives on GitHub. Start with CYOU if you want the sandbox, or AI-P2P-Experiment if you want the research.",
    links: [
      { label: "GitHub", href: "https://github.com/Ethancatepete" },
      { label: "Source", href: "https://github.com/Ethancatepete/Ethancatepete.github.io" },
    ],
  },
};
