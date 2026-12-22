
export interface SkillCategory {
  id: 'languages' | 'web' | 'ml' | 'tools';
  label: string;
  shortLabel: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: 'phishing-detection' | 'daily-task-planner';
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  technologies: string[];
  summary: string;
  highlights: string[];
  githubUrl: string | null;
  liveDemoUrl: string | null;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  domain: string;
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  role: string;
  organizer: string;
  type: string;
}

export interface InterestItem {
  id: 'ml' | 'ai' | 'cybersecurity';
  index: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'Sandhiya B',
  brandMark: 'Sandhiya B',
  primaryRole: 'Computer Science Engineering Student',
  secondaryRoles:
    'Aspiring Web Developer | Machine Learning and Cybersecurity Enthusiast',
  title:
    'Computer Science Engineering Student | Aspiring Web Developer | Machine Learning and Cybersecurity Enthusiast',
  shortRoles: [
    'Computer Science Engineering Student',
    'Aspiring Web Developer',
    'Machine Learning & Cybersecurity Enthusiast',
  ],
  college: 'KPR Institute of Engineering and Technology, Coimbatore',
  degree: 'B.E. Computer Science and Engineering',
  period: '2025–2029',
  photoPath: '/sandhiya-portfolio/assets/aistudio/image_0e2c6d3f.png',
  about:
    "Hello! I'm Sandhiya B, a Computer Science and Engineering student at KPR Institute of Engineering and Technology. I'm interested in web development, machine learning, artificial intelligence and cybersecurity. I enjoy learning new technologies and building practical projects that solve real-world problems. I'm continuously developing my technical skills and exploring opportunities to grow as a developer.",
  linkedinUrl: 'https://linkedin.com/in/sandhiya-b-55291a380',
  githubUrl: 'https://github.com/sandhiya-2911',
  email: 'sandhiyabala2911@gmail.com',
  location: 'Coimbatore, Tamil Nadu',
} as const;

export const DESKTOP_NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
] as const;

export const ALL_SECTION_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Me', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Areas of Interest', href: '#interests', id: 'interests' },
  { label: 'Contact', href: '#contact', id: 'contact' },
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    shortLabel: 'Languages',
    description: 'Core languages used for problem solving, algorithms, and application logic.',
    skills: ['C', 'Python', 'Java'],
  },
  {
    id: 'web',
    label: 'Web Development',
    shortLabel: 'Web',
    description: 'Foundational front-end technologies for building clean, interactive web pages.',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    shortLabel: 'Machine Learning',
    description: 'Libraries for data handling, numerical computation, and supervised modeling.',
    skills: ['Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    id: 'tools',
    label: 'Tools',
    shortLabel: 'Tools',
    description: 'Framework used to turn Python machine learning models into usable web apps.',
    skills: ['Streamlit'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'phishing-detection',
    index: '01',
    title: 'Phishing URL Detection Using Machine Learning',
    shortTitle: 'Phishing URL Detection',
    category: 'Machine Learning & Cybersecurity',
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit'],
    summary:
      'A machine learning program and interactive Streamlit interface that analyzes structural URL patterns to identify whether a link is safe or potentially phishing.',
    highlights: [
      'Developed a program to identify whether a website URL is safe or potentially phishing.',
      'Analyses URL characteristics such as link length, number of subdomains, suspicious words, digits and special characters.',
      'Trained a Logistic Regression model.',
      'Created a Streamlit web application that displays the phishing probability score.',
      'Added a classification report and confusion matrix.',
    ],
    githubUrl: 'https://github.com/sandhiya-2911/phishing-url-detector',
    liveDemoUrl: null,
  },
  {
    id: 'daily-task-planner',
    index: '02',
    title: 'Daily Task Planner',
    shortTitle: 'Daily Task Planner',
    category: 'Web Development',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    summary:
      'A lightweight browser-based task planner for organizing daily work with priorities, due dates, filtering, and persistent browser storage.',
    highlights: [
      'Developed a web application to plan daily tasks.',
      'Users can add tasks with due dates and priorities (Low, Medium, High).',
      'Supports editing, deleting, completing and filtering tasks.',
      'Displays total, pending and completed task counts.',
      'Uses browser storage to retain tasks after closing the application.',
    ],
    githubUrl: 'https://github.com/sandhiya-2911/daily-task-planner',
    liveDemoUrl: 'https://sandhiya-2911.github.io/daily-task-planner/',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-cloud',
    index: '01',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS',
    domain: 'Cloud Computing',
  },
  {
    id: 'fortinet-cloud',
    index: '02',
    title: 'Cybersecurity and Cloud Fundamentals 1.0',
    issuer: 'Fortinet',
    domain: 'Cybersecurity & Cloud',
  },
  {
    id: 'fortinet-threat',
    index: '03',
    title: 'Introduction to the Threat Landscape 3.0',
    issuer: 'Fortinet',
    domain: 'Threat Analysis',
  },
  {
    id: 'fortinet-getting-started',
    index: '04',
    title: 'Getting Started in Cybersecurity 3.0',
    issuer: 'Fortinet',
    domain: 'Cybersecurity Foundations',
  },
  {
    id: 'tcs-ion',
    index: '05',
    title: 'TCS iON Career Edge: Young Professional',
    issuer: 'TCS iON',
    domain: 'Professional Readiness',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'adobe-hackathon',
    index: '01',
    title: 'Adobe University Hackathon',
    role: 'Participant',
    organizer: 'Adobe, Unstop',
    type: 'Hackathon',
  },
  {
    id: 'women-who-master',
    index: '02',
    title: 'Women Who Master Hackathon',
    role: 'Participant',
    organizer: 'Logitech and Aspire For Her',
    type: 'Hackathon',
  },
  {
    id: 'srishti-2k26',
    index: '03',
    title: 'SRiSHTi 2K26',
    role: 'Participant',
    organizer: 'PSG College of Technology',
    type: 'Technical Event',
  },
  {
    id: 'tech-trio',
    index: '04',
    title: 'Project Presentation – Tech Trio',
    role: 'Participant',
    organizer: 'Project Presentation Competition',
    type: 'Presentation',
  },
  {
    id: 'think-and-link',
    index: '05',
    title: 'Think and Link',
    role: 'Participant',
    organizer: 'Competition',
    type: 'Competition',
  },
  {
    id: 'treasure-hunt',
    index: '06',
    title: 'Treasure Hunt',
    role: 'Participant',
    organizer: 'Event',
    type: 'Campus Event',
  },
];

export const AREAS_OF_INTEREST: InterestItem[] = [
  {
    id: 'ml',
    index: '01',
    title: 'Machine Learning',
    description:
      'Exploring how structured data, feature engineering, and classical models uncover patterns and power practical decision tools.',
  },
  {
    id: 'ai',
    index: '02',
    title: 'Artificial Intelligence',
    description:
      'Learning how intelligent systems interpret inputs, solve problems efficiently, and support everyday human workflows.',
  },
  {
    id: 'cybersecurity',
    index: '03',
    title: 'Cybersecurity',
    description:
      'Building a strong foundation in threat awareness, safe browsing technologies, and protecting cloud and web environments.',
  },
];
