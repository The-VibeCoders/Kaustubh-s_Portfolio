import {
  PersonalInfo,
  SkillCategory,
  Project,
  ExperienceItem,
  ResumeFile,
} from '../types';

export const personalInfo: PersonalInfo = {
  brand: 'Kaustubh Divekar',
  name: 'Kaustubh Divekar',
  handle: '@Kaustubh-465',
  location: 'Kolhapur, India',
  email: 'divekarkaustubh492@gmail.com',
  phone: '+91 8624869304',
  linkedin: 'https://linkedin.com/in/kaustubh-d-divekar',
  github: 'https://github.com/Kaustubh-465',
  title: 'Data Analyst & Software Engineer',
  subTitle:
    'Computer Science undergraduate building data analytics dashboards, backend APIs, and practical AI tools with Python, SQL, and Power BI.',
  summary:
    'I focus on turning raw datasets into clear reporting systems and building reliable backend services.',
  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Shivaji University (TKIET)',
      location: 'Kolhapur, India',
      year: '2023 – 2027',
      cgpa: '7.34 / 10',
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    category: 'Languages',
    skills: ['Python', 'SQL', 'C++', 'JavaScript', 'Bash'],
  },
  {
    category: 'Data & Analytics',
    skills: ['Power BI (DAX)', 'Excel', 'Pandas', 'EDA', 'Data Visualization'],
  },
  {
    category: 'AI & Backend',
    skills: ['FastAPI', 'ChromaDB', 'Ollama', 'RAG Pipelines', 'REST APIs'],
  },
  {
    category: 'Tools & Databases',
    skills: ['PostgreSQL', 'MySQL', 'Streamlit', 'Docker', 'Git', 'Linux'],
  },
];

export const projects: Project[] = [
  {
    id: 'supply-chain-analytics',
    title: 'Supply Chain Analytics Dashboard',
    category: 'data',
    technologies: ['Python', 'MySQL', 'Power BI', 'DAX'],
    description:
      'Analytics pipeline across 25,000 shipment records with SQL views and Power BI DAX measures for delivery performance and freight cost tracking.',
    githubUrl: 'https://github.com/Kaustubh-465',
  },
  {
    id: 'ecommerce-analytics',
    title: 'E-commerce Market Intelligence',
    category: 'data',
    technologies: ['Python', 'Streamlit', 'Pandas'],
    description:
      'Interactive Streamlit dashboard that cleans raw retail sales data to surface consumer trends and revenue metrics in real time.',
    liveUrl: 'https://ecommercemarketintelligence.streamlit.app/',
    githubUrl: 'https://github.com/Kaustubh-465',
  },
  {
    id: 'football-analyser',
    title: 'Football Analyser',
    category: 'data',
    technologies: ['Python', 'Streamlit', 'EDA'],
    description:
      'Sports analytics app for comparing player statistics and team performance through clean visual breakdowns.',
    liveUrl: 'https://football-analyser-8xawk7iseds53soddbjg3b.streamlit.app/',
    githubUrl: 'https://github.com/Kaustubh-465',
  },
  {
    id: 'rag-chatbot',
    title: 'Local RAG Document Chatbot',
    category: 'swe',
    technologies: ['Python', 'FastAPI', 'ChromaDB', 'Ollama'],
    description:
      'Local retrieval-augmented generation service using custom text chunking, ChromaDB vector indexing, and Ollama inference behind FastAPI.',
    githubUrl: 'https://github.com/Kaustubh-465',
  },
  {
    id: 'krishi-rakshak-ai',
    title: 'KrishiRakshak AI',
    category: 'swe',
    technologies: ['React', 'TypeScript', 'Gemini API', 'Tailwind CSS'],
    description:
      'Web application using Gemini multimodal inference to diagnose crop leaf diseases and provide actionable farming guidance.',
    githubUrl: 'https://github.com/Team-Nova-77/KrishiRakshak-AI.git',
  },
  {
    id: 'media-downloader',
    title: 'Multi-Threaded Media Downloader',
    category: 'swe',
    technologies: ['Python', 'HTTP', 'Multithreading'],
    description:
      'Command-line utility with regex URL resolution, chunked byte-range streaming, and retry handling for unreliable connections.',
    githubUrl: 'https://github.com/Kaustubh-465',
  },
];

export const experienceData: ExperienceItem[] = [
  {
    role: 'Data Visualisation Virtual Experience',
    company: 'Tata Consultancy Services (TCS)',
    platform: 'Forage',
    period: 'Aug 2026',
    highlights: [
      'Prepared stakeholder questions and executive data visuals to support business reporting.',
    ],
  },
  {
    role: 'Software Engineering Virtual Experience',
    company: 'Electronic Arts (EA)',
    platform: 'Forage',
    period: 'Dec 2025',
    highlights: [
      'Drafted a technical feature proposal, designed C++ class diagrams, and optimized core data structures.',
    ],
  },
];

export const resumeFiles: ResumeFile[] = [
  {
    track: 'python-ai',
    title: 'Python, Backend & AI Resume',
    filename: 'Kaustubh_Divekar_Python_AI_Resume.html',
    downloadUrl: '/resumes/Kaustubh_Divekar_Python_AI_Resume.html',
    summary: 'FastAPI, SQL pipelines, RAG systems, and software projects.',
  },
  {
    track: 'data',
    title: 'Data Analyst Resume',
    filename: 'Kaustubh_Divekar_Data_Analyst_Resume.html',
    downloadUrl: '/resumes/Kaustubh_Divekar_Data_Analyst_Resume.html',
    summary: 'SQL, Python, Power BI (DAX), Excel, and analytics dashboards.',
  },
];
