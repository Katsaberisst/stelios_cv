export interface Language {
  name: string;
  level: string;
  detail?: string;
}

export interface SkillGroup {
  category: "Daily use" | "Working knowledge" | "Learning" | "Other";
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  timeframe?: string;
  statusNote?: string;
  description: string;
  technologies: string[];
  builtWithAiAgents?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  note?: string;
}

export interface Profile {
  siteUrl: string;
  name: string;
  title: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  github: string;
  githubLabel: string;
  cvPdfPath: string;
  heroSummary: string;
  summary: string;
  aiWorkflowNote: string;
  languages: Language[];
  skillGroups: SkillGroup[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

export const profile: Profile = {
  siteUrl: "https://katsaberis-cv.vercel.app",
  name: "Stelios Katsaberis",
  title: "Web Developer & IT Educator",
  location: "Drama, Greece (remote)",
  phone: "+30 694 606 3921",
  phoneHref: "tel:+306946063921",
  email: "katsaberisst@hotmail.com",
  linkedin: "https://www.linkedin.com/in/stelios-katsaberis-1b8913268/",
  linkedinLabel: "linkedin.com/in/stelios-katsaberis-1b8913268",
  github: "https://github.com/Katsaberisst",
  githubLabel: "github.com/Katsaberisst",
  // TODO: Place the exported PDF file at /public/cv.pdf before deploying.
  cvPdfPath: "/cv.pdf",
  heroSummary:
    "B.Sc. in Digital Systems with over ten years of experience teaching programming and administering e-commerce and ERP platforms. Builds responsive websites with HTML, CSS, JavaScript, WordPress/PHP, and since 2026 with Next.js and React using AI coding agents (Codex, Google Antigravity).",
  summary:
    "B.Sc. in Digital Systems with over ten years of experience teaching programming and administering e-commerce and ERP platforms. Builds responsive websites with HTML, CSS, JavaScript and WordPress/PHP, and since 2026 with Next.js and React using AI coding agents (Codex, Google Antigravity). Delivered a custom role-based grades portal for a tutoring center and websites for three local professionals.",
  aiWorkflowNote:
    "Websites built since 2026 are created with AI coding agents (Codex, Google Antigravity) and deployed on Vercel.",
  languages: [
    {
      name: "Greek",
      level: "Native",
    },
    {
      name: "English",
      level: "C2",
      detail: "University of Michigan Certificate of Proficiency in English",
    },
  ],
  skillGroups: [
    {
      category: "Daily use",
      items: [
        "Codex",
        "Google Antigravity",
        "HTML",
        "CSS",
        "JavaScript",
        "Git/GitHub",
        "Vercel",
      ],
    },
    {
      category: "Working knowledge",
      items: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "WordPress (custom plugin development)",
        "PHP",
        "MySQL",
        "Adobe Photoshop",
      ],
    },
    {
      category: "Learning",
      items: ["Python (basics, Tkinter)", "cloud computing"],
    },
    {
      category: "Other",
      items: [
        "technical documentation",
        "user training",
        "e-commerce and ERP administration",
      ],
    },
  ],
  projects: [
    {
      id: "grades-portal",
      title: "Role-based grades portal",
      subtitle: "WordPress custom plugin · Tutoring center",
      statusNote: "Site since closed",
      description:
        "Built solo to the owner's specification for a tutoring center; the site has since closed. Teachers log in and enter grades per class and subject; students log in and see their grades per semester. I designed the database tables and the teacher/student permissions.",
      technologies: ["WordPress", "PHP", "MySQL"],
    },
    {
      id: "local-business-websites",
      title: "Business websites for three local professionals",
      subtitle: "Law firm, accounting firm and civil engineer",
      timeframe: "2026",
      statusNote: "Volunteer practice projects",
      description:
        "Responsive Greek-language websites with contact forms and SEO metadata, built with AI coding agents (Codex, Google Antigravity) and deployed on Vercel. The accounting firm website includes an interactive tax calendar with filters and a document checklist.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
      builtWithAiAgents: true,
      // TODO: Add live links only after confirming permission from each owner.
    },
    {
      id: "psychology-stats-app",
      title: "Statistical analysis desktop application",
      subtitle: "University Psychology Department",
      description:
        "A window application with buttons built for a University Psychology Department that produces statistics for researchers.",
      technologies: ["Python", "Tkinter"],
    },
  ],
  experience: [
    {
      id: "drama-informatics-teacher",
      role: "Substitute Informatics Teacher",
      organization: "Directorate of Primary Education of Drama",
      period: "Oct 2020 - present",
      description:
        "Teaches block-based programming and computational thinking to ages 6-12; takes part in BEBRAS and EU Code Week activities.",
    },
    {
      id: "private-programming-tutor",
      role: "Private Programming Tutor",
      organization: "Self-employed",
      period: "2011 - present",
      description:
        "Prepares high-school seniors for the Panhellenic exam in Application Development in a Programming Environment; writes practice exercises and mock exams.",
    },
    {
      id: "autonetparts-erp",
      role: "E-shop Manager, later Remote ERP & E-commerce Administrator",
      organization: "AutoNetParts - Gkiouzelidis Co.",
      period: "Dec 2014 - Nov 2018",
      description:
        "Managed website content and customer service, assisted with ERP administration, prepared the annual financial report; from Nov 2017 worked fully remotely on ERP administration and a franchise-setup project.",
    },
    {
      id: "yantes-owner",
      role: "Owner",
      organization: "Yantes (herbs, spices, nuts)",
      period: "May 2017 - Jul 2019",
      description:
        "Ran the business and managed the online shop's product content and photos.",
    },
    {
      id: "amt-it-support",
      role: "IT Support Officer",
      organization: "Regional Authority of Eastern Macedonia & Thrace",
      period: "Dec 2013 - May 2014",
      description:
        "Network and PC maintenance, troubleshooting and user support.",
    },
  ],
  education: [
    {
      id: "digital4business",
      degree:
        "Joint Professional Master's in Advanced Digital Technologies for Business",
      institution: "Digital4Business",
      period: "2026 - present",
      note: "Distance learning",
    },
    {
      id: "duth-msc",
      degree: "M.Sc. International Economic and Business Relations",
      institution: "Democritus University of Thrace",
      period: "2012 - 2015",
    },
    {
      id: "unipi-bsc",
      degree: "B.Sc. Digital Systems",
      institution: "University of Piraeus",
      // TODO: Confirm end year for B.Sc. Digital Systems; kept as written.
      period: "2005 - 2012",
    },
  ],
};
