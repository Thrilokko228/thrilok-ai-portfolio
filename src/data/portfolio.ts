import {
  ArchitecturePillar,
  CredentialItem,
  ExperienceItem,
  NavItem,
  ProjectCaseStudy,
  SkillCategory,
  SocialProfile,
} from '@/types/portfolio';

export const PROFILE = {
  logo: 'THRILOK.DEV',
  fullName: 'KOTAPATI VENKATA THRILOK',
  displayName: 'Kotapati Venkata Thrilok',
  shortGreeting: "Hello, I'm",
  title: 'Generative AI Engineer',
  subtitle: 'Agentic AI | LLMs | RAG | Multi-Agent Systems',
  headline: 'Engineering Intelligent AI Systems',
  headlineAccent: 'with Generative AI, LLMs and Agentic AI.',
  heroDescription:
    'I build intelligent AI applications using Large Language Models, Retrieval-Augmented Generation, Agentic AI and multi-agent architectures, transforming complex workflows into scalable solutions.',
  experienceYears: '~3 Years',
  location: 'Bengaluru, India',
  email: 'kvenkatathrilok9@gmail.com',
  // Set confirmAvailability to true only when you want to display active availability.
  availability: {
    confirmAvailability: false,
    unconfirmedLabel: 'Status configurable · Open to engineering conversations',
    confirmedLabel: 'Available for Generative AI & Agentic AI roles',
  },
  resume: {
    path: '/resume/Kotapati_Venkata_Thrilok_Resume.pdf',
    fileName: 'Kotapati_Venkata_Thrilok_Resume.pdf',
  },
  links: {
    linkedin: 'https://www.linkedin.com/in/kotapati-venkata-thrilok-062875264/',
    github: 'https://github.com/Thrilokko228',
    huggingface: 'https://huggingface.co/thrilokkotapati',
  },
  githubUsername: 'Thrilokko228',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_CONTENT = {
  paragraphs: [
    'I am a Generative AI Engineer with around 3 years of experience in developing intelligent applications using Python, Large Language Models and Agentic AI technologies.',
    'My experience includes building Retrieval-Augmented Generation systems, multi-agent workflows and healthcare-focused AI applications.',
    'I work with technologies such as LangChain, LangGraph, CrewAI, AutoGen and MCP to develop intelligent systems that can retrieve information, reason over tasks and coordinate workflows.',
    'I am particularly interested in building reliable, scalable and responsible AI applications using enterprise-level engineering practices.',
  ],
  focusAreas: [
    {
      title: 'Engineering Interests',
      description:
        'Production-oriented LLM applications, deterministic orchestration over stochastic models, and grounded retrieval systems.',
    },
    {
      title: 'Technical Focus',
      description:
        'RAG pipelines, stateful LangGraph workflows, multi-agent coordination, tool calling, and MCP-based integrations.',
    },
    {
      title: 'Domain Experience',
      description:
        'Healthcare AI systems involving HL7 FHIR API integration, PHI redaction, hallucination mitigation, and human-in-the-loop review.',
    },
    {
      title: 'Enterprise Practices',
      description:
        'FastAPI service design, containerized deployment, CI/CD, evaluation pipelines, and LLM observability.',
    },
  ],
};

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-current',
    period: 'September 2026 – Present',
    role: 'GenAI Developer',
    roleIsPlaceholder: false,
    company: 'VN2 Solutions',
    companyIsPlaceholder: false,
    location: 'Bengaluru, India',
    summary:
      'Current role developing Generative AI and Agentic AI solutions for intelligent workflow automation.',
    highlights: [
      'Architecting and supporting production-oriented Generative AI and Agentic AI workflows.',
      'Designing stateful multi-agent orchestration using LangGraph and structured tool integrations.',
      'Maintaining reliability through AI safeguards, evaluation checks, monitoring and LLM observability.',
    ],
    tags: ['Python', 'LangGraph', 'LLMs', 'Agentic AI', 'MCP', 'Observability'],
  },
  {
    id: 'exp-dec-2023',
    period: 'December 2023 – September 2026',
    role: 'AI & Software Engineering',
    roleIsPlaceholder: false,
    company: 'Zika Technologies Private Limited',
    companyIsPlaceholder: false,
    location: 'Bengaluru, India',
    summary:
      'Previous experience in AI and software engineering focused on building healthcare-oriented Generative AI applications, retrieval pipelines, and intelligent workflow automation.',
    highlights: [
      'Developed healthcare-focused Generative AI applications.',
      'Implemented RAG architectures for clinical knowledge retrieval.',
      'Developed LLM-powered assistants with context-aware responses.',
      'Built agentic workflows using LangGraph.',
      'Integrated HL7 FHIR APIs for healthcare data interoperability.',
      'Implemented PHI redaction and AI safeguards.',
      'Worked on hallucination mitigation and LLM evaluation.',
      'Supported deployment, monitoring and observability.',
    ],
    tags: [
      'Python',
      'LangChain',
      'LangGraph',
      'RAG',
      'FAISS',
      'ChromaDB',
      'FastAPI',
      'HL7 FHIR',
      'Azure OpenAI',
      'AWS Bedrock',
      'Docker',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core engineering languages for AI services and data querying.',
    accent: 'blue',
    items: [{ name: 'Python' }, { name: 'SQL' }],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    description: 'Foundation model integration, retrieval, and semantic pipelines.',
    accent: 'violet',
    items: [
      { name: 'Large Language Models' },
      { name: 'Prompt Engineering' },
      { name: 'RAG' },
      { name: 'Embeddings' },
      { name: 'Semantic Search' },
    ],
  },
  {
    id: 'frameworks',
    title: 'AI Frameworks',
    description: 'Orchestration frameworks for composable chains and multi-agent apps.',
    accent: 'blue',
    items: [
      { name: 'LangChain' },
      { name: 'LangGraph' },
      { name: 'CrewAI' },
      { name: 'AutoGen' },
    ],
  },
  {
    id: 'agentic',
    title: 'Agentic AI',
    description: 'Autonomous task execution, coordination, and protocol tooling.',
    accent: 'cyan',
    items: [
      { name: 'AI Agents' },
      { name: 'Multi-Agent Systems' },
      { name: 'Tool Calling' },
      { name: 'MCP' },
    ],
  },
  {
    id: 'vectordb',
    title: 'Vector Databases',
    description: 'Indexing and similarity search for grounded knowledge retrieval.',
    accent: 'violet',
    items: [{ name: 'FAISS' }, { name: 'ChromaDB' }],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Scalable API layers for serving LLM and agent workflows.',
    accent: 'blue',
    items: [{ name: 'FastAPI' }, { name: 'REST APIs' }],
  },
  {
    id: 'cloud',
    title: 'Cloud AI',
    description: 'Enterprise-hosted foundation model platforms and integrations.',
    accent: 'cyan',
    items: [{ name: 'Azure OpenAI' }, { name: 'AWS Bedrock' }],
  },
  {
    id: 'devops',
    title: 'Deployment & DevOps',
    description: 'Packaging, delivery automation, and runtime observability.',
    accent: 'violet',
    items: [
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'CI/CD' },
      { name: 'Monitoring' },
      { name: 'LLM Observability' },
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'clinical-knowledge-assistant',
    index: '01',
    title: 'Clinical Knowledge and Patient Support Assistant',
    category: 'Healthcare Generative AI | Retrieval-Augmented Generation',
    technologies: ['Python', 'LangChain', 'LLMs', 'RAG', 'Vector Databases', 'HL7 FHIR'],
    shortDescription:
      'Developed a healthcare-focused AI assistant designed to retrieve relevant clinical knowledge and provide contextual support using Retrieval-Augmented Generation.',
    highlights: [
      'Document ingestion and processing',
      'Text chunking and embeddings',
      'Vector-based semantic retrieval',
      'Context-aware LLM responses',
      'Healthcare API integration',
      'PHI redaction',
      'Hallucination mitigation',
      'AI guardrails',
    ],
    reportedOutcomes: [
      { value: '~300', label: 'Reported users' },
      { value: '~85%', label: 'Reported accuracy' },
      { value: '~30%', label: 'Efficiency improvement' },
    ],
    diagramType: 'rag',
    diagramSteps: [
      { id: 'docs', label: 'Documents', sublabel: 'Clinical PDFs & records', accent: 'blue' },
      { id: 'process', label: 'Document Processing', sublabel: 'Parse & PHI redaction', accent: 'blue' },
      { id: 'chunk', label: 'Chunking', sublabel: 'Semantic splitting', accent: 'cyan' },
      { id: 'embed', label: 'Embeddings', sublabel: 'Dense vector encoding', accent: 'violet' },
      { id: 'vdb', label: 'Vector Database', sublabel: 'FAISS / ChromaDB', accent: 'violet' },
      { id: 'ret', label: 'Retriever', sublabel: 'Top-k semantic match', accent: 'cyan' },
      { id: 'llm', label: 'LLM', sublabel: 'Grounded generation', accent: 'blue' },
      { id: 'resp', label: 'Contextual Response', sublabel: 'Guardrailed output', accent: 'cyan' },
    ],
    caseStudy: {
      overview:
        'A healthcare-oriented Retrieval-Augmented Generation assistant engineered to surface relevant clinical knowledge and provide grounded, contextual responses while respecting strict privacy and safety requirements.',
      problem:
        'Clinical and support teams navigate large volumes of dense documentation and interoperability records. Manual lookup slows response workflows, while ungrounded LLM responses risk inaccuracies and unacceptable hallucination in healthcare settings.',
      solution:
        'Designed a modular RAG pipeline combining document processing, semantic chunking, vector-based retrieval, and HL7 FHIR API context integration—wrapped with PHI redaction and output guardrails prior to presenting contextual responses.',
      implementationWorkflow: [
        'Ingest and normalize clinical knowledge documents while applying pre-indexing sanitization.',
        'Split content into context-preserving chunks and generate embeddings for vector storage.',
        'Retrieve top-ranked passages alongside HL7 FHIR context when applicable.',
        'Assemble grounded prompts and invoke the LLM with strict instruction boundaries.',
        'Validate generated output through guardrails and grounding checks before returning responses.',
      ],
      challenges: [
        'Balancing chunk size and overlap so clinical context is not fragmented across retrieval boundaries.',
        'Reducing unsupported claims when user queries span multiple documents or lack direct evidence.',
        'Maintaining predictable response latency across document retrieval and LLM inference.',
      ],
      security: [
        'PHI redaction applied to reduce exposure of sensitive patient identifiers.',
        'Scoped prompt instructions and AI guardrails to curb unsafe or out-of-domain responses.',
        'Controlled API integration boundaries aligned with HL7 FHIR interoperability.',
      ],
      evaluation: [
        'Evaluated retrieval relevance and answer faithfulness to mitigate hallucinations.',
        'Tracked accuracy and workflow efficiency feedback across end users.',
        'Monitored response behavior continuously for observability and regression detection.',
      ],
      outcomesNote:
        'Reported outcomes from resume: approximately 300 users, approximately 85% accuracy, and approximately 30% efficiency improvement. Public repository is not linked as this represents enterprise/private case-study work.',
    },
  },
  {
    id: 'agentic-prior-authorization',
    index: '02',
    title: 'Agentic Prior Authorization Assistant',
    category: 'Agentic AI | Healthcare Workflow Automation',
    technologies: ['Python', 'LangGraph', 'LLMs', 'Agentic AI'],
    shortDescription:
      'Developed an AI-powered prior authorization workflow designed to support healthcare review processes using intelligent agent-based orchestration.',
    highlights: [
      'Multi-step agent workflows',
      'Task decomposition',
      'Context management',
      'Tool integration',
      'Structured outputs',
      'Workflow automation',
      'Human oversight',
    ],
    reportedOutcomes: [
      { value: '~85%', label: 'Decision accuracy' },
      { value: '~30%', label: 'Faster reviews' },
    ],
    diagramType: 'agentic',
    diagramSteps: [
      { id: 'req', label: 'User Request', sublabel: 'Auth review intake', accent: 'blue' },
      { id: 'val', label: 'Input Validation', sublabel: 'Schema & completeness', accent: 'cyan' },
      { id: 'orch', label: 'LangGraph Orchestrator', sublabel: 'State & routing graph', accent: 'violet' },
      { id: 'exec', label: 'Agent Execution', sublabel: 'Decomposed sub-tasks', accent: 'violet' },
      { id: 'tool', label: 'Tool Integration', sublabel: 'Policy & data lookups', accent: 'cyan' },
      { id: 'rev', label: 'Review / Validation', sublabel: 'Human-in-the-loop gate', accent: 'blue' },
      { id: 'out', label: 'Final Response', sublabel: 'Structured decision brief', accent: 'cyan' },
    ],
    caseStudy: {
      overview:
        'An agentic workflow assistant built with LangGraph to streamline healthcare prior authorization reviews through structured task decomposition, contextual state tracking, tool usage, and human oversight.',
      problem:
        'Prior authorization reviews involve multi-step policy checks, fragmented clinical context, and repetitive manual synthesis—creating delays for reviewers and inconsistent documentation formatting.',
      solution:
        'Implemented a stateful LangGraph orchestration flow that decomposes incoming review requests into discrete reasoning steps, invokes domain tools, enforces structured outputs, and routes key checkpoints for human review.',
      implementationWorkflow: [
        'Validate incoming prior authorization requests for required fields and structure.',
        'Route state through a LangGraph orchestrator handling branching and task decomposition.',
        'Execute specialized agent steps with persistent context management.',
        'Invoke external or internal tools to gather supporting policy and case details.',
        'Generate structured outputs routed through validation and human oversight before finalizing.',
      ],
      challenges: [
        'Keeping long multi-step workflows deterministic and recoverable when a tool call fails or returns partial data.',
        'Preventing context drift across sequential agent nodes.',
        'Ensuring generated recommendations stay auditable with structured schemas for human reviewers.',
      ],
      security: [
        'Strict input validation before triggering agent execution graphs.',
        'Human-in-the-loop oversight gates for sensitive healthcare review outcomes.',
        'Scoped tool permissions so agents only access required workflow actions.',
      ],
      evaluation: [
        'Assessed decision accuracy and structured output compliance against review expectations.',
        'Measured end-to-end review turnaround time improvements.',
        'Logged state transitions to support debugging and observability.',
      ],
      outcomesNote:
        'Reported outcomes from resume: approximately 85% decision accuracy and approximately 30% faster reviews. No public demo or source repository is fabricated or linked.',
    },
  },
  {
    id: 'multi-agent-ai-applications',
    index: '03',
    title: 'Multi-Agent AI Applications',
    category: 'Agentic AI | Multi-Agent Systems',
    technologies: ['Python', 'LangGraph', 'CrewAI', 'AutoGen', 'MCP'],
    shortDescription:
      'Developed multi-agent application workflows involving task coordination, tool usage and collaborative execution.',
    highlights: [
      'Agent orchestration',
      'Task routing',
      'Tool calling',
      'Shared context',
      'Workflow state management',
      'MCP integrations',
      'Error handling',
    ],
    diagramType: 'multi-agent',
    diagramSteps: [
      { id: 'goal', label: 'Task Intake', sublabel: 'Complex multi-step goal', accent: 'blue' },
      { id: 'router', label: 'Coordinator / Router', sublabel: 'Plan & delegate', accent: 'violet' },
      { id: 'agents', label: 'Specialized Agents', sublabel: 'CrewAI / AutoGen / Graph', accent: 'violet' },
      { id: 'mcp', label: 'MCP & Tool Layer', sublabel: 'Standardized tool calls', accent: 'cyan' },
      { id: 'state', label: 'Shared State', sublabel: 'Context & error recovery', accent: 'blue' },
      { id: 'final', label: 'Synthesized Output', sublabel: 'Verified collaboration', accent: 'cyan' },
    ],
    caseStudy: {
      overview:
        'A collection of multi-agent application workflows built across LangGraph, CrewAI, AutoGen, and MCP to coordinate specialized agents around shared state, structured tool calling, and resilient execution.',
      problem:
        'Single-prompt LLM pipelines struggle when tasks require distinct specialist responsibilities, dynamic routing, parallel/sequential coordination, and standardized access to external tools.',
      solution:
        'Engineered collaborative multi-agent workflows combining role-based coordination, explicit workflow state management, MCP tool integrations, and structured error handling to complete multi-step tasks reliably.',
      implementationWorkflow: [
        'Decompose complex user goals into assignable sub-tasks via a coordinator or routing node.',
        'Dispatch sub-tasks to specialized agents configured with scoped instructions and tools.',
        'Connect external capabilities consistently using MCP and typed tool-calling interfaces.',
        'Maintain shared context and explicit workflow state across agent handoffs.',
        'Handle tool errors, retries, and fallback paths gracefully prior to synthesizing the result.',
      ],
      challenges: [
        'Controlling execution loops and preventing redundant agent-to-agent delegation.',
        'Designing clean state schemas that keep shared context concise and relevant.',
        'Normalizing heterogeneous tool contracts via MCP so agents can switch or compose tools reliably.',
      ],
      security: [
        'Explicit tool allowlists and validated parameter schemas on every tool invocation.',
        'Error isolation so individual agent or tool failures do not silently corrupt shared state.',
        'Controlled execution boundaries to prevent runaway loops or unintended actions.',
      ],
      evaluation: [
        'Verified task routing accuracy and handoff integrity across multi-agent traces.',
        'Tested failure recovery paths and error handling under malformed tool outputs.',
        'Tracked execution flow visibility through structured logging and observability hooks.',
      ],
      outcomesNote:
        'Presented as an architecture and engineering case study. Specific quantitative metrics and public repository links are omitted unless verified.',
    },
  },
];

export const ARCHITECTURE_PILLARS: ArchitecturePillar[] = [
  {
    id: 'rag-arch',
    label: 'A',
    title: 'RAG Architecture',
    summary:
      'Grounded retrieval systems built for accuracy, traceability, and low hallucination risk.',
    accent: 'blue',
    layers: [
      { title: 'Ingestion & Processing', detail: 'Document parsing, normalization, and PHI redaction.' },
      { title: 'Chunking & Embeddings', detail: 'Context-preserving splits encoded into dense vectors.' },
      { title: 'Vector Search & Retrieval', detail: 'Semantic similarity lookup via FAISS / ChromaDB.' },
      { title: 'Generation & Evaluation', detail: 'Grounded prompts, guardrails, and faithfulness checks.' },
    ],
    principles: ['Semantic chunking', 'Source grounding', 'Hallucination mitigation'],
  },
  {
    id: 'agentic-arch',
    label: 'B',
    title: 'Agentic AI Architecture',
    summary:
      'Stateful multi-step orchestration where reasoning, tools, and human oversight work together.',
    accent: 'violet',
    layers: [
      { title: 'Planning & Task Routing', detail: 'Goal decomposition and conditional graph routing.' },
      { title: 'Tools & MCP Layer', detail: 'Typed tool calling and standardized MCP integrations.' },
      { title: 'Memory & Shared State', detail: 'Explicit workflow state across agent handoffs.' },
      { title: 'Human-in-the-Loop', detail: 'Validation checkpoints and review gates before execution.' },
    ],
    principles: ['LangGraph state', 'Error recovery', 'Structured outputs'],
  },
  {
    id: 'enterprise-arch',
    label: 'C',
    title: 'Enterprise AI Architecture',
    summary:
      'Production discipline around API delivery, healthcare privacy, cloud platforms, and visibility.',
    accent: 'cyan',
    layers: [
      { title: 'API Services', detail: 'FastAPI and REST endpoints for scalable integration.' },
      { title: 'Security & PHI Protection', detail: 'Redaction, input validation, and AI safeguards.' },
      { title: 'Cloud & Deployment', detail: 'Azure OpenAI, AWS Bedrock, Docker, Kubernetes, CI/CD.' },
      { title: 'Monitoring & Observability', detail: 'Runtime telemetry, tracing, and LLM evaluation loops.' },
    ],
    principles: ['Guardrails', 'Least privilege', 'LLM observability'],
  },
];

export const EDUCATION_PLACEHOLDERS: CredentialItem[] = [
  {
    id: 'edu-1',
    title: 'Bachelor of Technology (B.Tech) — Electronics and Communication Engineering (ECE)',
    issuer: '[Add Verified College / University Name]',
    date: 'Graduated 2024',
    credentialId: 'College name not yet supplied in repository — update in src/data/portfolio.ts',
    isPlaceholder: true,
  },
];

export const CERTIFICATION_PLACEHOLDERS: CredentialItem[] = [
  {
    id: 'cert-1',
    title: '[Certification 1 — Paste exact name]',
    issuer: '[Issuing Organization]',
    date: '[Issue Date]',
    credentialId: '[Credential ID / URL]',
    isPlaceholder: true,
  },
  {
    id: 'cert-2',
    title: '[Certification 2 — Paste exact name]',
    issuer: '[Issuing Organization]',
    date: '[Issue Date]',
    credentialId: '[Credential ID / URL]',
    isPlaceholder: true,
  },
  {
    id: 'cert-3',
    title: '[Certification 3 — Paste exact name]',
    issuer: '[Issuing Organization]',
    date: '[Issue Date]',
    credentialId: '[Credential ID / URL]',
    isPlaceholder: true,
  },
  {
    id: 'cert-4',
    title: '[Certification 4 — Paste exact name]',
    issuer: '[Issuing Organization]',
    date: '[Issue Date]',
    credentialId: '[Credential ID / URL]',
    isPlaceholder: true,
  },
  {
    id: 'cert-5',
    title: '[Certification 5 — Paste exact name]',
    issuer: '[Issuing Organization]',
    date: '[Issue Date]',
    credentialId: '[Credential ID / URL]',
    isPlaceholder: true,
  },
];

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Thrilokko228',
    url: 'https://github.com/Thrilokko228',
    description:
      'Public repositories and engineering code. Live repository metadata loads from the GitHub API when available.',
    cta: 'View GitHub Profile',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    handle: '@thrilokkotapati',
    url: 'https://huggingface.co/thrilokkotapati',
    description:
      'Models, spaces, experiments, and open-source Generative AI exploration on the Hugging Face Hub.',
    cta: 'View Hugging Face',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'kotapati-venkata-thrilok',
    url: 'https://www.linkedin.com/in/kotapati-venkata-thrilok-062875264/',
    description:
      'Professional background, career timeline, and direct messaging for engineering opportunities.',
    cta: 'Connect on LinkedIn',
  },
];
