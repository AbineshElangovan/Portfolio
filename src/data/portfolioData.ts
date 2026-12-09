export interface SocialLink {
  id: string;
  name: string;
  handle: string;
  href: string;
  label: string;
}

export type SkillCategoryId =
  | 'all'
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'cloud'
  | 'tools';

export interface SkillNode {
  id: string;
  name: string;
  category: Exclude<SkillCategoryId, 'all'>;
  categoryLabel: string;
  tagline: string;
  description: string;
  badge?: 'PRODUCTION' | 'CORE' | 'CERTIFIED' | 'FRAMEWORK' | 'INFRASTRUCTURE';
  usedIn: string[];
  connections: string[];
  accent: 'gold' | 'platinum' | 'sand';
}

export interface ProjectCaseStudy {
  id: string;
  code: string;
  title: string;
  category: 'E-Commerce Platform' | 'Enterprise Portal' | 'Database Application' | string;
  presentationStyle: 'ultrawide-monitor' | 'dual-workstation' | 'architectural-tablet' | 'obsidian-kiosk';
  shortDescription: string;
  fullDescription: string;
  role: string;
  duration: string;
  techStack: string[];
  screenshots: {
    src: string;
    caption: string;
  }[];
  keyFeatures: string[];
  challenges: string[];
  solutions: string[];
  githubUrl?: string;
  liveUrl?: string;
  demoType: 'shopify' | 'ems' | 'ecommerce-react' | 'product-mgmt' | string;
}

export interface TimelineItem {
  id: string;
  kind: 'work' | 'internship' | 'workshop' | 'education';
  title: string;
  organization: string;
  location: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  projects: string[];
  technologies: string[];
  achievements: string[];
  image?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  validUntil?: string;
  credentialId?: string;
  image: string;
  highlights: string[];
}

export const PORTFOLIO_DATA = {
  identity: {
    firstName: 'Abinesh',
    lastName: 'Elangovan',
    fullName: 'Abinesh Elangovan',
    monogram: 'AE',
    primaryTitle: 'Full Stack Developer',
    roles: [
      'Full Stack Developer',
      'Shopify Developer',
      'Next.js & React Engineer',
      'Python & Backend Engineer',
    ],
    tagline:
      'Full Stack Developer skilled in frontend and backend development, Shopify integrations, and database management, with a focus on building scalable, efficient, and user-friendly web applications.',
    heroIntro:
      'At YSInnovation, I architect multi-store Shopify inventory engines, real-time webhook pipelines, and automated SKU workflows — turning complex commerce operations into fast, type-safe Next.js & PostgreSQL software.',
    location: 'Velayutham Palayam, Karur, Tamil Nadu, India',
    availability: 'Available for Opportunities • Ready to Join',
    email: 'e.abineshabi99@gmail.com',
    phone: '+91 7339121724',
    whatsappUrl: 'https://api.whatsapp.com/send?phone=7339121724',
    resumePath: '/resume.pdf',
    portrait: '/images/abinesh-portrait.jpg',
  },

  socials: [
    {
      id: 'github',
      name: 'GitHub',
      handle: '@AbineshElangovan',
      href: 'https://github.com/AbineshElangovan',
      label: 'Explore GitHub repositories',
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'abinesh-elangovan',
      href: 'https://www.linkedin.com/in/abinesh-elangovan-8535a7235/',
      label: 'Connect on LinkedIn',
    },
    {
      id: 'email',
      name: 'Email',
      handle: 'e.abineshabi99@gmail.com',
      href: 'mailto:e.abineshabi99@gmail.com',
      label: 'Send direct email',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      handle: '+91 7339121724',
      href: 'https://api.whatsapp.com/send?phone=7339121724',
      label: 'Chat on WhatsApp',
    },
  ] as SocialLink[],

  languages: ['Tamil', 'English'],

  softSkills: [
    'Time Conscious',
    'Adaptability',
    'Leadership',
    'Critical Thinking',
    'Problem Solving',
  ],

  about: {
    headline: 'Full Stack Developer skilled in frontend & backend development, Shopify integrations, and database management.',
    careerJourney:
      'As a Full Stack Developer at YSInnovation, Coimbatore, I engineer enterprise Shopify inventory systems, multi-store product synchronization engines, and high-performance web applications using Next.js, React.js, TypeScript, and the Shopify GraphQL Admin API.\n\nMy background spans end-to-end data architectures with Prisma ORM, PostgreSQL, and Neon DB, paired with AWS cloud deployments. Backed by intensive Python Full Stack training from QSpiders and an 8.22 CGPA B.E. in Computer Science & Engineering, I focus on software that is fast, type-safe, and business-critical.',
    philosophy:
      'Every millisecond of latency, every database transaction, and every user workflow reflects respect for the user. I favor scalable architectures, clean type contracts, and intuitive, robust web applications.',
    interests: [
      'Shopify Multi-Store Synchronization & GraphQL Admin API',
      'Full-Stack Next.js, React.js & TypeScript Applications',
      'Prisma ORM, PostgreSQL, Neon DB & SQLite Architectures',
      'AWS Cloud Services (Amplify, SES, IAM, S3, EC2) & Python Full Stack',
    ],
    technicalStrengths: [
      'Frontend: React.js, Next.js, TypeScript, JavaScript, HTML, CSS & Responsive UI',
      'Backend: REST APIs, Server-Side Logic, Authentication & Webhook Integrations',
      'Shopify: Shopify GraphQL & Admin API, Pre-Orders, Back-in-Stock & Automated SKU',
      'Database & ORM: PostgreSQL, Prisma ORM, Neon DB, Oracle SQL & SQLite',
      'Cloud & AWS: AWS Amplify, SES, IAM, S3, SQS, EC2, Elastic Beanstalk & Vercel',
      'Python & Backend Logic: Python OOP, Exception Handling, Data Structures & REST APIs',
    ],
    achievements: [
      'Full Stack Developer — YSInnovation, Coimbatore (Shopify, Next.js, GraphQL, Neon DB & AWS)',
      'Python Full Stack Intern — QSpiders (HTML, CSS, JS, Python, React, Django, Oracle SQL, REST API)',
      'B.E. Computer Science & Engineering — 8.22 CGPA (V.S.B Engineering College, Karur)',
      'Diploma in Paper Technology — 79.36% Distinction (Seshasayee Institute Of Technology, Trichy)',
    ],
  },

  skillCategories: [
    { id: 'frontend' as SkillCategoryId, label: 'Frontend Engineering' },
    { id: 'backend' as SkillCategoryId, label: 'Backend & Shopify' },
    { id: 'databases' as SkillCategoryId, label: 'Databases & ORM' },
    { id: 'cloud' as SkillCategoryId, label: 'Cloud & Infrastructure' },
    { id: 'tools' as SkillCategoryId, label: 'AI & Dev Tools' },
  ],

  // Core technical capabilities and engineering competencies
  skills: [
    // --- PILLAR 01: FRONTEND ENGINEERING ---
    {
      id: 'nextjs',
      name: 'Next.js',
      category: 'frontend',
      categoryLabel: 'Frontend Engineering',
      tagline: 'App Router & Production SSR',
      badge: 'PRODUCTION',
      description:
        'Primary framework for engineering high-performance storefronts, server-rendered portals, and responsive web applications at YSInnovation.',
      usedIn: ['Shopify Storefront', 'CoreLink EMS', 'Personal Portfolio'],
      connections: ['react', 'typescript', 'tailwind', 'prisma'],
      accent: 'gold',
    },
    {
      id: 'react',
      name: 'React.js',
      category: 'frontend',
      categoryLabel: 'Frontend Engineering',
      tagline: 'Component Architecture & Interactive UI',
      badge: 'PRODUCTION',
      description:
        'Building dynamic component hierarchies, custom hooks, and state management for scalable commercial web products.',
      usedIn: ['Shopify Storefront', 'CoreLink EMS', 'Interactive Web Portals'],
      connections: ['nextjs', 'typescript', 'javascript', 'tailwind'],
      accent: 'platinum',
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'frontend',
      categoryLabel: 'Frontend Engineering',
      tagline: 'Type-Safe Web Architecture',
      badge: 'PRODUCTION',
      description:
        'Strict type contracts shared across UI components, API endpoints, and database models to prevent runtime bugs.',
      usedIn: ['CoreLink EMS', 'Shopify Storefront', 'Personal Portfolio'],
      connections: ['nextjs', 'react', 'prisma', 'graphql'],
      accent: 'gold',
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'frontend',
      categoryLabel: 'Frontend Engineering',
      tagline: 'Utility Tokens & Fluid Layouts',
      badge: 'CORE',
      description:
        'Rapid, consistent design system implementation, responsive breakpoints, and modern clean aesthetics.',
      usedIn: ['CoreLink EMS', 'Shopify Storefront', 'Personal Portfolio'],
      connections: ['nextjs', 'react'],
      accent: 'platinum',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'frontend',
      categoryLabel: 'Frontend Engineering',
      tagline: 'Modern ES6+ Logic & DOM Scripting',
      badge: 'CORE',
      description:
        'Asynchronous data fetching, browser events, interactive widgets, and client-side logic.',
      usedIn: ['React & SQLite E-Commerce', 'Interactive Portals'],
      connections: ['react', 'htmlcss'],
      accent: 'sand',
    },
    {
      id: 'htmlcss',
      name: 'HTML5 & CSS3',
      category: 'frontend',
      categoryLabel: 'Frontend Engineering',
      tagline: 'Semantic Markup & Responsive Systems',
      badge: 'CORE',
      description:
        'Clean semantic HTML structures, modern CSS Grid/Flexbox layouts, and accessible cross-browser styling.',
      usedIn: ['React & SQLite E-Commerce', 'Personal Portfolio'],
      connections: ['javascript', 'tailwind'],
      accent: 'sand',
    },

    // --- PILLAR 02: BACKEND & SHOPIFY COMMERCE ---
    {
      id: 'shopify',
      name: 'Shopify Platform',
      category: 'backend',
      categoryLabel: 'Backend & Shopify',
      tagline: 'Storefronts, Sync & Commerce Engine',
      badge: 'PRODUCTION',
      description:
        'Production e-commerce development at YSInnovation: multi-store product and inventory synchronization, pre-orders, back-in-stock alerts, and automated SKU generation.',
      usedIn: ['Shopify Multi-Store Inventory Management'],
      connections: ['graphql', 'nextjs', 'postgresql', 'prisma'],
      accent: 'gold',
    },
    {
      id: 'graphql',
      name: 'GraphQL Admin API',
      category: 'backend',
      categoryLabel: 'Backend & Shopify',
      tagline: 'Storefront & Admin API Queries',
      badge: 'PRODUCTION',
      description:
        'Writing lean, strongly typed queries and mutations against Shopify APIs to optimize storefront load times and inventory operations.',
      usedIn: ['Shopify Multi-Store Inventory Management'],
      connections: ['shopify', 'nextjs', 'typescript'],
      accent: 'sand',
    },
    {
      id: 'python',
      name: 'Python (OOP)',
      category: 'backend',
      categoryLabel: 'Backend & Shopify',
      tagline: 'Object-Oriented Programming & Problem Solving',
      badge: 'CORE',
      description:
        'Python object-oriented programming for backend scripting, automation, diagnostic tools, and algorithmic problem solving.',
      usedIn: ['QSpiders Full Stack Training', 'Backend Diagnostics', 'Academic Systems'],
      connections: ['django', 'sql', 'restapi'],
      accent: 'gold',
    },
    {
      id: 'django',
      name: 'Django Framework',
      category: 'backend',
      categoryLabel: 'Backend & Shopify',
      tagline: 'Server-Side MVC & REST Architecture',
      badge: 'FRAMEWORK',
      description:
        'Python-based web framework development learned and implemented at QSpiders for server-side logic, routing, and ORM modeling.',
      usedIn: ['QSpiders Python Full Stack Internship'],
      connections: ['python', 'restapi', 'sql'],
      accent: 'platinum',
    },
    {
      id: 'restapi',
      name: 'RESTful APIs',
      category: 'backend',
      categoryLabel: 'Backend & Shopify',
      tagline: 'Endpoint Design & Webhook Pipelines',
      badge: 'CORE',
      description:
        'Designing and integrating HTTP REST APIs, Shopify webhooks, and asynchronous payload handlers for real-time inventory updates.',
      usedIn: ['Shopify Webhook Integrations', 'CoreLink EMS API'],
      connections: ['nextjs', 'python', 'shopify'],
      accent: 'sand',
    },

    // --- PILLAR 03: DATABASES & DATA PERSISTENCE ---
    {
      id: 'postgresql',
      name: 'PostgreSQL',
      category: 'databases',
      categoryLabel: 'Databases & ORM',
      tagline: 'Relational Schemas & ACID Transactions',
      badge: 'PRODUCTION',
      description:
        'Structured database design, relational joins, constraints, and data persistence for enterprise web applications at YSInnovation.',
      usedIn: ['Shopify Storefront Sync', 'CoreLink EMS'],
      connections: ['prisma', 'neondb', 'nextjs'],
      accent: 'gold',
    },
    {
      id: 'prisma',
      name: 'Prisma ORM',
      category: 'databases',
      categoryLabel: 'Databases & ORM',
      tagline: 'Type-Safe Data Access Layer',
      badge: 'PRODUCTION',
      description:
        'Declarative database schemas and type-safe query builders connecting Next.js server actions to PostgreSQL and Neon DB.',
      usedIn: ['Shopify Storefront', 'CoreLink EMS'],
      connections: ['postgresql', 'neondb', 'typescript', 'nextjs'],
      accent: 'platinum',
    },
    {
      id: 'neondb',
      name: 'Neon DB',
      category: 'databases',
      categoryLabel: 'Databases & ORM',
      tagline: 'Serverless Cloud PostgreSQL',
      badge: 'PRODUCTION',
      description:
        'Serverless PostgreSQL architecture utilized for scalable cloud databases, automated scaling, and branch-driven development workflows.',
      usedIn: ['Shopify Multi-Store Inventory Management'],
      connections: ['postgresql', 'prisma', 'nextjs'],
      accent: 'gold',
    },
    {
      id: 'sql',
      name: 'SQL (Oracle)',
      category: 'databases',
      categoryLabel: 'Databases & ORM',
      tagline: 'Relational Queries & IBM Certified',
      badge: 'CERTIFIED',
      description:
        'Complex relational querying, data normalization, joins, and table schema design certified by IBM.',
      usedIn: ['Enterprise Data Systems', 'QSpiders SQL Modules'],
      connections: ['postgresql', 'python'],
      accent: 'sand',
    },
    {
      id: 'sqlite',
      name: 'SQLite',
      category: 'databases',
      categoryLabel: 'Databases & ORM',
      tagline: 'Embedded Lightweight Databases',
      badge: 'CORE',
      description:
        'Local database storage and zero-configuration relational persistence for standalone applications and prototypes.',
      usedIn: ['React & SQLite E-Commerce Platform'],
      connections: ['sql', 'javascript'],
      accent: 'sand',
    },

    // --- PILLAR 04: CLOUD & INFRASTRUCTURE ---
    {
      id: 'aws',
      name: 'AWS Cloud Services',
      category: 'cloud',
      categoryLabel: 'Cloud & Infrastructure',
      tagline: 'Amplify, SES, IAM, S3 & EC2',
      badge: 'PRODUCTION',
      description:
        'Production cloud integration at YSInnovation using AWS Amplify, SES for notifications, IAM access controls, with working exposure to S3, SQS, and EC2.',
      usedIn: ['Shopify Multi-Store Inventory Management'],
      connections: ['nextjs', 'vercel', 'postgresql'],
      accent: 'gold',
    },
    {
      id: 'vercel',
      name: 'Vercel Platform',
      category: 'cloud',
      categoryLabel: 'Cloud & Infrastructure',
      tagline: 'Edge Deployment & Serverless CI/CD',
      badge: 'PRODUCTION',
      description:
        'Continuous integration, edge serverless runtime deployment, automated previews, and global performance optimization.',
      usedIn: ['Shopify Multi-Store Inventory Management', 'Personal Portfolio'],
      connections: ['nextjs', 'github'],
      accent: 'platinum',
    },
    {
      id: 'git',
      name: 'Git & GitHub',
      category: 'cloud',
      categoryLabel: 'Cloud & Infrastructure',
      tagline: 'Version Control & Team Collaboration',
      badge: 'CORE',
      description:
        'Branching strategies, pull request workflows, merge conflict resolution, and collaborative software delivery.',
      usedIn: ['All Production Repositories & Open Source'],
      connections: ['vercel', 'nextjs'],
      accent: 'sand',
    },

    // --- PILLAR 05: AI & DEVELOPER TOOLS ---
    {
      id: 'gemini',
      name: 'Google Gemini',
      category: 'tools',
      categoryLabel: 'AI & Dev Tools',
      tagline: 'Multimodal AI & Engineering Copilot',
      badge: 'PRODUCTION',
      description:
        'Leveraging Google Gemini models for rapid architecture design, debugging, multimodal asset workflows, and accelerated full-stack delivery.',
      usedIn: ['AI-Assisted Full Stack Development', 'Portfolio & UI Engineering'],
      connections: ['antigravity', 'cursor', 'nextjs'],
      accent: 'gold',
    },
    {
      id: 'antigravity',
      name: 'Antigravity',
      category: 'tools',
      categoryLabel: 'AI & Dev Tools',
      tagline: 'Agentic IDE & Autonomous Coding',
      badge: 'PRODUCTION',
      description:
        'Building, refactoring, and shipping full-stack web applications using Antigravity agentic workflows, automated verification, and multi-file orchestration.',
      usedIn: ['Full Stack Web Portals', 'Interactive 3D Portfolio'],
      connections: ['gemini', 'claude', 'nextjs'],
      accent: 'gold',
    },
    {
      id: 'claude',
      name: 'Claude',
      category: 'tools',
      categoryLabel: 'AI & Dev Tools',
      tagline: 'Deep Code Reasoning & Refactoring',
      badge: 'CORE',
      description:
        'Using Anthropic Claude for complex TypeScript architecture reviews, backend API logic, SQL query optimization, and clean code refactoring.',
      usedIn: ['Shopify Backend Logic', 'Prisma & PostgreSQL Queries'],
      connections: ['antigravity', 'cursor', 'typescript'],
      accent: 'platinum',
    },
    {
      id: 'cursor',
      name: 'Cursor',
      category: 'tools',
      categoryLabel: 'AI & Dev Tools',
      tagline: 'AI-Native Code Editor & Pair Programming',
      badge: 'PRODUCTION',
      description:
        'Daily AI-accelerated development in Cursor with multi-file context, inline diffs, and rapid TypeScript/Next.js feature iteration.',
      usedIn: ['YSInnovation Shopify Apps', 'Full Stack Development'],
      connections: ['antigravity', 'claude', 'gemini'],
      accent: 'sand',
    },
    {
      id: 'vscode',
      name: 'VS Code',
      category: 'tools',
      categoryLabel: 'AI & Dev Tools',
      tagline: 'Primary IDE, Debugging & Extensions',
      badge: 'CORE',
      description:
        'Core development environment for TypeScript, Next.js, Python, and Prisma workflows with integrated Git tooling and breakpoint debugging.',
      usedIn: ['YSInnovation Production Apps', 'Python Full Stack Projects'],
      connections: ['cursor', 'antigravity', 'git'],
      accent: 'platinum',
    },
    {
      id: 'postman',
      name: 'Postman',
      category: 'tools',
      categoryLabel: 'AI & Dev Tools',
      tagline: 'REST & GraphQL API Testing',
      badge: 'PRODUCTION',
      description:
        'Testing Shopify GraphQL Admin API mutations, inspecting webhook payloads, and validating REST API endpoints across development and staging.',
      usedIn: ['Shopify Webhook & GraphQL Pipelines', 'QSpiders REST APIs'],
      connections: ['graphql', 'restapi', 'shopify'],
      accent: 'gold',
    },
  ] as SkillNode[],

  projects: [
    {
      id: 'shopify-multi-store',
      code: 'PROJECT // 01',
      title: 'Shopify Multi-Store Inventory Management System',
      category: 'E-Commerce Platform',
      presentationStyle: 'ultrawide-monitor',
      shortDescription:
        'Developed a Shopify application with multi-store product and inventory synchronization, back-in-stock notifications, pre-orders, wishlist management, and automated SKU generation.',
      fullDescription:
        'Enterprise Shopify inventory management application engineered at YSInnovation supporting multi-store product and inventory synchronization across connected storefronts. Engineered with Next.js, TypeScript, Shopify GraphQL Admin API, Prisma ORM, PostgreSQL, Neon DB, AWS (Amplify, SES, IAM, S3, SQS, EC2), and Vercel.',
      role: 'Full Stack Developer (YSInnovation)',
      duration: 'June 2024 — Present',
      techStack: [
        'Next.js',
        'TypeScript',
        'Shopify GraphQL API',
        'Prisma ORM',
        'PostgreSQL',
        'Neon DB',
        'AWS',
        'Vercel',
      ],
      screenshots: [
        {
          src: '/images/shopify-4k.jpg',
          caption: 'Shopify Multi-Store Inventory Management — Sync, Pre-Orders & Webhooks',
        },
      ],
      keyFeatures: [
        'Multi-store product and inventory synchronization across connected Shopify stores',
        'Back-in-stock notifications and automated pre-order customer workflows',
        'Wishlist management and automated SKU generation algorithms',
        'Inventory replenishment logic to identify low-stock products and recommend restocking quantities',
        'Neon DB and PostgreSQL operations managed with type-safe Prisma ORM',
        'AWS cloud deployment (Amplify, SES, IAM, with S3, SQS, EC2 exposure)',
      ],
      challenges: [
        'Preventing inventory race conditions between high-concurrency checkouts and multi-store replenishment.',
      ],
      solutions: [
        'Implemented transactional Prisma sync handlers reacting to Shopify webhooks with automated restocking queues.',
      ],
      githubUrl: 'https://github.com/AbineshElangovan',
      demoType: 'shopify',
    },
    {
      id: 'product-management',
      code: 'PROJECT // 02',
      title: 'Product Management Application',
      category: 'Database Application',
      presentationStyle: 'dual-workstation',
      shortDescription:
        'Developed a product management application with product creation, editing, deletion, and database integration.',
      fullDescription:
        'A high-performance product management application engineered with Next.js, TypeScript, and SQLite. Features seamless CRUD operations (product creation, real-time editing, deletion), inventory controls, and embedded relational database integration.',
      role: 'Full Stack Developer',
      duration: '2024',
      techStack: ['Next.js', 'TypeScript', 'SQLite', 'Tailwind CSS'],
      screenshots: [
        {
          src: '/images/product-management-4k.jpg',
          caption: 'Product Management Application — SQLite Schema & Real-Time CRUD Operations',
        },
      ],
      keyFeatures: [
        'Dynamic product creation, editing, and deletion (full CRUD capabilities)',
        'Embedded SQLite database integration with ACID-compliant transactions',
        'Instant multi-attribute search and category catalog filtering',
        'Strict TypeScript type safety across forms, state, and database queries',
      ],
      challenges: [
        'Optimizing embedded SQLite relational query throughput and synchronized client state.',
      ],
      solutions: [
        'Implemented prepared SQL queries with memoized client state synchronization in Next.js.',
      ],
      githubUrl: 'https://github.com/AbineshElangovan',
      demoType: 'product-mgmt',
    },
    {
      id: 'employee-management',
      code: 'PROJECT // 03',
      title: 'Employee Management System',
      category: 'Enterprise Portal',
      presentationStyle: 'architectural-tablet',
      shortDescription:
        'Developed an employee management application to manage employee information and perform CRUD operations.',
      fullDescription:
        'A full-stack enterprise employee management application engineered with Next.js, Prisma ORM, and PostgreSQL. Features complete CRUD operations to manage employee records, department structures, and role permissions with strict data integrity.',
      role: 'Full Stack Developer',
      duration: '2024 — 2025',
      techStack: ['Next.js', 'TypeScript', 'Prisma ORM', 'PostgreSQL', 'Tailwind CSS'],
      screenshots: [
        {
          src: '/images/ems-4k.jpg',
          caption: 'Employee Management System — PostgreSQL CRUD & Department Directory',
        },
      ],
      keyFeatures: [
        'Comprehensive employee record management and CRUD operations',
        'Prisma ORM type-safe data access layer with PostgreSQL database',
        'Department directories, role assignments, and attendance logs',
        'Secure data validation and responsive enterprise dashboard',
      ],
      challenges: [
        'Ensuring secure authorization checks across server actions and client views.',
      ],
      solutions: [
        'Created shared capability guards reused between Next.js server actions and UI views.',
      ],
      githubUrl: 'https://github.com/AbineshElangovan',
      demoType: 'ems',
    },
    {
      id: 'python-keylogger',
      code: 'PROJECT // 04',
      title: 'Python Keylogger & Security Utility',
      category: 'Security Utility',
      presentationStyle: 'architectural-tablet',
      shortDescription:
        'Developed a Python cybersecurity monitoring utility with OS-level event listeners, local AES payload encryption, and secure network dispatch.',
      fullDescription:
        'An advanced keystroke logging and security analysis utility engineered in Python. Features low-overhead asynchronous event listeners via pynput, local cryptographic payload encryption using Fernet (symmetric AES), scheduled SMTP dispatch, and stealth daemon execution designed for system auditing and endpoint diagnostics.',
      role: 'Python & Security Developer',
      duration: '2023 — 2024',
      techStack: ['Python', 'pynput', 'Cryptography (AES)', 'Socket Programming', 'SMTP'],
      screenshots: [
        {
          src: '/images/keylogger-4k.jpg',
          caption: 'Python Keylogger — Event Hooking, AES Encryption & Live Telemetry',
        },
      ],
      keyFeatures: [
        'Low-overhead OS keyboard event hooking and asynchronous logging via pynput',
        'End-to-end symmetric payload encryption leveraging Fernet (AES-128/256)',
        'Scheduled multi-threaded SMTP email dispatch and secure socket streaming',
        'Stealth execution mode with low CPU footprint for diagnostic testing',
      ],
      challenges: [
        'Preventing thread blocking during high-speed typing bursts and secure payload transmission.',
      ],
      solutions: [
        'Engineered non-blocking consumer queues with buffered in-memory flushes and separate background daemon worker threads.',
      ],
      githubUrl: 'https://github.com/AbineshElangovan',
      demoType: 'keylogger',
    },
    {
      id: 'ecommerce-website',
      code: 'PROJECT // 05',
      title: 'E-Commerce Website',
      category: 'E-Commerce Platform',
      presentationStyle: 'obsidian-kiosk',
      shortDescription:
        'Developed a complete e-commerce website with product listings, shopping cart, and user-friendly shopping interfaces.',
      fullDescription:
        'A complete e-commerce website developed using React.js and REST APIs. Features dynamic product listings, category filtering, persistent shopping cart state, and an intuitive, user-friendly shopping interface.',
      role: 'Frontend & Full Stack Developer',
      duration: '2023 — 2024',
      techStack: ['React.js', 'REST API', 'JavaScript', 'HTML5', 'CSS3'],
      screenshots: [
        {
          src: '/images/ecommerce-4k.jpg',
          caption: 'E-Commerce Website — Dynamic Product Catalog & Shopping Cart',
        },
      ],
      keyFeatures: [
        'Dynamic product listings and instant search filtering',
        'Interactive shopping cart with live quantity and price calculations',
        'RESTful API integration for product catalogs, cart state, and checkout',
        'Responsive, accessible, user-friendly shopping interfaces with clean CSS3',
      ],
      challenges: [
        'Maintaining responsive cart state and seamless REST API payload validation.',
      ],
      solutions: [
        'Engineered custom React context hooks and robust REST API client handlers.',
      ],
      githubUrl: 'https://github.com/AbineshElangovan',
      demoType: 'ecommerce-react',
    },
  ] as ProjectCaseStudy[],

  timeline: [
    {
      id: 'ys-innovation',
      kind: 'work',
      title: 'Full Stack Developer',
      organization: 'YSInnovation, Coimbatore',
      location: 'Coimbatore, Tamil Nadu',
      duration: 'June 2024 – Present',
      summary:
        'Developed Shopify-based inventory management solutions using Next.js, React.js, TypeScript, and Shopify GraphQL Admin API. Built features including Pre-Orders, Back-in-Stock Notifications, Wishlist Management, and automated SKU generation.',
      responsibilities: [
        'Developed Shopify-based inventory management solutions using Next.js, React.js, TypeScript, and Shopify GraphQL Admin API',
        'Built features including Pre-Orders, Back-in-Stock Notifications, Wishlist Management, and automated SKU generation',
        'Implemented multi-store product and inventory synchronization across connected Shopify stores',
        'Developed inventory analysis and replenishment logic to identify low-stock products and recommend restocking quantities',
        'Managed database operations using Prisma ORM, PostgreSQL, and Neon DB',
        'Integrated Shopify webhooks and backend APIs to support automated workflows and real-time inventory updates',
        'Worked with AWS services including Amplify, SES, and IAM, with exposure to SQS, S3, EC2, and Elastic Beanstalk',
      ],
      projects: ['Shopify Multi-Store Inventory Management System'],
      technologies: [
        'Next.js',
        'React.js',
        'TypeScript',
        'Shopify GraphQL API',
        'Prisma ORM',
        'PostgreSQL',
        'Neon DB',
        'AWS (Amplify, SES, IAM, S3, EC2)',
      ],
      achievements: [
        'Deployed production multi-store Shopify synchronization system',
        'Integrated real-time webhooks and automated replenishment pipelines',
      ],
      image: '/images/shopify-4k.jpg',
    },
    {
      id: 'q-spiders',
      kind: 'internship',
      title: 'Python Full Stack Intern',
      organization: 'QSpiders',
      location: 'Tamil Nadu, India',
      duration: '1 Year',
      summary:
        'Completed a Python Full Stack internship at QSpiders, working with HTML, CSS, JavaScript, Python, React, Django, Oracle SQL, and REST API, building responsive web applications, developing backend logic, integrating API and performing debugging for real-time functionality.',
      responsibilities: [
        'Engineered responsive web applications with HTML, CSS, JavaScript, and React',
        'Developed backend logic, microservices, and REST API endpoints using Python and Django',
        'Designed and queried relational databases using Oracle SQL',
        'Integrated APIs and performed debugging for real-time application functionality',
      ],
      projects: ['Python Full Stack Web Systems', 'REST API Integrations'],
      technologies: ['Python', 'Django', 'React.js', 'JavaScript', 'Oracle SQL', 'REST API', 'HTML', 'CSS'],
      achievements: [
        'Completed intensive 1-year Python Full Stack curriculum with real-time web applications',
      ],
      image: '/images/qspiders-python-training-4k.jpg',
    },
    {
      id: 'vsb-be-cse',
      kind: 'education',
      title: 'B.E Computer Science and Engineering',
      organization: 'V.S.B Engineering College, Karur',
      location: 'Karur, Tamil Nadu',
      duration: '2022 to 2025',
      summary:
        'Bachelor of Engineering in Computer Science and Engineering with CGPA 8.22.',
      responsibilities: [
        'Comprehensive study of Computer Networks, Relational Databases, and Software Engineering',
        'Hands-on laboratory coursework in Object-Oriented Programming (Python) and SQL (Oracle)',
      ],
      projects: ['Product Management Application', 'Database System Architectures'],
      technologies: ['Computer Networks', 'Python', 'SQL (Oracle)', 'Data Structures'],
      achievements: ['Graduated with 8.22 CGPA distinction'],
      image: '/images/vsb-college-4k.jpg',
    },
    {
      id: 'seshasayee-diploma',
      kind: 'education',
      title: 'Diploma in Paper Technology',
      organization: 'Seshasayee Institute Of Technology (Autonomous), Trichy',
      location: 'Trichy, Tamil Nadu',
      duration: '2016 to 2019',
      summary:
        'DIPLOMA IN PAPER TECHNOLOGY completed with 79.36% distinction from autonomous institution.',
      responsibilities: [
        'Autonomous engineering curriculum focusing on applied paper technology and industrial processes',
        'Led capstone sustainability project on biodegradable alternatives',
      ],
      projects: ['Eco-Sustainable Paper Technology Project'],
      technologies: ['Paper Technology', 'Industrial Engineering', 'Applied Science'],
      achievements: ['Graduated with 79.36% distinction'],
      image: '/images/seshasayee-college-4k.jpg',
    },
  ] as TimelineItem[],

  educationSummary: [
    {
      degree: 'B.E Computer Science and Engineering',
      institution: 'V.S.B Engineering College, Karur',
      period: '2022 to 2025',
      score: 'CGPA: 8.22',
    },
    {
      degree: 'Diploma in Paper Technology',
      institution: 'Seshasayee Institute Of Technology (Autonomous), Trichy',
      period: '2016 to 2019',
      score: '79.36%',
    },
  ],

  // Professional certifications & accreditations:
  certificates: [
    {
      id: 'fortinet-fcp',
      title: 'Fortinet Certified Professional — Network Security (FCP FortiManager)',
      issuer: 'Fortinet Training Institute',
      date: 'April 26, 2025',
      validUntil: 'April 26, 2027',
      credentialId: '7866513099AE',
      image: '/images/f1.png',
      highlights: [
        'Enterprise network security policy orchestration with FortiManager',
        'Also certified in Fortinet Certified Associate (FCA) & Fundamentals (FCF)',
      ],
    },
    {
      id: 'cisco-networking',
      title: 'Networking Basics',
      issuer: 'Cisco Networking Academy',
      date: 'March 27, 2024',
      image: '/images/f2.png',
      highlights: [
        'IPv4/IPv6 addressing, routing fundamentals, and secure connectivity troubleshooting',
      ],
    },
    {
      id: 'ibm-sql',
      title: 'SQL and Relational Databases 101 (DB0101EN)',
      issuer: 'IBM / Cognitive Class',
      date: 'September 3, 2023',
      credentialId: '17559dc3adf24f6fac4e479af6547623',
      image: '/images/SQL.png',
      highlights: [
        'Relational database architecture, queries, foreign keys, and normalized schema design',
      ],
    },
    {
      id: 'great-learning-python',
      title: 'Python Fundamentals for Beginners',
      issuer: 'Great Learning Academy',
      date: 'September 2023',
      credentialId: 'QZAADSCH',
      image: '/images/Python.png',
      highlights: [
        'Object-oriented Python programming foundations and problem-solving structures',
      ],
    },
  ] as CertificateItem[],
};
