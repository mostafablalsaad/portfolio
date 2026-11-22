export const navLinks = [
  {
    id: 1,
    name: "Home",
    href: "#home",
  },
  {
    id: 2,
    name: "About",
    href: "#about",
  },
  {
    id: 3,
    name: "Skills",
    href: "#skills",
  },
  {
    id: 4,
    name: "Work",
    href: "#work",
  },
  {
    id: 5,
    name: "Contact",
    href: "#contact",
  },
];

export const clientReviews = [
  {
    id: 1,
    name: "Engineering Manager",
    position: "VALEO",
    img: "assets/review1.png",
    review:
      "Mostafa has been an exceptional Full Stack Engineer. His work on CoreALM, an internal task management system using Node.js, Express, and SQL, demonstrates his technical expertise and attention to detail. He significantly improved workflow visibility and productivity across departments.",
  },
  {
    id: 2,
    name: "Team Lead",
    position: "VALEO",
    img: "assets/review2.png",
    review:
      "Mostafa's Model-Based Design skills are impressive. He led development of Automatic Emergency Braking (AEB) using MATLAB/Simulink and TargetLink, ensuring compliance with ISO 26262 functional safety standards. His MIL/SIL validation work was exceptional.",
  },
  {
    id: 3,
    name: "Engineering Manager",
    position: "ELARABY Group",
    img: "assets/review3.png",
    review:
      "Mostafa's embedded software development skills are outstanding. He developed firmware for smart coffee makers using C/C++ on STM32 microcontrollers, implementing real-time control logic and optimizing code performance for efficient power management.",
  },
  {
    id: 4,
    name: "Project Manager",
    position: "VALEO",
    img: "assets/review4.png",
    review:
      "Mostafa's automation of build and deployment pipelines using Docker and GitLab CI/CD significantly improved our development workflow. His RESTful API development and scalable database design skills are commendable.",
  },
];

export const myProjects = [
  {
    title: "Gadobo.com – Flight & Hotel Booking Platform",
    desc: "Owner-built flight and hotel booking platform built with Next.js and Node.js on AWS, with DynamoDB as the primary datastore.",
    subdesc:
      "Features Stripe multi-currency payments, hotel bidding logic, real-time Socket.IO notifications, and multilingual content in 7 languages including Arabic RTL.",
    href: "https://gadobo.com",
    texture: "/textures/project/project1.mp4",
    logo: "/assets/project-logo3.png",
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: "/assets/spotlight3.png",
    tags: [
      { id: 1, name: "Next.js", path: "/assets/Next.js.png" },
      { id: 2, name: "Node.js", path: "/assets/Node.js.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
  {
    title: "CareerPilot – AI Career Platform",
    desc: "AI-powered career platform featuring LLM-driven CV-to-job matching and interview simulation.",
    subdesc:
      "Built with a FastAPI backend and a React frontend, using large language models to match candidate CVs to job descriptions and run realistic mock interviews.",
    href: "https://github.com/mostafablalsaad",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/project-logo4.png",
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: "/assets/spotlight4.png",
    tags: [
      { id: 1, name: "React", path: "/assets/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
  {
    title: "Recipe Generator & Meal Planner",
    desc: "Developed a comprehensive recipe generation and meal planning application using Node.js, React, and PostgreSQL. The system generates personalized recipes from ingredient input using Gemini Studio API integration.",
    subdesc:
      "Implemented recipe saving and retrieval functionality with dynamic content rendering. Built responsive user interface with React and designed scalable database architecture using PostgreSQL. Integrated external API for recipe generation and implemented user authentication system.",
    href: "https://github.com/mostafablalsaad/Recipe-planner",
    texture: "/textures/project/project1.mp4",
    logo: "/assets/project-logo1.png",
    logoStyle: {
      backgroundColor: "#0B4F6C",
      border: "0.2px solid #145A7A",
      boxShadow: "0px 0px 60px 0px #0B4F6C4D",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      {
        id: 1,
        name: "Node.js",
        path: "/assets/Node.js.png",
      },
      {
        id: 2,
        name: "React",
        path: "/assets/react.svg",
      },
      {
        id: 3,
        name: "PostgreSQL",
        path: "/assets/PostgresSQL.png",
      },
      {
        id: 4,
        name: "Gemini API",
        path: "/assets/Express.png",
      },
    ],
  },
  {
    title: "Task Manager Application",
    desc: "Built a comprehensive task management application with authentication and RESTful backend architecture. Features include user registration, task creation, assignment, and progress tracking with real-time updates.",
    subdesc:
      "Developed responsive frontend using React with modern UI components and state management. Built scalable backend API using Node.js and Express with MongoDB for data persistence. Containerized the application using Docker and deployed on Vercel for production scalability.",
    href: "https://github.com/mostafablalsaad/TaskManger",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/project-logo2.png",
    logoStyle: {
      backgroundColor: "#7C3AED",
      border: "0.2px solid #8B5CF6",
      boxShadow: "0px 0px 60px 0px #7C3AED4D",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      {
        id: 1,
        name: "React",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "Node.js",
        path: "/assets/Node.js.png",
      },
      {
        id: 3,
        name: "MongoDB",
        path: "/assets/MongoDB.png",
      },
      {
        id: 4,
        name: "Docker",
        path: "/assets/Express.png",
      },
      {
        id: 5,
        name: "Vercel",
        path: "/assets/typescript.png",
      },
    ],
  },

{
    title: "NexusCore-Solutions",
    desc: "Build a full stack project for a SW company that's an embedded solutions provider.",
    subdesc:
      "Developed responsive frontend using React with modern UI components and state management. Built scalable backend API using Node.js and Express with MongoDB for data persistence. Containerized the application using Docker and deployed on Vercel for production scalability.",
    href: "https://nexus-core-solutions-ybki.vercel.app/",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/NC.png",
    logoStyle: {
      backgroundColor: "#879b86ff",
      border: "0.2px solid #8B5CF6",
      boxShadow: "0px 0px 60px 0px #7C3AED4D",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      {
        id: 1,
        name: "React",
        path: "/assets/react.svg",
      },
      {
        id: 2,
        name: "Node.js",
        path: "/assets/Node.js.png",
      },
      {
        id: 3,
        name: "MongoDB",
        path: "/assets/MongoDB.png",
      },
      {
        id: 4,
        name: "Docker",
        path: "/assets/Express.png",
      },
      {
        id: 5,
        name: "Vercel",
        path: "/assets/typescript.png",
      },
    ],
  },

];

export const calculateSizes = (isSmall, isMobile, isTablet) => {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall
      ? [4, -5, 0]
      : isMobile
      ? [5, -5, 0]
      : isTablet
      ? [5, -5, 0]
      : [9, -5.5, 0],
    reactLogoPosition: isSmall
      ? [3, 4, 0]
      : isMobile
      ? [5, 1, 0]
      : isTablet
      ? [5, 4, 0]
      : [12, 2, 0],
    ringPosition: isSmall
      ? [-5, 7, 0]
      : isMobile
      ? [-10, 10, 0]
      : isTablet
      ? [-12, 10, 0]
      : [-24, 3, 0],
    targetPosition: isSmall
      ? [-5, -10, -10]
      : isMobile
      ? [-9, -10, -10]
      : isTablet
      ? [-11, -7, -10]
      : [-13, -13, -10],
  };
};

export const workExperiences = [
  {
    id: 1,
    name: "PwC ETIC",
    pos: "Senior Full Stack Engineer",
    duration: "Apr 2026 - Present",
    title:
      "Building an enterprise huddle and team-alignment platform serving 50,000+ users, live-streaming sessions and surfacing tickets, KPIs and plans in one view. Architected the frontend as a React micro-frontend npm package embedded by multiple host apps, implemented enterprise SSO (SAML 2.0 / OpenID Connect) with silent refresh-token rotation, and built NestJS (TypeScript) services exposing a shared REST and GraphQL contract. Designed a runtime configuration layer so new multi-tenant, white-label clients onboard with no code changes.",
    icon: "/assets/pwc.png",
    animation: "victory",
  },
  {
    id: 2,
    name: "Valeo",
    pos: "Full Stack Engineer",
    duration: "2025 - 2026",
    title:
      "Developed CoreALM, an internal task and lifecycle management platform (Node.js, Express, SQL), improving workflow visibility across teams. Designed RESTful APIs on a normalized relational schema, automated build and deployment with Docker and GitLab CI/CD, and delivered internal web solutions used by 20,000+ users globally in Agile/Scrum sprints.",
    icon: "/assets/Valeo-Logo.png",
    animation: "clapping",
  },
  {
    id: 3,
    name: "Valeo",
    pos: "Model-Based Design Engineer",
    duration: "2022 - 2024",
    title:
      "Led development of the Automatic Emergency Braking (AEB) feature using MATLAB/Simulink and TargetLink, from model design to auto-generated production code. Performed MIL/SIL verification reaching 100% execution, 96% condition/decision and 83% MC/DC coverage, integrated components within AUTOSAR, and ensured ISO 26262 compliance with full requirements-to-test traceability.",
    icon: "/assets/Valeo-Logo.png",
    animation: "clapping",
  },
  {
    id: 4,
    name: "Elaraby Group",
    pos: "Embedded Software Engineer",
    duration: "2021 - 2022",
    title:
      "Developed C/C++ firmware on STM32 microcontrollers for smart coffee makers, covering real-time control logic and the user interface, and optimized firmware for lower power consumption and leaner memory/CPU usage on resource-constrained hardware.",
    icon: "/assets/elaraby-group.png",
    animation: "victory",
  },
];

export const contactInfo = {
  phone: "+20-1063698866",
  email: "mostafa.b.saad@gmail.com",
  location: "Cairo, Egypt",
  github: "https://github.com/mostafablalsaad",
  linkedin: "https://linkedin.com/in/mostafa-belal-676960199/",
  whatsapp: "+20-1063698866",
};

export const skills = [
  {
    category: "Languages",
    technologies: [
      "TypeScript",
      "JavaScript (ES6+)",
      "SQL",
      "C#",
      "C/C++",
      "Python",
      "MATLAB",
    ],
  },
  {
    category: "Frontend",
    technologies: [
      "React",
      "Next.js",
      "Micro-Frontends",
      "npm Component Packages",
      "CSS Modules",
      "HTML5",
      "Responsive UI",
    ],
  },
  {
    category: "Backend",
    technologies: [
      "NestJS",
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "GraphQL",
      ".NET",
      "FastAPI",
      "Clean Architecture",
      "Microservices",
      "BFF",
    ],
  },
  {
    category: "Auth & Security",
    technologies: ["SSO", "SAML 2.0", "OAuth 2.0", "OpenID Connect", "JWT", "RBAC"],
  },
  {
    category: "Databases",
    technologies: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "DynamoDB",
      "Redis",
      "Schema Design",
      "Query Optimization",
    ],
  },
  {
    category: "DevOps & Cloud",
    technologies: [
      "Docker",
      "GitLab CI/CD",
      "Git",
      "AWS (EC2, S3, IAM)",
      "Nginx",
      "Linux",
      "SonarQube",
    ],
  },
  {
    category: "Practices",
    technologies: [
      "Agile / Scrum",
      "Multi-Tenant Design",
      "SOLID",
      "Code Review",
      "Unit & Integration Testing",
      "System Design",
    ],
  },
  {
    category: "Automotive / Embedded",
    technologies: [
      "MATLAB/Simulink",
      "TargetLink",
      "AUTOSAR",
      "ISO 26262",
      "MIL/SIL Testing",
      "STM32",
      "Firmware",
    ],
  },
];
