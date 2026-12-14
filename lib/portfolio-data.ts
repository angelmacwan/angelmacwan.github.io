export interface Project {
  id: string;
  index: string;
  titlePrefix: string;
  titleItalic: string;
  titleSuffix?: string;
  category: 'bio' | 'systems';
  role: string;
  domain: string;
  stack: string;
  year: string;
  badge?: string;
  githubUrl?: string;
  previewMeta: string;
  pgTitle: string;
  context: string;
  craft: string;
  impact: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'mgd-ocular-morphometrics',
    index: '01',
    titlePrefix: 'OCULAR',
    titleItalic: 'morphometrics',
    titleSuffix: 'AI',
    category: 'bio',
    role: 'AI Researcher (Paper In Progress)',
    domain: 'Computational Biology & Clinical Vision',
    stack: 'PyTorch · Grad-CAM · Image Processing · MGD-1K · Gold-Standard Dataset',
    year: '2025–PRESENT',
    badge: 'ONGOING RESEARCH',
    githubUrl: 'https://github.com/angelmacwan',
    previewMeta: 'EYELID & GLAND SEGMENTATION · GRAD-CAM',
    pgTitle: 'MEIBOGRAPHY LAB: ADJUST GRADE (0–4) & TOGGLE GRAD-CAM',
    context:
      'Quantifying eye dryness from infrared meibography images of the human eyelid is critical for diagnosing Meibomian Gland Dysfunction, yet manual clinical grading is slow and subjective. Starting from the MGD-1K benchmark, our team also curated our own gold-standard dataset where every patient scan is independently scored by at least five domain experts on a 0–4 scale (0 = completely healthy glands; 4 = severe degradation with broken, twisted, or eradicated glands).',
    craft:
      'Built an end-to-end computer vision pipeline that processes infrared eyelid scans, extracts image metadata, isolates the eyelid ROI, and performs segmentation on both the eyelid and individual glands to compute quantitative morphological matrices. Alongside metric-based quantification, we train deep learning models to predict dryness severity directly and validate model attention with Grad-CAM overlays.',
    impact:
      'Accelerates clinical evaluation by turning multi-expert 0–4 severity scoring and gland degradation assessment (twisting, breakage, and dropout) into fast, explainable, and reproducible quantitative outputs. Active research project with publication forthcoming.'
  },
  {
    id: 'disease-gene-nlp',
    index: '02',
    titlePrefix: 'DISEASE-GENE',
    titleItalic: 'literature',
    titleSuffix: 'NLP',
    category: 'bio',
    role: 'AI & NLP Researcher (Paper In Progress)',
    domain: 'Biomedical Text Mining & Gene Nomenclature',
    stack: 'Python · Transformers · Biomedical NLP · Temporal Alias Resolution · Lookup DB',
    year: '2025–PRESENT',
    badge: 'ONGOING RESEARCH',
    githubUrl: 'https://github.com/angelmacwan/Disease-Gene-Association-Classification',
    previewMeta: 'POLARITY NLP · TEMPORAL GENE MERGE',
    pgTitle: 'LITERATURE MINING: TUNE CONFIDENCE & TEMPORAL ALIAS MERGE',
    context:
      'Discovering true gene–disease relationships across decades of medical journals is complicated by both sheer volume and evolving biology: human gene names, and even the recognized count of human genes, continuously change over time. A gene named one thing five years ago may carry a new symbol today and another tomorrow.',
    craft:
      'Scraped medical journals to curate a gold-standard dataset of abstracts and extracted gene–disease sentences. Trained ML/NLP classifiers to determine not only which gene and disease are mentioned, but also the exact association polarity (whether Disease A is caused by Gene B, or explicitly not caused by Gene B). Engineered a temporal gene-resolution pipeline that tracks historical name changes across papers, merges duplicate assertions referring to the same gene, normalizes them to the latest canonical reference symbol, and indexes everything into a searchable lookup database.',
    impact:
      'Solves historical nomenclature drift in biomedical literature mining and provides researchers with a clean, up-to-date lookup database of canonical gene–disease associations. Ongoing research project with publication forthcoming.'
  },
  {
    id: 'thallus-social-simulation',
    index: '03',
    titlePrefix: 'THALLUS',
    titleItalic: 'agent',
    titleSuffix: 'SIMULATOR',
    category: 'systems',
    role: 'Creator & Lead Architect',
    domain: 'Multi-Agent Social Simulation (OASIS)',
    stack: 'OASIS Engine · Python · LLMs · Emergent Systems · Enterprise RBAC',
    year: '2025',
    badge: 'AGENTIC SIMULATION',
    githubUrl: 'https://github.com/angelmacwan',
    previewMeta: 'OASIS ENGINE · MULTI-ORG SIMULATION',
    pgTitle: 'THALLUS WORLD SIM: STEP ROUNDS & INJECT ORG SHOCK',
    context:
      'Static analytics and surveys cannot capture how real-world decisions, such as corporate layoffs, policy shifts, or product announcements, cascade unpredictably through employees, partner organizations, and public social feeds.',
    craft:
      'Built a large-scale social media simulation platform on top of the OASIS engine capable of simulating hundreds of thousands to millions of autonomous agents at a fraction of typical compute cost. Users feed seed documents to generate an interactive world populated by custom or auto-synthesized independent agents, model multi-organization ecosystems, and observe emergent social interactions over time, all protected by an enterprise-grade RBAC layer.',
    impact:
      'Enables predictive analysis of complex emergent behaviors, letting teams simulate scenarios like how layoffs in Organization A ripple across internal teams, partner companies, and public sentiment before taking action.'
  },
  {
    id: 'pluto-visual-pipeline',
    index: '04',
    titlePrefix: 'PLUTO',
    titleItalic: 'workflow',
    titleSuffix: 'BLUEPRINTS',
    category: 'systems',
    role: 'Creator & Developer',
    domain: 'Visual ML Programming & IPython Execution',
    stack: 'Node Graph Editor · Python CodeGen · IPython Kernel · TypeScript · React',
    year: '2025',
    badge: 'VISUAL ML TOOLING',
    githubUrl: 'https://github.com/angelmacwan/pluto',
    previewMeta: 'NODE BLUEPRINT · IPYTHON KERNEL',
    pgTitle: 'PLUTO NODE EDITOR: STEP IPYTHON KERNEL & SWAP MODEL NODE',
    context:
      'Running repeated AI/ML experiments often means rewriting the exact same boilerplate training and evaluation code when only feature engineering or model selection changes, creating friction for experienced practitioners and steep barriers for beginners.',
    craft:
      'Created a Blender-inspired visual node-based ML pipeline builder where users drag and drop reusable nodes to assemble complete machine learning workflows without writing boilerplate. Pluto exports clean, valid, team-shareable Python scripts and connects directly to a local IPython kernel to execute pipelines live on the user’s machine.',
    impact:
      'Turns repetitive ML experimentation into a visual, reusable workflow, making it effortless for beginners to break into machine learning while letting teams share and run reproducible Python pipelines.'
  },
  {
    id: 'enterprise-private-rag',
    index: '05',
    titlePrefix: 'PRIVATERAG',
    titleItalic: 'enterprise',
    titleSuffix: 'PLATFORM',
    category: 'systems',
    role: 'Creator & Architect',
    domain: 'Executive AI Workflows & Secure Retrieval',
    stack: 'Python · AI Agents · Enterprise Connectors · Vector DB · BYOM · RBAC',
    year: '2024–2025',
    badge: 'ENTERPRISE AI',
    githubUrl: 'https://github.com/angelmacwan/PrivateRAG',
    previewMeta: 'BYOM AGENTS · CONNECTORS · RBAC VECTOR DB',
    pgTitle: 'PRIVATERAG CONSOLE: TEST RBAC ROLES & BYOM AGENT',
    context:
      'Top-level executives need fast, trustworthy synthesis across siloed internal company data to make high-stakes decisions, without risking cross-department data exposure or vendor lock-in.',
    craft:
      'Built an enterprise-ready RAG platform tailored for executive decision-making and internal workflows. Integrates AI agents, connectors to external enterprise services, and an embedding pipeline storing document vectors in a backed vector database for grounded retrieval. Supports Bring Your Own Model (BYOM) alongside built-in platform models, enforced by strict Role-Based Access Control (RBAC).',
    impact:
      'Empowers leadership and teams to query across enterprise data sources securely with role-scoped retrieval and flexible model choice.'
  }
];

export const RECOGNITIONS = [
  {
    tag: 'HONOR / HACKATHON',
    title: 'Google Hackathon · Pune',
    detail: '1st Runner-Up (2nd Place)'
  },
  {
    tag: 'INDUSTRY',
    title: 'IBM',
    detail: 'Data Engineer · Cloud Pipelines & Governance'
  },
  {
    tag: 'RESEARCH',
    title: 'Computational Biology & NLP',
    detail: '2 Active Research Manuscripts (In Progress)'
  }
];

export const DISCIPLINES = [
  {
    index: '01',
    title: 'Data Engineering @ IBM',
    tagline: 'Snowflake · Databricks · Python · AWS · Cloud Pipelines',
    philosophy:
      'Enterprise analytics depends on reliable, governed data foundations. At IBM, I build scalable cloud ingestion and transformation pipelines across Snowflake, Databricks, Python, and AWS so downstream analytics and machine learning teams work from trustworthy, production-grade datasets.',
    domains: [
      'CLOUD DATA PIPELINES',
      'GOVERNANCE & ACCESS CONTROL',
      'AUTOMATED TRANSFORMATIONS',
      'DATA QUALITY & RELIABILITY'
    ],
    toolkit: [
      'SNOWFLAKE / DATABRICKS',
      'PYTHON / SQL / PYSPARK',
      'AWS CLOUD SERVICES',
      'CI/CD & DATA WORKFLOWS'
    ]
  },
  {
    index: '02',
    title: 'AI, ML & Computational Biology Research',
    tagline: 'Meibography Vision · Grad-CAM · Biomedical Literature NLP · Forthcoming Papers',
    philosophy:
      'Translating complex clinical imaging and evolving biomedical literature into rigorous, interpretable ML systems. From expert-graded 0–4 ocular meibography quantification validated with Grad-CAM to temporal gene-symbol normalization in scraped medical journals, my research focuses on empirical medical utility.',
    domains: [
      'EYELID & GLAND SEGMENTATION',
      'GRAD-CAM MODEL VALIDATION',
      'GENE–DISEASE POLARITY NLP',
      'TEMPORAL GENE ALIAS MERGING'
    ],
    toolkit: [
      'PYTORCH / DEEP LEARNING',
      'IMAGE PROCESSING / OPENCV',
      'BIOMEDICAL NLP / TRANSFORMERS',
      'GOLD-STANDARD DATASET CURATION'
    ]
  },
  {
    index: '03',
    title: 'Agentic Simulations, Visual ML & Enterprise AI',
    tagline: 'Thallus (OASIS) · Pluto Node Editor · PrivateRAG · Google Hackathon 1st Runner-Up',
    philosophy:
      'Building developer-friendly and executive-ready AI systems from first principles, whether simulating hundreds of thousands of independent agents on OASIS, designing Blender-style visual ML workflows backed by local IPython execution, or shipping BYOM enterprise RAG with strict RBAC.',
    domains: [
      'LARGE-SCALE OASIS AGENT SIMS',
      'VISUAL NODE-BASED ML EDITORS',
      'ENTERPRISE BYOM RAG & RBAC',
      'RAPID HACKATHON PROTOTYPING'
    ],
    toolkit: [
      'OASIS ENGINE / MULTI-AGENT AI',
      'IPYTHON KERNEL / CODEGEN',
      'VECTOR DBS / AI CONNECTORS',
      'REACT / TYPESCRIPT / FASTAPI'
    ]
  }
];

export const SKILLS_MATRIX = {
  languages: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'Go', 'C++', 'Java', 'R'],
  dataCloud: ['Snowflake', 'Databricks', 'AWS (S3, EMR, Lambda)', 'PySpark', 'PostgreSQL', 'Vector Databases', 'Enterprise Connectors', 'RBAC'],
  aiResearch: ['PyTorch', 'Grad-CAM', 'Computer Vision & Segmentation', 'Biomedical NLP', 'Transformers / BERT', 'OASIS Multi-Agent Engine', 'RAG & Embeddings'],
  systemsTools: ['IPython Kernel', 'Node Graph Editors', 'FastAPI', 'Docker', 'Git / CI-CD', 'React / Next.js', 'Linux']
};
