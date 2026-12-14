export interface EducationEntry {
  degree: string;
  institution: string;
  universityOrBoard: string;
  period: string;
  focus: string;
}

export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Generative AI'
  | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  brandColor: string;
  levelLabel: string;
  levelPercent: number;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  coverImage: string;
  shortDescription: string;
  technologies: string[];
  githubRepoSlug?: string;
  liveDemoUrl?: string;
  highlights: string[];
  architectureSummary: string;
  role: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: string;
  accentColor: string;
  summary: string;
  credentialNote: string;
  verificationUrl?: string;
  skillsCovered: string[];
}

export const PROFILE = {
  name: 'Mohana Yaddanapudi',
  title: 'Python Full Stack Developer | Generative AI',
  location: 'Nalgonda, Telangana',
  email: 'mohanayaddanapudi@gmail.com',
  phone: '8106105826',
  phoneFormatted: '+91 81061 05826',
  githubUsername: 'Mohana488',
  githubUrl: 'https://github.com/Mohana488',
  linkedinUrl: 'https://www.linkedin.com/in/mohana-yaddanapudi-8420bb374',
  portraitImage: '/assets/aistudio/me_with_ai_6d27dd31.png',
  heroIntro:
    'Master of Computer Applications (MCA) graduate focused on building reliable web applications using Python, Django, Flask, and MySQL. Passionate about combining full stack engineering with practical Generative AI workflows.',
  aboutParagraphs: [
    'I am an MCA graduate from Aurora PG College, Ramanthapur (Osmania University) with a strong foundation in Python Full Stack Development and relational database design. Through academic and self-directed projects, I enjoy turning everyday operational problems into clear, maintainable software.',
    'Alongside full stack web engineering with HTML, CSS, Bootstrap, JavaScript, Django, and Flask, I actively explore Generative AI fundamentals and structured Prompt Engineering to build smarter developer and user workflows.',
    'I am eager to join an engineering team where I can contribute to real-world production projects, learn from experienced mentors, and grow steadily as a full stack software developer.'
  ],
  // Paste your public Google Drive resume URL here when ready:
  googleDriveResumeUrl: ''
};

export const EDUCATION_TIMELINE: EducationEntry[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Aurora PG College, Ramanthapur',
    universityOrBoard: 'Osmania University',
    period: 'Postgraduate Degree',
    focus: 'Advanced Software Engineering, Python Full Stack Development, Relational Databases, and Generative AI.'
  },
  {
    degree: 'B.Sc Computer Science',
    institution: 'Undergraduate Studies',
    universityOrBoard: 'Mahatma Gandhi University',
    period: 'Bachelor’s Degree',
    focus: 'Core Computer Science, Data Structures, C, Java, Database Management Systems, and Web Fundamentals.'
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Senior Secondary Education',
    universityOrBoard: 'Board of Intermediate Education',
    period: 'Higher Secondary',
    focus: 'Mathematics, Physics, and Chemistry analytical foundation.'
  },
  {
    degree: 'SSC (Secondary School Certificate)',
    institution: 'High School Education',
    universityOrBoard: 'Board of Secondary Education',
    period: 'Secondary School',
    focus: 'Core academic foundations in mathematics, science, and computing.'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Database',
  'Generative AI',
  'Tools'
];

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming Languages',
    brandColor: '#3776AB',
    levelLabel: 'Primary Language',
    levelPercent: 85,
    summary: 'Core syntax, OOP, file handling, REST backends, and scripting.'
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming Languages',
    brandColor: '#ED8B00',
    levelLabel: 'Strong Foundation',
    levelPercent: 48,
    summary: 'Object-oriented programming, collections, and core problem solving.'
  },
  {
    id: 'c',
    name: 'C',
    category: 'Programming Languages',
    brandColor: '#00599C',
    levelLabel: 'Academic Core',
    levelPercent: 70,
    summary: 'Structured programming, pointers, memory basics, and algorithms.'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming Languages',
    brandColor: '#D97706',
    levelLabel: 'Working Knowledge',
    levelPercent: 75,
    summary: 'DOM manipulation, form validation, async fetch APIs, and UI events.'
  },
  {
    id: 'html',
    name: 'HTML5',
    category: 'Frontend',
    brandColor: '#E34F26',
    levelLabel: 'Proficient',
    levelPercent: 88,
    summary: 'Semantic markup, accessible forms, and responsive page structure.'
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Frontend',
    brandColor: '#1572B6',
    levelLabel: 'Proficient',
    levelPercent: 84,
    summary: 'Flexbox, CSS Grid, responsive media queries, and clean styling.'
  },
  {
    id: 'python-backend',
    name: 'Python (Server-Side)',
    category: 'Backend',
    brandColor: '#3776AB',
    levelLabel: 'Primary Stack',
    levelPercent: 84,
    summary: 'Server-side business logic, authentication, and database integration.'
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    brandColor: '#4479A1',
    levelLabel: 'Project Experience',
    levelPercent: 82,
    summary: 'Normalized schemas, joins, constraints, and query optimization.'
  },
  {
    id: 'genai',
    name: 'Generative AI Fundamentals',
    category: 'Generative AI',
    brandColor: '#0F766E',
    levelLabel: 'Applied Knowledge',
    levelPercent: 76,
    summary: 'LLM capabilities, context windows, grounding, and safe AI workflows.'
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering',
    category: 'Generative AI',
    brandColor: '#1D4ED8',
    levelLabel: 'Applied Knowledge',
    levelPercent: 80,
    summary: 'Structured prompting, few-shot patterns, and output formatting.'
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    brandColor: '#F05032',
    levelLabel: 'Daily Workflow',
    levelPercent: 78,
    summary: 'Branching, commits, merge workflows, and version tracking.'
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    brandColor: '#181717',
    levelLabel: 'Daily Workflow',
    levelPercent: 80,
    summary: 'Repository management, pull requests, documentation, and hosting.'
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    brandColor: '#007ACC',
    levelLabel: 'Primary IDE',
    levelPercent: 86,
    summary: 'Python debugging, extensions, integrated terminal, and linting.'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    category: 'Full Stack Healthcare Web App',
    coverImage: '/src/assets/images/project_hospital_system_1797249333408.jpg',
    shortDescription:
      'A role-based hospital operations platform to manage patient registrations, doctor schedules, appointment bookings, and medical billing records cleanly in one database-backed interface.',
    technologies: ['Python', 'Django', 'MySQL', 'HTML5', 'CSS3', 'Bootstrap'],
    highlights: [
      'Separate dashboards and access controls for Admin, Doctors, and Patients.',
      'Normalized MySQL schema preventing double-booked doctor time slots.',
      'Structured patient history lookup and appointment status tracking.'
    ],
    architectureSummary:
      'Built on Django MVT architecture with relational MySQL tables linking Patients, Doctors, Departments, Appointments, and Invoices.',
    role: 'Full Stack Developer — Database design, backend views, and responsive templates'
  },
  {
    id: 'digital-complaint-management',
    title: 'Digital Complaint Management System',
    category: 'Civic & Institutional Ticketing',
    coverImage: '/src/assets/images/project_complaint_portal_1797249334052.jpg',
    shortDescription:
      'A transparent grievance redressal portal enabling users to submit categorized complaints, attach issue details, and track real-time resolution stages from submission to closure.',
    technologies: ['Python', 'Flask', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    highlights: [
      'Unique ticket reference generation and clear status transitions (Open, In Review, Resolved).',
      'Department-wise filtering and priority sorting for administrative staff.',
      'Client-side and server-side input validation to ensure clean ticket records.'
    ],
    architectureSummary:
      'Flask REST routes backed by MySQL status audit logs, with vanilla JavaScript handling dynamic filter views and validation.',
    role: 'Full Stack Developer — Backend routing, SQL queries, and ticket workflow UI'
  },
  {
    id: 'auto-rickshaw-services',
    title: 'Auto Rickshaw Services',
    category: 'Local Urban Mobility Platform',
    coverImage: '/src/assets/images/project_auto_rickshaw_1797249333308.jpg',
    shortDescription:
      'A commuter-friendly web application connecting local passengers with nearby auto rickshaw drivers, featuring route selection, transparent fare estimates, and quick ride requests.',
    technologies: ['Python', 'Django', 'MySQL', 'JavaScript', 'Bootstrap', 'CSS3'],
    highlights: [
      'Distance-based fare estimation calculator before confirming a ride.',
      'Driver availability status toggle and commuter booking confirmation flow.',
      'Mobile-first responsive layout designed for quick on-the-go booking.'
    ],
    architectureSummary:
      'Django backend managing driver profiles, pickup/drop zones, and booking records in MySQL with responsive Bootstrap screens.',
    role: 'Full Stack Developer — Booking logic, fare calculation, and mobile-first UI'
  },
  {
    id: 'genai-prompt-study-assistant',
    title: 'Generative AI Study & Prompt Workspace',
    category: 'Applied Generative AI Tooling',
    coverImage: '/src/assets/images/project_genai_assistant_1797249336584.jpg',
    shortDescription:
      'A structured prompt engineering workbench built to organize reusable prompt templates, summarize technical notes, and generate Python coding practice explanations cleanly.',
    technologies: ['Python', 'Flask', 'JavaScript', 'Prompt Engineering', 'HTML5', 'CSS3'],
    highlights: [
      'Reusable system-instruction templates for code review, SQL queries, and study notes.',
      'Parameter controls for structured outputs such as bullet summaries or step-by-step explanations.',
      'Clean local template library for comparing prompt iterations.'
    ],
    architectureSummary:
      'Lightweight Flask service orchestrating structured prompt templates and clean formatted markdown-style responses.',
    role: 'Developer & Prompt Designer — Prompt templates, Python backend, and clean UI'
  },
  {
    id: 'student-placement-analytics',
    title: 'Student Academic & Placement Tracker',
    category: 'Database & Analytics System',
    coverImage: '/src/assets/images/project_student_analytics_1797249334876.jpg',
    shortDescription:
      'A relational database application for tracking MCA and B.Sc student technical skills, certification progress, and campus placement drive readiness using clean SQL reporting.',
    technologies: ['Python', 'MySQL', 'MySQL Workbench', 'HTML5', 'CSS3', 'Bootstrap'],
    highlights: [
      'Relational ER diagram modeled in MySQL Workbench with foreign-key integrity.',
      'Aggregate SQL views summarizing skill readiness and drive eligibility.',
      'CSV export support for placement coordinators.'
    ],
    architectureSummary:
      'MySQL relational core paired with Python data aggregation scripts and a responsive administrative reporting view.',
    role: 'Database & Backend Developer — Schema modeling, SQL joins, and UI reporting'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ccbp-gold',
    title: 'CCBP 4.0 Intensive – Gold Certificate',
    issuer: 'NxtWave Disruptive Technologies',
    status: 'Earned · Gold Distinction',
    accentColor: '#B45309',
    summary:
      'Completed intensive hands-on full stack software development training covering Python programming, responsive web design, relational databases, and real-world problem solving.',
    credentialNote: 'Gold level recognizes consistent milestone completion and high coding assessment performance.',
    skillsCovered: ['Python', 'HTML5 & CSS3', 'SQL & MySQL', 'Responsive Web Design']
  },
  {
    id: 'nasscom-it',
    title: 'NASSCOM IT-ITeS Sector Skills Council Certification',
    issuer: 'NASSCOM FutureSkills / Sector Skills Council',
    status: 'Certified',
    accentColor: '#1D4ED8',
    summary:
      'Industry-aligned technical qualification validated under the National Association of Software and Service Companies (NASSCOM) IT-ITeS competency framework.',
    credentialNote: 'Aligned with national software engineering and digital technology standards.',
    skillsCovered: ['Software Development Fundamentals', 'IT Industry Standards', 'Problem Solving']
  },
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google Career Certificates',
    status: 'Curriculum & Analytics Training',
    accentColor: '#047857',
    summary:
      'Structured training across data cleaning, SQL querying, spreadsheet analysis, and clear data visualization for evidence-based technical decision making.',
    credentialNote: 'Strengthens MySQL data analysis and reporting skills alongside Python full stack projects.',
    skillsCovered: ['SQL Analysis', 'Data Cleaning', 'Data Visualization', 'Analytical Thinking']
  }
];
