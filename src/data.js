// ─────────────────────────────────────────────
//  PORTFOLIO DATA  —  Edit everything here
// ─────────────────────────────────────────────

export const personal = {
  name: "Malaviya Jenil",
  initials: "MJ",
  title: "AI Engineer & Full Stack Developer",
  tagline: "AI/ML Engineer | MERN | Cloud | MLOps",
  bio: "AI Engineer and Full Stack Developer focused on building scalable, production-ready applications combining modern web technologies with Artificial Intelligence. I build AI-driven products that solve real business problems.",
  location: "India",
  email: "jenil@example.com",
  github: "https://github.com/jenil020",
  linkedin: "www.linkedin.com/in/jenil-malaviya-b01150352",
  twitter: "https://twitter.com/",
  resumeUrl: "#",
  available: true,
};

export const stats = [
  { number: "1+", label: "Years Experience" },
  { number: "15+", label: "Projects Built" },
  { number: "10+", label: "AI Models" },
];

export const skillCategories = [
  {
    icon: "🤖",
    name: "AI & Machine Learning",
    tags: [
      "Machine Learning", "Deep Learning","LLMs" ,"TensorFlow", "Keras",
      "Transfer Learning", "SFT Fine-Tuning", "LoRA / QLoRA", 
    ],
  },
  {
    icon: "🧠",
    name: "Generative AI & LLMs",
    tags: [
      "RAG Systems", "LangChain", "LlamaIndex", "LangGraph", "Pinecone",
      "Knowledge Retrieval", "Guradrails", "OpenAI API",
    ],
  },
  {
    icon: "⚡",
    name: "Full Stack (MERN)",
    tags: [
      "React.js", "Next.js", "Node.js", "Express.js",
      "MongoDB", "REST APIs", "Tailwind CSS",
    ],
  },
  {
    icon: "☁️",
    name: "Cloud & DevOps",
    tags: [
      "AWS EC2", "AWS ECR", "AWS S3", "Docker",
      "GitHub Actions", "Jenkins", "CI/CD Pipelines", "Linux Server",
    ],
  },
  {
    icon: "🔬",
    name: "MLOps & Model Optimization",
    tags: [
      "MLflow", "DVC", "Experiment Tracking",
      "Redis","kafka", "vLLM", "A/B Testing", "Model Versioning",
    ],
  },
  {
    icon: "🛠",
    name: "Tools & Languages",
    tags: [
      "Python", "JavaScript","SQL", "Git", "Postman",
      "Jupyter","Google colab", "VS Code",
    ],
  },
];

export const experiences = [
  {
    role: "AI Engineer (Freelance)",
    company: "Independent Projects",
    period: "2025 – Present",
    type: "Part-time",
    description:
      "Building production-ready AI-powered systems including RAG pipelines, LLM-based chatbots, and ML model deployment workflows. Integrating AI features into full-stack MERN applications for real-world clients.",
    tags: ["LangChain","LangGraph", "RAG", "LLM","MERN", "AWS", "Docker"],
  },
  
  {
    role: "ML Research & Development",
    company: "LDRP — University Research Lab",
    period: "2025 – present",
    type: "Research & Learning",
    description:
      "Deep dived into neural networks, transfer learning and pretrained models. Explored model latency , throughput , high precision techniques and built end-to-end ML pipelines tracked with MLflow and DVC.",
    tags: ["TensorFlow", "Keras", "MLflow", "DVC", "Python"],
  },
  {
    role: "Full Stack Developer",
    company: "Biotech wallah pvt ltd",
    period: "2024 – 2025",
    type: "Project-based",
    description:
      "Developed scalable SaaS platforms using MERN stack with secure authentication, payment integrations, and RESTful APIs. Deployed applications on AWS EC2 with Docker containers and CI/CD via GitHub Actions.",
    tags: ["MERN", "Tailwind CSS" , "AWS EC2", "Docker", "GitHub Actions", "MongoDB"],
  },
];

export const projects = [
  {
    icon: "🤖",
    name: "GSM++ : Graph Sequence Modeling",
    description:
      "Implemented GSM++ (Graph Sequence Modeling++) for BTC Volatility Prediction Over the past several weeks, I have designed and implemented my own end-to-end version of GSM++, a research-driven graph-sequence deep learning framework for financial market modeling. This work is based on the premise that financial markets behave as complex, dynamic graph systems rather than simple linear time series. By modeling markets as evolving networks, it becomes possible to capture nonlinear dependencies, hidden structural correlations, and multi-scale interactions between market components.",
    stack: ["TensorFlow", "FastAPI", "MLflow", "DVC", "Docker"],
    github: "https://github.com/Jenil020/GSM-model",
    featured: true,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
  },
  {
    icon: "🤖",
    name: "Finetune GPT-2 for finance specialization",
    description:
      "The project is built on GPT-2 (124M parameters), demonstrating how smaller transformer models can be effectively adapted for specialized domains using modern training and alignment techniques using Google Colab’s free T4 GPU, enabling fast and efficient experimentation with limited compute.To build a financial corpus, I curated and processed content from classic books including The Art of Money Getting and Extraordinary Popular Delusions and the Madness of Crowds.",
    stack: ["Pretraining","Supervised Fine-tuning","Direct Preference Optimization","FastAPI"],
    github: "https://github.com/Jenil020/FinetuneGPT",
    featured: true,
    image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?w=600&q=80",
  },
  {
    icon: "🤖",
    name: "AI Powered Financial Agent",
    description:
      "I recently built an AI-powered Financial Portfolio Analyst that demonstrates how modern LLM systems can move beyond simple chat interfaces and operate as structured, multi-agent analytical systems.The system analyzes stock portfolios and generates investment insights by combining real-time market data, financial analysis models, and agent-based orchestration.",
    stack: ["Langchain","Llamaindex","Langgraph","qdrant","redis","FastAPI"],
    github: "https://github.com/Jenil020/Finance_agent",
    featured: true,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80",
  },
];

export const education = [
  {
    badge: "Bachelor's Degree",
    degree: "B.Sc in Computer Science",
    college: "Shree M M Patel institute of science and research , ksv university",
    period: "2022 – 2025",
    grade: "90%",
    desc: "Focused on software engineering, algorithms, data structures, and applied mathematics. Active in Linux os and full-stack project development.",
  },
   {
    badge: "Master's Degree",
    degree: "M.Sc IT",
    college: "Shree M M Patel institute of science and research , ksv university",
    period: "2025 – 2027",
    grade: "92%",
    desc: "Focused on advanced algorithms, data structures, and applied machine learning. Active in ai development and model development.",
  },
  {
    badge: "Specialization",
    degree: "Deep Learning & MLOps",
    school: "Self-directed — Coursera(Andrew Ng.)",
    period: "2025 – 2025",
    grade: "A",
    desc: "Comprehensive study of TensorFlow, Keras, transfer learning, LLM fine-tuning (LoRA/QLoRA), MLflow experiment tracking, and DVC data versioning.",
  },
];
