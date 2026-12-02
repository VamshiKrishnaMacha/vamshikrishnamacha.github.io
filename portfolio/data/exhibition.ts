export const links = {
  github: "https://github.com/VamshiKrishnaMacha",
  linkedin: "https://www.linkedin.com/in/vamshi-krishna-macha-56b9181b4/",
  devfest: "https://devfest.gdghyd.in/vamshi-krishna-macha",
  email: "mailto:vamshikrishnamacha1358@gmail.com",
};

export const siteUrl = "https://vamshikrishnamacha.github.io";

export type Project = {
  slug: string;
  title: string;
  field: string;
  accent: string;
  summary: string;
  problem: string;
  solution: string;
  repository?: string;
  affiliation?: string;
  period?: string;
  stack: string[];
  stages: [string, string][];
};

export const projects: Project[] = [
  {
    slug: "wagon-vision", title: "Wagon", field: "Railway infrastructure inspection", accent: "#ffb96d",
    summary: "Bringing computer vision to industrial railway inspection.",
    problem: "Inspectors need consistent, reviewable observations from images of freight wagons.",
    solution: "At AiSPRY, I helped engineer a computer vision platform for North Western Railway. I contributed to distributed YOLO inference, backend integration, and asynchronous orchestration for wagon damage detection.",
    affiliation: "AiSPRY · North Western Railway",
    period: "Started July 2026",
    stack: ["YOLO", "React", "Flask", "Docker", "Redis", "MongoDB"],
    stages: [["Capture", "Collect camera frames as the wagon moves through the inspection zone."], ["Detect", "Run object detection and attach candidate regions to the source frame."], ["Review", "Present candidate findings with the source imagery for human inspection."]],
  },
  {
    slug: "roadvision", title: "RoadVision AI", field: "Transportation infrastructure", accent: "#68e0b4",
    summary: "A vehicle-mounted view of road markings and pavement distress.",
    problem: "Road-marking and surface-condition inventories require repeatable observations across different environments.",
    solution: "This work compared YOLOv8 and YOLOv11 for detecting road markings, cracks, and potholes. The exhibit illustrates how marking and damage detections can be inspected separately or together.",
    repository: "https://github.com/VamshiKrishnaMacha/Intelligent-Road-Infrastructure-Assessment-Using-YOLO",
    affiliation: "AiSPRY · Oman project",
    period: "April–June 2026",
    stack: ["YOLOv8", "YOLOv11", "PyTorch", "Streamlit", "Docker"],
    stages: [["Camera", "Inspect the base vehicle-mounted view."], ["Markings", "Highlight road markings, including crossing and lane features."], ["Damage", "Highlight examples of cracks and potholes."], ["Combined", "Review both detection layers in the same frame."]],
  },
  {
    slug: "handshake-eval", title: "Agentic Intelligence", field: "Handshake benchmark engineering", accent: "#b9a1ff",
    summary: "How multi-agent outputs become measurable evidence.",
    problem: "Autonomous reasoning needs evaluation tasks with success criteria that can be independently checked.",
    solution: "At Handshake, I designed and hardened tasks for autonomous reasoning, debugged repositories, and built automated verifiers. I also used structured rubrics to evaluate correctness, relevance, completeness, and communication.",
    affiliation: "Handshake",
    period: "July–October 2026",
    stack: ["Python", "Docker", "pytest", "CI/CD", "Pass@K"],
    stages: [["Orchestrate", "Decompose a task into dependencies and route work to agents."], ["Execute", "Collect candidate outputs with their execution context."], ["Verify", "Use deterministic checks and compare reference outputs."], ["Score", "Aggregate candidate outcomes under a defined Pass@K protocol."]],
  },
  {
    slug: "regressionnet", title: "RegressionNet", field: "Software quality engineering", accent: "#5ee4a3",
    summary: "An agentic workflow for finding regressions that ordinary test suites miss.",
    problem: "A suite can pass while leaving important changes in behavior undetected.",
    solution: "RegressionNet combines AI-generated tests, sandboxed execution and repair, mutation testing, and skeptic review. It records experiment configurations and agent trajectories so results can be reproduced and investigated.",
    affiliation: "micro1 Frontier Engineering Challenge 2026",
    period: "August 2026",
    stack: ["Python", "pytest", "Docker", "Mutation testing", "CI/CD"],
    stages: [["Generate", "Produce candidate checks for changes in behavior."], ["Sandbox", "Run checks in an isolated environment and retain artifacts."], ["Mutate", "Use controlled behavior changes to probe test sensitivity."], ["Review", "Assess false positives, reproduce findings and iterate."]],
  },
  {
    slug: "rag-chatbot", title: "Enterprise Intelligence", field: "Retrieval-augmented generation", accent: "#61caff",
    summary: "From enterprise documents to answers grounded in retrieved context.",
    problem: "A useful document assistant needs to retrieve relevant source passages and make the quality of that process measurable.",
    solution: "I built a document question-answering workflow with LLMOps tracing. The exhibit follows ingestion, retrieval, context assembly, and answer generation, including where to measure retrieval quality and response behavior.",
    repository: "https://github.com/VamshiKrishnaMacha/rag-llmops-pdf-chatbot",
    affiliation: "AiSPRY",
    period: "June 2026",
    stack: ["LangChain", "ChromaDB", "Hugging Face BGE", "Groq", "LangSmith", "Gradio"],
    stages: [["Ingest", "Split source documents into retrievable passages with metadata."], ["Index", "Embed passages and keep vectors associated with their source."], ["Retrieve", "Find relevant candidates and assemble a context window."], ["Generate", "Produce an answer grounded in the assembled context."], ["Evaluate", "Track retrieval and response quality for later review."]],
  },
];

export const roadVisionResults = [
  { dataset: "CeyMo", task: "Road markings", result: 0.88 },
  { dataset: "RDD2022", task: "Pavement damage", result: 0.78 },
];

export const experience = [
  {
    org: "Handshake",
    roles: [[
      "Artificial Intelligence Engineer / Evaluation Specialist",
      "July–October 2026",
      "Part-time · Remote",
      "Engineered and hardened agentic evaluation benchmarks through adversarial task design, repository-level debugging, automated verification, and Pass@K evaluation. Developed structured scoring rubrics for correctness, relevance, completeness, and communication.",
    ]],
  },
  {
    org: "AiSPRY",
    roles: [
      [
        "AI Research & Engineering Intern",
        "June–October 2026",
        "Internship · Hyderabad",
        "Contributed to a North Western Railway computer vision platform through YOLO inference workflows, React and Flask integration, and asynchronous task orchestration. Used Docker, Redis, MongoDB, and cloud storage to support the system.",
      ],
      [
        "AI Engineering Intern",
        "April–June 2026",
        "Internship · Hyderabad",
        "Designed and optimized AI workflows for retrieval, language processing, and agent orchestration. Worked across LangChain, LlamaIndex, Hugging Face, MLflow, FastAPI, Docker, Kubernetes, and CI/CD.",
      ],
    ],
  },
  {
    org: "Internshala",
    roles: [["Campus Ambassador & Student Partner", "May 2023–May 2024", "Part-time · Remote", "Coordinated campus outreach and mentored students on internship, training, and career development opportunities."]],
  },
  {
    org: "Cognifyz Technologies",
    roles: [["Research Intern", "December 2023–January 2024", "Internship · Remote", "Used Python and SQL to clean data, build predictive models for customer insights, and develop interactive dashboards."]],
  },
  {
    org: "Internshala Trainings",
    roles: [["Business Analyst", "March–April 2023", "Apprenticeship · Remote", "Earned a Business Analytics certification and completed a capstone applying data preparation and visualization to a business problem."]],
  },
  {
    org: "Verzeo",
    roles: [["Financial Analyst", "November–December 2022", "Internship · Vadodara", "Developed analytical frameworks for accounting, payroll, and budget management."]],
  },
  {
    org: "i-Hub Gujarat",
    roles: [["Entrepreneur", "December 2020–April 2021", "Internship · Vadodara", "Developed a low-cost drip irrigation concept for small farmers and secured an innovation challenge grant."]],
  },
  {
    org: "National Enterprise Network",
    roles: [["Inventor", "November 2020–April 2021", "Internship · Hybrid", "Led a team developing an early-stage food manufacturing venture and applied market segmentation to its launch planning."]],
  },
  {
    org: "Ureka Education Group",
    roles: [["Global Trainee – Finance", "June–July 2020", "Internship · France (hybrid)", "Developed financial frameworks and worked with an international mentor on analytical and strategic projects."]],
  },
];

export const education = [
  ["State University of New York College at Potsdam", "Diploma in Data Science and Artificial Intelligence", "October 2026–April 2027", "In progress", "Profile-listed grade of 3.0/3.0."],
  ["WorldQuant University", "MSc in Financial Engineering · Fellowship", "October 2025–November 2027", "In progress", "Selected for the fellowship-based financial engineering program."],
  ["University of Maryland · Robert H. Smith School of Business", "Executive Education Certification", "January–May 2026", "", "Completed a non-credit executive education course."],
  ["Parul University", "MBA · Big Data and Business Analytics", "July 2022–May 2024", "", "Applied analytics in projects, case competitions, strategy exercises, and team presentations."],
  ["Parul University", "BBA · Business Administration and Management, International Business elective", "July 2019–April 2022", "", "Coursework in business management, finance, marketing, and analytics."],
];

export const skills = [
  ["AI & Machine Learning", "Python · PyTorch · TensorFlow · Deep learning"],
  ["Responsible AI & LLM Evaluation", "Pass@K · Numerical validation · Deterministic verification"],
  ["Agentic AI Systems", "Task decomposition · Orchestration · Structured outputs"],
  ["Computer Vision", "YOLO · Object detection · Pavement distress analytics"],
  ["Generative AI", "Large language models · Hugging Face · NLP"],
  ["RAG & Knowledge Systems", "LangChain · LlamaIndex · Vector databases"],
  ["Data Engineering", "Data pipelines · Python · SQL"],
  ["Financial Engineering", "Quantitative modeling · Financial analytics"],
  ["Distributed Systems", "Redis · Asynchronous task orchestration · MongoDB"],
  ["MLOps & LLMOps", "MLflow · Model evaluation · Observability"],
  ["Cloud Engineering", "OCI · Cloud-native services · Kubernetes"],
  ["Backend Development", "FastAPI · Flask · API integration"],
  ["DevOps & CI/CD", "Docker · Git · GitHub · pytest"],
  ["Business Analytics", "Data science · Business analysis · Applied research"],
];

export const credentials = [
  ["Finance", "Foundations of Financial Engineering", "WorldQuant University", "Nov 2026"],
  ["AI", "AI Skills Passport", "Microsoft", "Nov 2026"],
  ["Project Management", "Fundamentals of Agile Project Management", "Project Management Institute", "Oct 2026"],
  ["Project Management", "Fundamentals of Predictive Project Management", "Project Management Institute", "Oct 2026"],
  ["Cloud", "OCI Architect Associate", "Oracle", "Aug 2026"],
  ["AI", "OCI Generative AI Professional", "Oracle University", "Aug 2026"],
  ["AI", "Oracle AI Vector Search Certified Professional", "Oracle University", "2026"],
  ["AI", "Gemini Certified University Student", "Google", "Oct 2025"],
  ["AI", "Microsoft Azure AI Essentials", "Microsoft", "Aug 2026"],
  ["AI", "MCP Advanced Topics", "Anthropic Claude Academy", "Aug 2026"],
  ["AI", "AI Capabilities & Limitations", "Anthropic Claude Academy", "Aug 2026"],
  ["AI", "AI Fluency: Framework & Foundations", "Anthropic Claude Academy", "Aug 2026"],
  ["Privacy", "California Consumer Privacy Act (CCPA) Essential Training", "LinkedIn", "Aug 2026"],
  ["Data Engineering", "Build with AI: Data Pipelines and Stream Processing with Deno", "LinkedIn", "Aug 2026"],
  ["AI", "AI Agents Fundamentals", "Hugging Face", "Aug 2026"],
  ["AI", "Convolutional Neural Networks", "DeepLearning.AI", "May 2026"],
  ["Security", "ISC2 Security CISSP (credential status unverified)", "ISC2", "Aug 2026"],
];

export const research = [
  {
    type: "Profile-listed research preprint",
    title: "Architecting a Paradigm of Computational Intelligence for Autonomous Transportation Infrastructure Assessment Through Next Generation Deep Learning Driven Road Marking and Pavement Distress Analytics.",
    venue: "OSF",
    date: "July 13, 2026",
    overview: "A comparison of YOLOv8 and YOLOv11 for assessing road markings and pavement distress with computer vision.",
    project: "/projects/roadvision/",
  },
  {
    type: "Research publication",
    title: "Deciphering the Interplay Between Social Media Engagement, Consumer Psychology, and Purchasing Decisions.",
    venue: "IRJMETS · Volume 06, Issue 04",
    date: "April 4, 2024",
    overview: "Examines how social media engagement, consumer psychology, and purchasing decisions interact. Co-authored with Govardhan Reddy under the guidance of Asst. Prof. Dr. Yashesh Zaveri.",
  },
];

export const awards: { title: string; issuer: string; date?: string; amount?: string; detail: string }[] = [
  {
    title: "i-Hub Mind to Market Innovation Challenge Grant",
    issuer: "i-Hub Gujarat",
    amount: "₹2,56,000",
    detail: "Awarded for developing a low-cost drip irrigation system aimed at improving productivity and profitability for small farmers.",
  },
  {
    title: "National Science Olympiad Gold Medal",
    issuer: "Science Olympiad Foundation",
    date: "April 2012",
    detail: "Class First in the 2012 National Science Olympiad, as listed in the supplied profile.",
  },
  {
    title: "Global Trainee – Finance (Honoree)",
    issuer: "Ureka Education Group",
    date: "July 2020",
    detail: "Selected for an international finance training program involving mentorship and strategic projects.",
  },
];

export const languages = [
  { name: "English", proficiency: "Professional working proficiency" },
  { name: "French", proficiency: "Limited working proficiency" },
  { name: "Gujarati", proficiency: "Elementary proficiency" },
  { name: "Hindi", proficiency: "Professional working proficiency" },
  { name: "Kannada", proficiency: "Elementary proficiency" },
  { name: "Tamil", proficiency: "Limited working proficiency" },
  { name: "Telugu", proficiency: "Native or bilingual proficiency" },
  { name: "Urdu", proficiency: "Elementary proficiency" },
];

export const profileScores = [
  { title: "Duolingo (English)", score: 129, date: "October 2026", detail: "Score as listed in the supplied profile." },
  { title: "GRE", score: 307, date: "February 2022", detail: "Verbal Reasoning 147 · Quantitative Reasoning 160" },
];

export const recommendation = {
  author: "Yukthesh Motepalli",
  context: "Road AI teammate at AiSPRY",
  dateTime: "2026-07-06",
  date: "July 6, 2026",
  quote: "I had the pleasure of working with Vamshi Krishna Macha on the Road AI project at AiSPRY. Vamshi consistently demonstrated strong analytical thinking, problem-solving abilities, and a solid understanding of AI and Computer Vision concepts. He was proactive, quick to learn, and collaborated effectively with the team throughout the project. His dedication to delivering quality work and continuously improving his technical skills made him a valuable team member. I am confident he will be an asset to any organization and highly recommend him for roles in AI, Data Science, and Machine Learning.",
};

export const events = [{
  title: "Google DevFest Hyderabad 2026",
  date: "October 24, 2026",
  role: "Attendee",
  image: "/images/Vasundhara%20Shukla.jpg",
  thumbnail: "/images/optimized/devfest.webp",
  alt: "Vamshi Krishna Macha with Vasundhara Shukla at DevFest Hyderabad",
  caption: "With Vasundhara Shukla, Developer Advocate at Neo4j",
  overview: "I attended DevFest Hyderabad to connect with the developer community and explore artificial intelligence, graph technology, and developer experience.",
}];

export const additionalWork = [
  { title: "PySpark Analytics Pipeline", discipline: "Data engineering", slug: "genai-pyspark-pipeline", stages: ["Generate synthetic inputs with Faker", "Process inputs with PySpark analytics functions", "Write results to the processed-data directory"] },
  { title: "Movie Recommender System", discipline: "Machine learning", slug: "Movie_Recommender_System", stages: ["Vectorize movie attributes from the TMDB 5,000-row dataset", "Rank candidates by cosine similarity", "Display the ranked items in Streamlit"] },
  { title: "Face Image Classification with CNNs", discipline: "Deep learning research", slug: "Face-Image-Classification-with-CNNs", stages: ["Prepare a labeled image dataset", "Train a TensorFlow and Keras CNN", "Evaluate with a held-out test set"] },
  { title: "Handwritten Digit Classification", discipline: "Machine learning", slug: "Hand_Written_Digit_Prediction_Classification_Analysis", stages: [] },
  { title: "Hospital Patient Flow Analytics", discipline: "Business analytics", slug: "hospital-patient-flow-analytics", stages: [] },
  { title: "Cognifyz Restaurant Analysis", discipline: "Data analytics", slug: "DSIntern_RestaurantAnalysis_CognifyzTech", stages: [] },
  { title: "Iris Flower Classification", discipline: "Machine learning", slug: "iris-flower-classification", stages: [] },
];

export const engineeringNotes: Record<string, [string, string][]> = {
  "wagon-vision": [
    [
      "Frame provenance",
      "Keep candidate defects associated with the source frame so they can be reviewed in context."
    ],
    [
      "Asynchronous processing",
      "Use background inference workflows to separate image processing from the review interface."
    ],
    [
      "Human review",
      "Present a candidate finding and its associated frame for inspection."
    ]
  ],
  "roadvision": [
    [
      "Project data",
      "The profile lists data from the US, Canada, the UK, Dubai, Japan, and China. The public benchmark results below are reported separately for CeyMo and RDD2022."
    ],
    [
      "Task separation",
      "Evaluate road markings on CeyMo and pavement damage on RDD2022 so the two tasks have distinct baselines."
    ],
    [
      "Model comparison",
      "Compare YOLOv8 and YOLOv11 using dataset-specific detection metrics."
    ],
    [
      "Reusable interface",
      "The public project packages inference in a Streamlit interface and includes Docker configuration."
    ]
  ],
  "handshake-eval": [
    [
      "Reference outputs",
      "Use numerical and structured validation where a reference output is available."
    ],
    [
      "Reproducibility",
      "Keep execution context and verification rules attached to each evaluation result."
    ],
    [
      "Aggregation",
      "Use Pass@K only with a defined sampling protocol. Interpret it in the context of the task set."
    ]
  ],
  "regressionnet": [
    [
      "Controlled changes",
      "Use mutation testing to see whether a candidate assertion responds to a deliberate behavioral change."
    ],
    [
      "Reviewable traces",
      "Retain test execution evidence so a reviewer can reproduce candidate regressions."
    ],
    [
      "Iterative evaluation",
      "Use reviewer feedback to improve generated checks in later runs."
    ]
  ],
  "rag-chatbot": [
    [
      "Document ingestion",
      "Split PDF text and create embeddings with a Hugging Face BGE model."
    ],
    [
      "Retrieval and generation",
      "Query ChromaDB for relevant passages, then send context to the Groq-hosted model."
    ],
    [
      "Observability",
      "Use LangSmith traces to review retrieval, prompts, responses and latency."
    ]
  ]
};
