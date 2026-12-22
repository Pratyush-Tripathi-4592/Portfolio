export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  duration: string;
  location: string;
  type: string;
  summary: string;
  contributions: string[];
  technologies: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "infosys",
    organization: "Infosys Limited",
    position: "iOS Intern",
    duration: "Feb 2026 – Mar 2026",
    location: "Mysore, India",
    type: "Enterprise Product Engineering",
    summary:
      "Developed a production-grade iOS application for enterprise facility operations across 3 Agile sprints in a 10-member Scrum team.",
    contributions: [
      "Architected the backend using Supabase and PostgreSQL, designing a scalable relational database for asset tracking, maintenance workflows, user management, and service requests.",
      "Implemented role-based authentication, secure access control, and Row-Level Security (RLS) policies for multi-role enterprise users.",
      "Built scalable APIs and optimized backend workflows to improve application performance, reliability, and long-term maintainability.",
      "Collaborated using Agile methodologies and JIRA across 3 structured sprints.",
    ],
    technologies: ["Swift", "iOS", "Supabase", "PostgreSQL", "RLS", "REST APIs", "JIRA"],
  },
  {
    id: "trucxo",
    organization: "Trucxo Pvt. Ltd.",
    position: "Flutter Developer Intern",
    duration: "Nov 2025 – Feb 2026",
    location: "Remote / India",
    type: "Cross-Platform Mobile",
    summary:
      "Developed core features for the Trucxo mobile application and delivered a production-ready iOS build aligned with Apple deployment requirements.",
    contributions: [
      "Developed core features for the Trucxo mobile app and improved cross-platform functionality.",
      "Delivered a production-ready iOS build aligned with Apple App Store deployment requirements.",
      "Integrated REST APIs and optimized application state management for smoother app performance.",
      "Collaborated with design and backend teams in an Agile workflow to ship features faster.",
    ],
    technologies: ["Flutter", "Dart", "iOS", "REST APIs", "State Management"],
  },
  {
    id: "irctc",
    organization: "Indian Railway Catering and Tourism Corporation (IRCTC)",
    position: "IT / Software Intern",
    duration: "Dec 2025 – Jan 2026",
    location: "New Delhi, India",
    type: "Enterprise Systems",
    summary:
      "Completed a 4-week internship studying enterprise backend architecture and large-scale software systems in production environments.",
    contributions: [
      "Studied enterprise backend architecture and large-scale high-throughput software systems.",
      "Analyzed database workflows, service integrations, and application lifecycle in production environments.",
      "Developed a deep understanding of enterprise security, reliability, and system scalability.",
    ],
    technologies: ["Enterprise Architecture", "Databases", "System Reliability", "Security"],
  },
];
