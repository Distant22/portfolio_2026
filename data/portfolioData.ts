// src/data/portfolioData.ts

export const timelineData = [
  { 
    title: "B.S", 
    subtitle: "@ NCCU Econ / DCT", 
    detail: "Double majored in Economics and Digital Content & Technology. Cultivated a unique blend of quantitative analysis and creative digital implementation." 
  },
  { 
    title: "ACCUHit", 
    subtitle: "Backend Developer Intern", 
    detail: "Architected scalable backend services using Node.js and Redis. Developed an LLM-integrated platform supporting real-time model switching across GPT, Gemini, and Anthropic." 
  },
  { 
    title: "Cerana Studio", 
    subtitle: "Fullstack Developer Intern", 
    detail: "Developed AI-driven chat UIs and internal tools. Optimized LangChain integrations and resolved complex TypeScript type conflicts within the NPM ecosystem." 
  },
  { 
    title: "Teaching Assistant", 
    subtitle: "114-1 Web Programming @ NTU", 
    detail: "Facilitated learning for 150+ students. Conducted comprehensive code reviews and technical troubleshooting for modern fullstack web architectures." 
  },
  { 
    title: "M.S", 
    subtitle: "@ NTU CSIE", 
    detail: "Intelligent Robot Lab AI / VR Group. Research focus on LLMs, Computer Vision." 
  }
];

export const projects = [
  { 
    title: "Industrial Recognition System", 
    desc: "Implemented a robust recognition loop based on SWAT (CVPR 2025) with a failure-recovery mechanism for high-precision industrial parts.", 
    tech: "PyTorch / Computer Vision / Python",
    image: "/swat.png" 
  },
  { 
    title: "AI Agent Framework", 
    desc: "Designed an automated CRUD agent utilizing LangChain and Google Sheets API, featuring custom workflow orchestration and robust prompt engineering.", 
    tech: "Next.js / LangChain / TypeScript",
    image: "/pathors.png"
  },
  { 
    title: "RAG-based Educational Bot", 
    desc: "A NSTC-funded project. Developed a context-aware tutor bot using Redis Vector DB and RAG architecture for semantic knowledge retrieval.", 
    tech: "Python / Redis / LangChain / RAG",
    image: "/taibot.png"
  }
];