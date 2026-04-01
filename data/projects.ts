export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: "web" | "mobile" | "ai" | "systems" | "network";
  featured: boolean;
  github: string | string[];
  live?: string;
  highlights: string[];
  color: string;
  accentColor: string;
}

export const projects: Project[] = [
  {
    id: "rideconnect",
    title: "RideConnect",
    subtitle: "AI-Powered Ride-Hailing Ecosystem",
    description:
      "Full-stack ride-hailing platform spanning mobile, web admin, and AI services — architected across three repositories with real-time GPS, driver matching, and demand prediction.",
    longDescription:
      "A production-grade ride-hailing ecosystem I architected from the ground up, spanning mobile (Flutter/Dart), web admin (Laravel Filament), and an AI microservice (Python). Demonstrates end-to-end systems thinking: from JWT-secured REST APIs and role-based dashboards to intelligent driver-rider matching algorithms.",
    tech: ["PHP", "Laravel", "Flutter", "Dart", "Python", "REST API", "JWT", "MySQL", "Laravel Filament"],
    category: "ai",
    featured: true,
    github: [
      "https://github.com/MUTARAMBIRWAJo/RideConnect-Backend",
      "https://github.com/MUTARAMBIRWAJo/RideConnect-Mob-App",
      "https://github.com/MUTARAMBIRWAJo/RideConnect-ai",
    ],
    highlights: [
      "Architected 3-repo ecosystem: backend, mobile app, AI service",
      "Flutter mobile app with real-time GPS & ride matching",
      "Laravel Filament admin panel with RBAC",
      "Python AI module for route optimization & demand forecasting",
      "JWT-secured RESTful API connecting all layers",
    ],
    color: "#00D4FF",
    accentColor: "rgba(0,212,255,0.1)",
  },
  {
    id: "final-year",
    title: "Final Year Project",
    subtitle: "Mobile & Web Integration Capstone",
    description:
      "Capstone project combining Flutter mobile app development with a Laravel RESTful backend, demonstrating end-to-end full-stack engineering from mobile UI/UX to server-side logic.",
    longDescription:
      "Bachelor of Computer Engineering capstone project integrating mobile application development (Flutter/Dart) with a Laravel RESTful backend. Demonstrates complete full-stack engineering capability — from mobile UI/UX design to server-side business logic and optimized database architecture. Built as part of the University of Rwanda Computer Engineering degree program.",
    tech: ["Flutter", "Dart", "PHP", "Laravel", "REST API", "MySQL", "JWT", "Android", "iOS"],
    category: "mobile",
    featured: false,
    github: "https://github.com/MUTARAMBIRWAJo/Final_Year_P",
    highlights: [
      "Flutter cross-platform mobile app (Android & iOS)",
      "Laravel RESTful backend with JWT authentication",
      "Complete UI/UX design to server-side implementation",
      "University of Rwanda Bachelor of Computer Engineering capstone",
      "Full-stack engineering from mobile to cloud",
    ],
    color: "#00B4A6",
    accentColor: "rgba(0,180,166,0.1)",
  },
  {
    id: "tuganire",
    title: "Tuganire",
    subtitle: "News & Digital Media Platform",
    description:
      "Full-featured news platform with Next.js frontend and Laravel backend, deployed with custom domain, SSL, and Vercel CI/CD pipeline.",
    longDescription:
      "Built 'Tuganire Today and Tomorrow' — a digital media platform with dynamic article management, categorized news feeds, and mobile-first UI. Managed the complete DevOps pipeline from Vercel deployment to DNS configuration and SSL certificates. Two-repository architecture: TypeScript/Next.js frontend + PHP/Laravel CMS backend.",
    tech: ["TypeScript", "Next.js", "PHP", "Laravel", "MySQL", "Vercel", "cPanel", "DNS", "SSL"],
    category: "web",
    featured: false,
    github: "https://github.com/MUTARAMBIRWAJo/Tuganire",
    live: "https://tuganire.vercel.app",
    highlights: [
      "Dual-repo architecture: Next.js frontend + Laravel CMS",
      "Dynamic article management & categorized feeds",
      "Mobile-first responsive UI",
      "Full deployment pipeline: Vercel + custom domain + SSL",
      "Custom domain: tuganire.site with DNS management",
    ],
    color: "#00B4A6",
    accentColor: "rgba(0,180,166,0.1)",
  },
  {
    id: "travel-company",
    title: "Travel Company Rwanda",
    subtitle: "Tourism Web Platform",
    description:
      "Production-grade tourism website with tour packages, booking forms, destination galleries, and global CDN deployment via Vercel.",
    longDescription:
      "Designed and developed a full tourism company website for a Rwandan travel business. Built with TypeScript and Next.js, featuring multi-page tour packages, booking inquiry forms, destination galleries, and optimized for fast global load via Vercel's edge network.",
    tech: ["TypeScript", "Next.js", "Vercel", "Tailwind CSS"],
    category: "web",
    featured: false,
    github: "https://github.com/MUTARAMBIRWAJo/Travel_Comapny",
    live: "https://travel-comapny.vercel.app",
    highlights: [
      "Multi-page site with tour packages & booking forms",
      "Destination galleries with optimized images",
      "Vercel continuous deployment from GitHub",
      "Fast global load times via edge CDN",
    ],
    color: "#39FF14",
    accentColor: "rgba(57,255,20,0.08)",
  },
  {
    id: "job-house",
    title: "Job House Production",
    subtitle: "Gospel Media Platform",
    description:
      "Media streaming platform for gospel content with artist profiles, event announcements, and active live user base.",
    longDescription:
      "A gospel media platform with active users, handling media content listings, artist profiles, and event announcements. Built with TypeScript and Next.js, deployed on Vercel with continuous updates. Clean modern UI serving a real community.",
    tech: ["TypeScript", "Next.js", "Vercel"],
    category: "web",
    featured: false,
    github: "https://github.com/MUTARAMBIRWAJo/Job-house-production",
    live: "https://job-house-production.vercel.app",
    highlights: [
      "Active live user base",
      "Media content listings & artist profiles",
      "Event announcements system",
      "Continuous deployment pipeline",
    ],
    color: "#FF6B35",
    accentColor: "rgba(255,107,53,0.08)",
  },
  {
    id: "cropcare",
    title: "CropCare",
    subtitle: "Agricultural Disease Detection",
    description:
      "ML-powered web app helping farmers diagnose crop diseases through image upload and treatment recommendations.",
    longDescription:
      "A PHP-based web application that bridges agriculture and technology. Farmers upload images of their crops, and the system provides disease classification and recommended treatment plans. Backed by a normalized MySQL schema for crops, diseases, and treatment history.",
    tech: ["PHP", "Laravel", "MySQL", "Machine Learning", "Image Upload"],
    category: "ai",
    featured: false,
    github: "https://github.com/MUTARAMBIRWAJo/project_CropCare",
    highlights: [
      "Image upload & ML disease classification",
      "Recommended treatment plans",
      "Farmer-friendly interface",
      "Normalized DB schema for crop & disease records",
    ],
    color: "#39FF14",
    accentColor: "rgba(57,255,20,0.08)",
  },
  {
    id: "smart-library",
    title: "Smart Library System",
    subtitle: "Automated Library Management",
    description:
      "Python-based library management system automating cataloguing, borrowing, returns, and fine calculation.",
    longDescription:
      "A Python-based smart library management system that automates the full book lifecycle. Features member registration, intelligent book search, fine calculation engine, and digital inventory tracking. Designed for multi-branch support with clean relational database schema.",
    tech: ["Python", "Flask", "Database Design", "SQL"],
    category: "systems",
    featured: false,
    github: "https://github.com/MUTARAMBIRWAJo/smart-library-system",
    highlights: [
      "Full book lifecycle automation",
      "Member registration & digital inventory",
      "Fine calculation engine",
      "Multi-branch support in schema design",
    ],
    color: "#00D4FF",
    accentColor: "rgba(0,212,255,0.08)",
  },
  {
    id: "enterprise-network",
    title: "Enterprise Network Design",
    subtitle: "Cisco Packet Tracer Simulation",
    description:
      "Enterprise-grade LAN/WAN network simulation with VLANs, OSPF/EIGRP routing, STP, DHCP, NAT, and ACL security policies across multi-site topologies.",
    longDescription:
      "Designed and simulated enterprise-grade network topologies using Cisco Packet Tracer based on CCNA principles. Configured VLANs, inter-VLAN routing, trunk links, STP, and dynamic routing protocols. Implemented IP addressing schemes, subnetting, DHCP, NAT, and ACL security policies across multi-site simulations — demonstrating complete network architecture capability.",
    tech: ["Cisco Packet Tracer", "CCNA", "VLAN", "OSPF", "EIGRP", "RIP", "STP", "DHCP", "NAT", "ACL"],
    category: "network",
    featured: false,
    github: "https://github.com/MUTARAMBIRWAJo",
    highlights: [
      "Multi-site LAN/WAN topology design & simulation",
      "VLAN, STP, trunk links & inter-VLAN routing",
      "Dynamic routing: OSPF, RIP, EIGRP protocols",
      "IP addressing, subnetting & DHCP automation",
      "ACL security policies & NAT configuration",
    ],
    color: "#00D4FF",
    accentColor: "rgba(0,212,255,0.08)",
  },
];
