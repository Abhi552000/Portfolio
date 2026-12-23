export interface Project {
  id: string;
  title: string;
  category: "product" | "personal";
  domain: string;
  subtitle: string;
  description: string;
  longDescription: string;
  role: string;
  highlights: string[];
  techStack: string[];
  technicalDetails: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  badgeTone: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  isCurrent?: boolean;
  summary: string;
  achievements: string[];
  skills: string[];
  highlight: string;
}

export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: SkillItem[];
}

export const PERSONAL_INFO = {
  name: "Abhishek Kumar Singh",
  title: "Software Developer",
  subheading: "ReactJS · NextJS · TypeScript · Node.js",
  location: "Kolkata, India",
  email: "abhisheksingh552000@gmail.com",
  linkedin: "https://linkedin.com/in/abhishek-kumar-singh-a0a306169",
  github: "https://github.com/Abhi552000",
  resumePdf: "/Abhishek_Kumar_Singh_Resume.pdf",
  resumeDocx: "/Abhishek_Kumar_Singh_Resume.docx",
  summary:
    "I'm a software developer with 4+ years of experience building web applications with React, Next.js, TypeScript, and Node.js with MongoDB. Much of my recent work involves micro-frontends, monorepo setups, and REST and GraphQL APIs across cloud security, fintech, healthcare, and EdTech products.",
  stats: [
    {
      label: "Years of experience building React, Next.js & Node.js apps",
      value: "4+",
    },
    {
      label: "Faster UI delivery via a shared React component library",
      value: "~30%",
    },
    {
      label: "Industry products shipped across fintech, security & health",
      value: "5",
    },
    {
      label: "B.Tech ECE (MCKV Institute of Engineering, 2022)",
      value: "8.3 CGPA",
    },
  ],
  education: {
    degree: "B.Tech, Electronics & Communication Engineering",
    institution: "MCKV Institute of Engineering, Kolkata",
    period: "2018 – 2022",
    cgpa: "8.3",
    coursework: "Object-Oriented Programming (C++), Data Structures & Algorithms",
  },
};

export const WORK_EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Software Developer",
    company: "NextZen Minds",
    period: "Oct 2025 – Present",
    location: "Kolkata, India",
    isCurrent: true,
    summary:
      "Leading frontend work in Next.js 14 and maintaining a shared Nx and Turborepo workspace across product apps.",
    achievements: [
      "Work on an Nx monorepo that shares reusable component libraries, utility hooks, and ESLint/Prettier configs across multiple apps.",
      "Use Turborepo and pnpm workspaces to run tasks across apps, relying on build caching to keep local and CI runs fast.",
      "Lead frontend work in Next.js 14 (App Router) with TypeScript, Tailwind CSS, and Zustand, and set the team's Git branching strategy, PR templates, and code review standards.",
      "Run static code analysis with SonarQube to catch bugs, code smells, and maintainability issues before release.",
    ],
    skills: [
      "Next.js 14",
      "TypeScript",
      "Zustand",
      "Tailwind CSS",
      "Nx",
      "Turborepo",
      "pnpm",
      "SonarQube",
    ],
    highlight: "Next.js 14 lead · Nx & Turborepo · SonarQube",
  },
  {
    id: "exp-2",
    role: "Frontend Developer",
    company: "NextZen Minds",
    period: "Jun 2024 – Oct 2025",
    location: "Kolkata, India",
    summary:
      "Built a Webpack 5 Module Federation micro-frontend setup and a shared React component library.",
    achievements: [
      "Worked on a micro-frontend setup with Webpack 5 Module Federation, allowing each team to deploy its product modules independently.",
      "Built a reusable React component library shared across 3 product modules, cutting UI development time by around 30%.",
      "Integrated REST and GraphQL APIs with React Query for client-side caching.",
    ],
    skills: [
      "ReactJS",
      "Webpack 5 Module Federation",
      "React Query",
      "REST & GraphQL",
      "TypeScript",
    ],
    highlight: "Cut UI build time by ~30% across 3 modules",
  },
  {
    id: "exp-3",
    role: "Program Analyst",
    company: "CBNITS",
    period: "Aug 2023 – May 2024",
    location: "Kolkata, India",
    summary:
      "Built live analytics dashboards, worked directly with clients, and mentored junior developers.",
    achievements: [
      "Built analytics dashboards with Highcharts and Redux Toolkit for real-time data monitoring.",
      "Mentored junior developers on component structure and code quality.",
      "Gathered requirements directly from clients and delivered the hospital management module on time.",
    ],
    skills: ["ReactJS", "Redux Toolkit", "Highcharts", "Mentoring", "Client Delivery"],
    highlight: "On-time delivery of hospital management module",
  },
  {
    id: "exp-4",
    role: "Junior Programmer",
    company: "CBNITS",
    period: "Jul 2022 – Jul 2023",
    location: "Kolkata, India",
    summary:
      "Built real-time chat features, worked on frontend sprint modules, and automated internal workflows.",
    achievements: [
      "Built a real-time messaging feature with Socket.IO and Node.js backend services.",
      "Worked on frontend modules in Agile teams and automated business workflows with SAP iRPA (Intelligent Robotic Process Automation).",
    ],
    skills: ["Socket.IO", "Node.js", "Express.js", "MongoDB", "ReactJS", "SAP iRPA"],
    highlight: "Socket.IO messaging & SAP iRPA automation",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "moneymax",
    title: "MoneyMax",
    category: "product",
    domain: "Fintech · Retail",
    subtitle: "Pawnbroking & Retail Platform (Singapore & Malaysia)",
    description:
      "Platform for a Singapore-based pawnbroking company where customers pledge gold, silver, and valuables for loans, connected directly to store weighing scales and barcode scanners.",
    longDescription:
      "MoneyMax is a pawnbroking and retail operations platform built for branches in Singapore (S$) and Malaysia (RM). Every pledge carries a unique number and barcode, and the web app connects over WebSockets to counter hardware—digital weighing scales, barcode scanners, MyKad card readers, and fingerprint scanners—to record item weights and look up pledges. It also separates branch counter operations from HQ compliance and auction workflows using role-based access control.",
    role: "Software Developer",
    highlights: [
      "Weighing scale & barcode scanner hardware bridge",
      "Branch vs. HQ role-based access control",
      "Singapore (S$) & Malaysia (RM) multi-tenant support",
      "MAS & Bank Negara compliance checks",
    ],
    techStack: [
      "ReactJS",
      "NextJS",
      "TypeScript",
      "Zustand",
      "Ant Design",
      "Node.js",
      "Express",
      "MongoDB",
      "WebSockets",
    ],
    technicalDetails: [
      "Connects to USB/serial weighing scales, barcode scanners, MyKad IC readers, and biometric devices through a local WebSocket daemon.",
      "Dual-scope permission matrix separating branch counter staff from HQ compliance, auditing, and auction controls.",
      "Supports Singapore (MAS) and Malaysia (Bank Negara) customer due-diligence workflows and electronic receipts.",
      "Includes Datadog RUM monitoring and a React Native WebView bridge for tablet/kiosk counter setups.",
    ],
    featured: true,
    badgeTone: "bg-amber-50 text-amber-800 border-amber-200",
    liveUrl: "https://moneymax.com.sg/",
  },
  {
    id: "swift-security",
    title: "Swift Security",
    category: "product",
    domain: "Cloud Security",
    subtitle: "Multi-Tenant Cloud Security SaaS (Acquired by Concentric AI)",
    description:
      "Real-time protection policy modules (time-based and cloud-app-based) and an RBAC UI for a multi-tenant cloud security SaaS, shipped as an independently versioned micro-frontend.",
    longDescription:
      "Swift Security is a multi-tenant cloud security platform (later acquired by Concentric AI). I built the real-time protection policy modules—covering both time-based and cloud-app-based rules—along with the role-based access control UI. The policy module ships as its own versioned micro-frontend via Webpack 5 Module Federation so teams can push updates without rebuilding the host app.",
    role: "Software Developer",
    highlights: [
      "Time-based & cloud-app protection policies",
      "Independently versioned micro-frontend module",
      "Multi-tenant RBAC access controls",
    ],
    techStack: [
      "ReactJS",
      "TypeScript",
      "Redux Toolkit",
      "Ant Design",
      "Webpack 5 Module Federation",
    ],
    technicalDetails: [
      "Loads the policy module dynamically at runtime through Webpack 5 Module Federation.",
      "Shares global auth state through Redux while keeping module-level state isolated.",
      "Role-based UI guards controlling policy creation, tenant rules, and audit views.",
    ],
    featured: true,
    badgeTone: "bg-blue-50 text-blue-800 border-blue-200",
    liveUrl: "https://concentric.ai/",
  },
  {
    id: "ezhealth",
    title: "eZHealth",
    category: "product",
    domain: "Healthcare",
    subtitle: "Teleconsultation & Healthcare Platform",
    description:
      "Teleconsultation, COVID-19 testing/vaccination, and mental wellness modules built with Next.js server-side rendering for better SEO and faster page loads.",
    longDescription:
      "eZHealth lets patients book online doctor consultations, COVID-19 testing and vaccination slots, and mental wellness sessions. Using Next.js server-side rendering (SSR) improved search indexing for public doctor profiles and cut initial page load times, paired with Stripe checkout for booking payments.",
    role: "Software Developer",
    highlights: [
      "Next.js SSR for SEO & faster initial loads",
      "Teleconsultation & wellness booking flows",
      "Stripe payment integration",
    ],
    techStack: ["ReactJS", "NextJS", "Material UI", "Stripe", "SSR"],
    technicalDetails: [
      "Server-rendered doctor directories and service pages for search visibility.",
      "Appointment slot picker and booking flows for teleconsultation and vaccination drives.",
      "End-to-end Stripe checkout and digital receipt generation.",
    ],
    featured: true,
    badgeTone: "bg-emerald-50 text-emerald-800 border-emerald-200",
    liveUrl: "https://www.ezhealthtrack.com/",
  },
  {
    id: "bidscout",
    title: "Bidscout",
    category: "product",
    domain: "Procurement",
    subtitle: "Procurement & Vendor Management Platform",
    description:
      "Certificate Management and Vendor Registration modules with role-based access, plus third-party API integrations to sync buyer contacts.",
    longDescription:
      "Bidscout helps procurement teams onboard suppliers, track compliance certificates, and keep buyer contact lists in sync across external tools. I built the multi-step vendor registration and certificate management screens with role-based permissions and third-party API syncing.",
    role: "Software Developer",
    highlights: [
      "Certificate management & validation",
      "Multi-step vendor registration",
      "Third-party buyer contact sync",
    ],
    techStack: ["ReactJS", "Ant Design", "REST APIs", "Formik", "TypeScript"],
    technicalDetails: [
      "Multi-step vendor onboarding form with field-level validation and file uploads.",
      "Role-based views restricting certificate approval and vendor status updates.",
      "Filterable tables handling large supplier directories smoothly.",
    ],
    featured: false,
    badgeTone: "bg-slate-200 text-slate-700 border-slate-300",
  },
  {
    id: "connectbud",
    title: "ConnectBud",
    category: "product",
    domain: "EdTech",
    subtitle: "Interactive Online Learning Platform",
    description:
      "Real-time interactive classroom sessions with Socket.IO, a modular React component setup, Material UI, and Stripe subscriptions.",
    longDescription:
      "ConnectBud connects students and tutors in live online classrooms. I built the real-time classroom session features using Socket.IO—handling live chat, session events, and shared classroom updates—alongside modular React UI components and Stripe billing.",
    role: "Software Developer",
    highlights: [
      "Live Socket.IO classroom sessions",
      "Modular React component structure",
      "Stripe subscription checkout",
    ],
    techStack: ["ReactJS", "Material UI", "Socket.IO", "Stripe", "Node.js"],
    technicalDetails: [
      "Two-way Socket.IO channels keeping classroom state and chat in sync during sessions.",
      "Reusable Material UI classroom components structured for quick iteration.",
      "Stripe Checkout and webhook handling for student plans.",
    ],
    featured: false,
    badgeTone: "bg-violet-50 text-violet-800 border-violet-200",
    liveUrl: "https://www.connectbud.com/",
  },
  {
    id: "sriscart",
    title: "Sriscart",
    category: "personal",
    domain: "Personal · E-Commerce",
    subtitle: "Express Grocery Delivery Web App",
    description:
      "Grocery delivery app with Leaflet.js delivery-radius checks, live rider tracking, dual-token JWT auth, and an 81.7% smaller Vite client bundle.",
    longDescription:
      "SrisCart is a full-stack grocery delivery app I built to practice geolocation workflows and bundle optimization. It validates delivery addresses against a store hub radius using Leaflet.js and OpenStreetMap, tracks simulated rider movement with database polling, and handles silent JWT token rotation via Axios interceptors.",
    role: "Creator",
    highlights: [
      "81.7% JS bundle reduction (682 kB to 125 kB)",
      "Leaflet.js & OSM radius boundary check",
      "Dual-token JWT auth with silent refresh",
    ],
    techStack: [
      "React (TypeScript)",
      "Vite",
      "Leaflet.js & OSM",
      "Node.js",
      "Express",
      "MongoDB",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
    technicalDetails: [
      "Store hub radius circle and draggable pin validation using Leaflet.js and OpenStreetMap.",
      "Route-level lazy loading in Vite that trimmed the initial JS bundle from 682 kB down to 125 kB.",
      "15-minute access token + 7-day refresh token flow with an Axios 401 retry interceptor.",
      "Includes a rider transit view, 3-second order polling, and a Web Audio API spin-wheel reward.",
    ],
    liveUrl: "https://sris-cart.vercel.app/",
    githubUrl: "https://github.com/Abhi552000/sris-cart",
    featured: true,
    badgeTone: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    id: "planmate",
    title: "PlanMate",
    category: "personal",
    domain: "Personal · Productivity",
    subtitle: "Agile Scrum & Sprint Management App",
    description:
      "Full-stack Scrum board with Kanban columns, sprint burndown charts (Recharts), task dependencies, @mention comments, and organization roles.",
    longDescription:
      "PlanMate is a Scrum and issue-tracking app built with React 19, TypeScript, Express 5, and MongoDB. Teams can plan sprints, drag tasks across Kanban columns, link blocking dependencies, review burndown charts, and tag teammates in comments.",
    role: "Creator",
    highlights: [
      "Kanban board & sprint burndown charts",
      "Task dependencies & @mention comments",
      "Organization-level RBAC",
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Redux Toolkit",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Recharts",
    ],
    technicalDetails: [
      "React 19 SPA backed by an Express 5 REST API and Mongoose models.",
      "Multi-column Kanban view with filters for assignee, priority, epic, and keyword search.",
      "Preserves closed sprint snapshots so sprint burndown charts stay accurate.",
      "Org-level permissions (system-admin, org-admin, member) with custom workflow statuses.",
    ],
    liveUrl: "https://plan-mate-eight.vercel.app/",
    githubUrl: "https://github.com/Abhi552000/PlanMate",
    featured: true,
    badgeTone: "bg-blue-50 text-blue-800 border-blue-200",
  },
  {
    id: "chatterbox",
    title: "ChatterBox",
    category: "personal",
    domain: "Personal · Real-Time",
    subtitle: "Web & Mobile Real-Time Messaging App",
    description:
      "Cross-platform chat app for web (React 19, Vite 6) and mobile (React Native, Expo SDK 54) using Socket.IO v4.8, 6-digit email OTP verification, and Zustand.",
    longDescription:
      "ChatterBox is a real-time chat app running across web and mobile from a shared Node.js, Express 5, and MongoDB backend. It handles live online status, typing indicators, read receipts, and email OTP verification before issuing HTTP-only JWT sessions.",
    role: "Creator",
    highlights: [
      "Web (React 19) & Mobile (Expo SDK 54)",
      "Socket.IO presence, typing & read receipts",
      "6-digit Email OTP + HTTP-only JWT cookies",
    ],
    techStack: [
      "React 19",
      "React Native (Expo SDK 54)",
      "TypeScript",
      "Socket.IO 4.8",
      "Node.js & Express 5",
      "MongoDB",
      "Zustand",
      "Tailwind CSS",
    ],
    technicalDetails: [
      "Socket.IO v4.8 event relays for online presence, typing indicators, read receipts, and last-seen timestamps.",
      "Password hashing with bcryptjs, 6-digit Nodemailer email OTPs, and HTTP-only JWT cookies.",
      "Expo Router file-based navigation with Zustand and AsyncStorage caching on mobile.",
    ],
    liveUrl: "https://chatterbox-9aw1.onrender.com/",
    githubUrl: "https://github.com/Abhi552000/ChatApp",
    featured: true,
    badgeTone: "bg-teal-50 text-teal-800 border-teal-200",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Languages",
    iconName: "Code",
    skills: [
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "HTML5" },
      { name: "CSS3" },
    ],
  },
  {
    title: "Frontend",
    iconName: "Layers",
    skills: [
      { name: "ReactJS (18 & 19)" },
      { name: "Next.js 14+ (App Router & SSR)" },
      { name: "Redux Toolkit" },
      { name: "Zustand" },
      { name: "React Query" },
      { name: "Tailwind CSS" },
      { name: "Material UI" },
      { name: "Ant Design" },
      { name: "Highcharts" },
      { name: "Responsive Design" },
    ],
  },
  {
    title: "Backend & Data",
    iconName: "Server",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB & Mongoose" },
      { name: "REST APIs" },
      { name: "GraphQL" },
      { name: "Socket.IO" },
    ],
  },
  {
    title: "Architecture & Tools",
    iconName: "Cpu",
    skills: [
      { name: "Micro-Frontends (Module Federation)" },
      { name: "Nx & Turborepo Monorepos" },
      { name: "pnpm Workspaces" },
      { name: "Component-Driven Design" },
      { name: "Git & GitHub Actions (CI/CD)" },
      { name: "SonarQube" },
      { name: "Postman & JIRA" },
      { name: "Stripe" },
    ],
  },
];
