export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
}

export const skillCategories: SkillCategory[] = [
  {
    id: "networking",
    title: "Networking & Infrastructure",
    icon: "🌐",
    color: "#00D4FF",
    skills: [
      { name: "Cisco CCNA I, II & III", level: 90 },
      { name: "LAN & WAN Design & Config", level: 88 },
      { name: "VLAN / STP / VTP", level: 85 },
      { name: "IP Addressing & Subnetting", level: 90 },
      { name: "Routing (OSPF, EIGRP, RIP)", level: 82 },
      { name: "Switching & Trunking", level: 85 },
      { name: "Network Troubleshooting", level: 87 },
      { name: "Cisco Packet Tracer", level: 92 },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: "💻",
    color: "#00B4A6",
    skills: [
      { name: "PHP (Advanced)", level: 90 },
      { name: "JavaScript / TypeScript", level: 88 },
      { name: "Dart (Flutter)", level: 82 },
      { name: "Python (Scripting)", level: 78 },
      { name: "Java (OOP & Desktop)", level: 75 },
      { name: "C / C++ (Embedded)", level: 70 },
      { name: "HTML5 & CSS3", level: 90 },
      { name: "Visual Basic", level: 65 },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks & Databases",
    icon: "⚙️",
    color: "#39FF14",
    skills: [
      { name: "Laravel (MVC Architecture)", level: 92 },
      { name: "React.js / Next.js", level: 85 },
      { name: "Flutter (Mobile)", level: 82 },
      { name: "MySQL & PostgreSQL", level: 88 },
      { name: "RESTful API Design", level: 90 },
      { name: "XAMPP / LAMP Stack", level: 85 },
      { name: "Docker (Containerization)", level: 72 },
      { name: "MS Access (Desktop DBs)", level: 70 },
    ],
  },
  {
    id: "hardware",
    title: "Hardware & Systems",
    icon: "🔧",
    color: "#FF6B35",
    skills: [
      { name: "PC Assembly & Maintenance", level: 90 },
      { name: "Hardware Diagnostics & Repair", level: 88 },
      { name: "OS Installation (Win/Linux)", level: 88 },
      { name: "System Administration", level: 80 },
      { name: "Server Configuration", level: 75 },
      { name: "IoT / Embedded Prototyping", level: 72 },
      { name: "Circuit Design & Debugging", level: 68 },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    icon: "🛠️",
    color: "#00D4FF",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Vercel / Web Hosting / cPanel", level: 85 },
      { name: "Domain & DNS Management", level: 82 },
      { name: "SSL Certificate Deployment", level: 80 },
      { name: "Linux Server Administration", level: 78 },
      { name: "Android Studio", level: 75 },
      { name: "Docker & XAMPP", level: 72 },
      { name: "Blender (3D)", level: 55 },
    ],
  },
  {
    id: "softskills",
    title: "Software Engineering",
    icon: "🔬",
    color: "#00B4A6",
    skills: [
      { name: "MVC Architecture", level: 92 },
      { name: "RESTful API Design", level: 90 },
      { name: "Database Normalization", level: 88 },
      { name: "CRUD Application Development", level: 95 },
      { name: "Technical Documentation", level: 85 },
      { name: "System Design", level: 80 },
    ],
  },
];

export const certifications = [
  {
    title: "Cisco CCNA I",
    subtitle: "Introduction to Networks",
    icon: "🏆",
    color: "#00D4FF",
  },
  {
    title: "Cisco CCNA II",
    subtitle: "Switching, Routing & WLANs",
    icon: "🏆",
    color: "#00B4A6",
  },
  {
    title: "Cisco CCNA III",
    subtitle: "Enterprise Networking",
    icon: "🏆",
    color: "#39FF14",
  },
  {
    title: "IT Essentials",
    subtitle: "Hardware & Software",
    icon: "🎖️",
    color: "#FF6B35",
  },
];

export const experience = [
  {
    role: "Accountant (Technology-Focused)",
    company: "Irondo, Katabaro Cell",
    period: "March 2024 – Present",
    current: true,
    description:
      "Maintained and managed digital financial records using computer-based accounting software. Designed and implemented normalized database structures for financial data accuracy and audit readiness. Supported administrative processes with custom technology solutions to improve operational efficiency. Generated digital financial reports and ensured data integrity across all systems.",
    tags: ["Database Design", "Financial Systems", "Digital Records", "Data Integrity", "Accounting Software"],
  },
  {
    role: "Program Assistant",
    company: "Ejo Heza Long-Term Savings Program, Kimisagara Sector",
    period: "Oct 2021 – Jan 2022",
    current: false,
    description:
      "Entered and managed subscriber data in government digital systems with 100% accuracy standards. Supported citizens through digital enrollment processes, providing technical guidance and assistance. Ensured strict data security, confidentiality, and integrity protocols across all digital records.",
    tags: ["Data Management", "Digital Systems", "Data Security", "Citizen Services", "Government Tech"],
  },
  {
    role: "Data Entry & Data Manager",
    company: "Katabaro Cell Administration",
    period: "2019",
    current: false,
    description:
      "Managed administrative data using computer systems, maintaining organized and up-to-date digital records. Created and maintained data filing systems to support local government administrative workflows.",
    tags: ["Data Entry", "Records Management", "Administrative Systems", "Digital Filing"],
  },
];
