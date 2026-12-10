export type Category = 'Full Stack' | 'AI / ML' | 'Backend & Systems' | 'Developer Tools'
export type Stage = [name: string, description: string]
export type Project = {
  slug: string
  title: string
  short: string
  category: Category
  groups?: Category[]
  description: string
  stack: string[]
  features: string[]
  stages: Stage[]
  sections: [heading: string, body: string][]
  art: 'trade' | 'meeting' | 'docs' | 'rate' | 'resume' | 'mri' | 'stream'
  featured?: boolean
  repo?: string
  demo?: string
  image?: string
}

export const projects: Project[] = [
  {
    slug: 'trade-confirmation', title: 'Trade Confirmation Exception Management Platform', short: 'Trade confirmation platform',
    category: 'Backend & Systems', groups: ['Full Stack'], art: 'trade', featured: true,
    repo: 'https://github.com/Lead-Coder/Barclays-Trade-Project',
    description: 'An event-driven academic capstone that moves trades from ingestion to confirmation and gives operators a way to resolve exceptions.',
    stack: ['Java 21', 'Spring Boot', 'Apache Kafka', 'React', 'TypeScript', 'CouchDB', 'Docker', 'Prometheus', 'Grafana'],
    features: ['Kafka-based ingestion, validation and enrichment', 'Electronic and paper confirmations with an MT305-style representation', 'Classified exceptions, recommendations and clustering', 'Mock work-item linking and role-based access', 'Audit trails, idempotency and controlled dead-letter replay'],
    stages: [['Kafka', 'Ingest trade events through Kafka.'], ['Validate', 'Check the record before processing it further.'], ['Enrich', 'Add the details required to produce a confirmation.'], ['Route', 'Generate confirmation documents for eligible trades or route exceptions for review.'], ['Audit', 'Record state changes and surface observability signals.']],
    sections: [
      ['Problem', 'Trade confirmations need a straight-through path for valid records and a traceable review path when a record needs attention.'],
      ['Solution', 'The Barclays-associated academic capstone brings both paths into one event-driven workflow. The review path supports prioritization, recommendations and mock work-item links.'],
      ['Engineering decisions', 'Idempotent processing helps make repeated events safe. A dead-letter queue isolates failed messages for controlled replay, while audit trails and monitoring give operators context during recovery.'],
      ['Testing and design targets', 'Testing used a 500-record synthetic dataset and a controlled run at 30 trades per second. The design targets were one million trades per day, 100,000 trades per peak hour and a 10-second processing SLA. These are design targets for the academic system.'],
      ['Scope and follow-up', 'Academic prototype with synthetic testing. Sustained peak-hour testing and recovery verification would provide further evidence about the design targets.'],
    ],
  },
  {
    slug: 'meeting-intelligence', title: 'Meeting Minutes and Action-Item Generator', short: 'Meeting intelligence',
    category: 'AI / ML', groups: ['Full Stack'], art: 'meeting', featured: true,
    repo: 'https://github.com/ShivsharanSanjawad/llm-capstone-project',
    description: 'A project concept that turns meeting conversations into structured minutes, actionable tasks and a dependency graph.',
    stack: ['React', 'TypeScript', 'FastAPI', 'Python', 'LLMs', 'MongoDB Atlas', 'NetworkX', 'Chrome Extension'],
    features: ['Planned audio, transcript and live extension capture', 'Planned extraction of decisions, tasks, owners, deadlines and priorities', 'Planned dependency analysis for blockers and bottlenecks', 'Intended meeting-specific assistant and exports'],
    stages: [['Capture', 'Accept a transcript, recording or an extension capture in the proposed flow.'], ['Extract', 'Use staged LLM passes to turn the transcript into structured minutes and action items.'], ['Connect', 'Represent task dependencies as a graph for analysis.'], ['Review', 'Review blockers, share structured output and ask questions about the meeting.']],
    sections: [
      ['Problem', 'Meeting transcripts preserve the conversation, but responsibilities and dependencies can be hard to find afterward.'],
      ['Proposed solution', 'Feed a transcript into a multi-stage LLM pipeline. First extract minutes and decisions, then normalize tasks into a schema with owner, deadline and priority fields. Known task links become edges in a NetworkX dependency graph.'],
      ['Engineering challenges', 'Owners and due dates may be unstated. The proposed extraction should preserve unknown fields and keep source context available for review. A graph pass could expose cycles and downstream tasks blocked by an unresolved dependency.'],
      ['Implementation status', 'The stack and capabilities describe the supplied project scope. A matching public repository and feature-by-feature implementation evidence are pending.'],
    ],
  },
  {
    slug: 'docuconflict', title: 'DocuConflict', short: 'DocuConflict', category: 'AI / ML', art: 'docs', featured: true,
    repo: 'https://github.com/Lead-Coder/document-contradiction-finder-rag',
    description: 'A local document workbench that retrieves related claims and flags passages that may contradict each other.',
    stack: ['Python', 'Streamlit', 'FastAPI', 'LangChain', 'ChromaDB', 'MiniLM', 'DeBERTa NLI'],
    features: ['PDF, DOCX and TXT support', 'Cross-document retrieval and bidirectional NLI', 'Adjustable thresholds, source evidence and structured reports'],
    stages: [['Extract', 'Split source documents into claims while preserving context.'], ['Retrieve', 'Use embeddings and ChromaDB to retrieve related claims across documents.'], ['Classify', 'Run DeBERTa NLI in both directions and abstain on disagreements.'], ['Report', 'Rank evidence and export a structured report.']],
    sections: [
      ['Problem', 'Related policies and specifications can express incompatible requirements using very different wording. Full pairwise comparison adds work and noise.'],
      ['Design decisions', 'MiniLM retrieval limits the set of candidate pairs. A separate NLI cross-encoder classifies entailment, contradiction or neutrality. Scope checks and abstention help distinguish policy revisions and incompatible contexts from genuine conflicts.'],
      ['Evaluation', 'The repository documents MultiNLI validation and synthetic document regression suites. It reports these separately so model classification and end-to-end retrieval can be understood independently.'],
      ['Limitations', 'The system targets English text. OCR and chart interpretation are outside its documented scope. Entity and temporal reasoning remain heuristic.'],
    ],
  },
  {
    slug: 'api-guardian', title: 'API Guardian', short: 'API Guardian', category: 'Backend & Systems', groups: ['Developer Tools'], art: 'rate',
    repo: 'https://github.com/Lead-Coder/api-rate-limit',
    description: 'A Spring Boot rate limiter with configurable per-key quotas and an admin view of API usage.',
    stack: ['Java', 'Spring Boot', 'Maven', 'MongoDB', 'React'],
    features: ['API-key access', 'Fixed-window throttling', 'Request logging and admin analytics'],
    stages: [['Authenticate', 'Check client API keys.'], ['Limit', 'Apply a fixed-window quota per key.'], ['Log', 'Record valid requests for usage analytics.']],
    sections: [['Engineering decisions', 'ConcurrentHashMap tracks rate counters in process. MongoDB backs usage records for review.'], ['Limitations', 'The in-process counter design would need shared state to coordinate quotas across multiple instances.']],
  },
  {
    slug: 'resume-enhancer', title: 'AI Resume Enhancer', short: 'AI Resume Enhancer', category: 'Developer Tools', groups: ['Full Stack', 'AI / ML'], art: 'resume',
    repo: 'https://github.com/Lead-Coder/CodeNerds_RACE',
    description: 'A resume workflow with job-description parsing, fit analysis and LaTeX generation.',
    stack: ['React', 'TypeScript', 'Vite', 'Python', 'LaTeX'],
    features: ['Job-description parser', 'Resume fit analysis scripts', 'Tailored resume and TeX generation'],
    stages: [['Parse', 'Extract signals from the job description.'], ['Compare', 'Inspect fit and missing requirements.'], ['Generate', 'Prepare tailored resume content and TeX output.']],
    sections: [['Implementation', 'The repository separates its web application and Python processing scripts. The ML directory contains modules for job-description parsing, ATS scoring and document generation.']],
  },
  {
    slug: 'brain-tumour-detection', title: 'Brain Tumour Detection', short: 'Brain Tumour Detection', category: 'AI / ML', art: 'mri',
    repo: 'https://github.com/Lead-Coder/brain-tumour-detection',
    description: 'An educational MRI image-classification prototype with a Django prediction API and report generation.',
    stack: ['Next.js', 'TypeScript', 'Django', 'TensorFlow', 'MobileNetV2', 'SQLite'],
    features: ['MRI image upload', 'Transfer-learning classifier', 'Prediction logging and PDF export'],
    stages: [['Upload', 'Provide a JPEG or PNG image.'], ['Classify', 'Run the trained image classifier through the Django API.'], ['Record', 'Log the prediction and prepare a downloadable summary.']],
    sections: [['Scope', 'The repository describes a learning project for connecting a trained classifier to a web interface. Clinical validation evidence is unavailable.']],
  },
  {
    slug: 'kafka-recommendations', title: 'Kafka Recommendations', short: 'Kafka Recommendations', category: 'Backend & Systems', art: 'stream',
    repo: 'https://github.com/Lead-Coder/realtime-recommendations-kafka',
    description: 'A streaming prototype that turns simulated viewing activity into user-specific recommendations.',
    stack: ['Apache Kafka', 'Python', 'Flask', 'MongoDB', 'React', 'Tailwind CSS'],
    features: ['Activity event publishing', 'Python consumer', 'User-specific recommendation endpoint'],
    stages: [['Produce', 'Publish viewing events through a Flask API.'], ['Consume', 'Read Kafka events and compute recommendations.'], ['Store', 'Persist activity and recommendations in MongoDB.'], ['Serve', 'Fetch recommendations for the interactive frontend.']],
    sections: [['Design decisions', 'The modular producer and consumer illustrate how a service can accept activity events separately from the work of deriving recommendations.'], ['Scope', 'Simulated user activity and a simple recommendation algorithm support experimentation with Kafka and event streaming.']],
  },
]

export const featured = projects.filter(project => project.featured)
export const projectNumber = (project: Project) => String(projects.indexOf(project) + 1).padStart(2, '0')
