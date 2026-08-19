const SITE_CONFIG = {
  personal: {
    name: "Uday Dange",
    role: "Digital product development for websites, web apps, APIs, dashboards and ERPNext solutions.",
    location: "Pune, India",
    email: "udaydange.tech@gmail.com",
    phone: "8010012094",
    whatsapp: "918010012094",
    availability: "Available for Freelance Projects",
  },

  social: {
    github: null,
    linkedin: null,
    twitter: null,
    instagram: null,
  },

  seo: {
    title: "Uday Dange | Premium Digital Product Development",
    description: "Modern websites, powerful web applications and custom business solutions built for real-world needs.",
    url: "https://udaydange.dev/",
  },

  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Builds", href: "#services" },
    { label: "Stack", href: "#skills" },
    { label: "Work", href: "#projects" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],

  concepts: [
    { title: "Design", desc: "Interfaces shaped around clarity, motion and conversion without feeling generic." },
    { title: "Development", desc: "Frontend, backend and integrations built with maintainable engineering choices." },
    { title: "Technology", desc: "Modern stacks selected for performance, security and practical delivery." },
    { title: "Business", desc: "Digital products mapped to real workflows, users and operating needs." },
  ],

  services: [
    {
      icon: "layout",
      title: "Website Development",
      desc: "Premium business, portfolio, landing and e-commerce websites built to be fast, responsive and polished.",
      features: ["Modern UI", "Responsive layout", "SEO structure", "Performance focus"],
    },
    {
      icon: "layers",
      title: "Web Applications",
      desc: "Dashboards, portals, CRM-style tools and internal platforms that support daily business operations.",
      features: ["Authentication", "Role access", "API integration", "Scalable UI"],
    },
    {
      icon: "server",
      title: "Backend & APIs",
      desc: "Reliable backend services, REST APIs and integration layers for custom digital products.",
      features: ["Node.js", "NestJS", "Spring Boot", "Swagger docs"],
    },
    {
      icon: "briefcase",
      title: "Business Software",
      desc: "Custom systems for inventory, sales, customers, reporting and business process automation.",
      features: ["Custom workflows", "Reports", "Permissions", "Automation"],
    },
    {
      icon: "settings",
      title: "ERPNext & Frappe",
      desc: "ERPNext customization, Frappe app work, reports, print formats, permissions and deployment support.",
      features: ["Doctypes", "Print formats", "Reports", "Docker deployment"],
    },
    {
      icon: "chart",
      title: "Dashboards & Analytics",
      desc: "Data dashboards and reporting surfaces that help teams see the numbers that matter.",
      features: ["Power BI", "Admin dashboards", "Data views", "Business reports"],
    },
  ],

  techStack: {
    Frontend: [
      { name: "HTML", desc: "Semantic, accessible structure." },
      { name: "CSS", desc: "Responsive visual systems." },
      { name: "JavaScript", desc: "Interactive web experiences." },
      { name: "Angular", desc: "Structured frontend apps." },
      { name: "React", desc: "Component-driven interfaces." },
    ],
    Backend: [
      { name: "Node.js", desc: "Server-side JavaScript." },
      { name: "Express.js", desc: "Lightweight REST APIs." },
      { name: "NestJS", desc: "Scalable Node architecture." },
      { name: "Java", desc: "Reliable backend systems." },
      { name: "Spring Boot", desc: "Enterprise-grade APIs." },
    ],
    Database: [
      { name: "MongoDB", desc: "Flexible NoSQL storage." },
      { name: "MySQL", desc: "Production-ready RDBMS." },
      { name: "SQL", desc: "Structured relational data." },
    ],
    DevOps: [
      { name: "Docker", desc: "Consistent deployments." },
      { name: "Git", desc: "Version control." },
      { name: "Bitbucket", desc: "Repository collaboration." },
      { name: "Swagger", desc: "API documentation." },
    ],
    Business: [
      { name: "ERPNext", desc: "Open-source ERP platform." },
      { name: "Frappe", desc: "ERPNext app framework." },
      { name: "Power BI", desc: "Business intelligence reports." },
      { name: "REST APIs", desc: "Clean service contracts." },
    ],
  },

  heroBadges: ["Angular", "React", "Node.js", "NestJS", "Spring Boot", "MongoDB", "Docker", "ERPNext"],

  projects: [
    {
      id: "kusumvatika",
      name: "KusumVatika",
      category: "E-commerce",
      short: "A plant e-commerce platform for browsing and ordering plants online.",
      tech: ["React", "Node.js", "MongoDB", "Express.js"],
      url: null,
      github: null,
      case: {
        problem: "Plant sellers needed a simple, presentable way to list and sell plants online without relying on generic marketplaces.",
        solution: "Built a dedicated e-commerce platform with product browsing, categories and a clean checkout-ready structure.",
        technology: "React on the frontend with a Node.js and MongoDB backend, exposed through a REST API.",
        features: ["Product catalog and categories", "Responsive storefront UI", "Cart-ready product structure", "Admin-manageable product data"],
      },
    },
    {
      id: "agrismart-erp",
      name: "AgriSmart ERP",
      category: "ERP",
      short: "A business ERP solution covering CRM, sales and customer management workflows.",
      tech: ["ERPNext", "Frappe", "Docker", "Python"],
      url: null,
      github: null,
      case: {
        problem: "An agri-business needed CRM, sales and customer management unified in one system instead of scattered spreadsheets.",
        solution: "Customized ERPNext / Frappe with tailored doctypes, workflows and permissions for the business process.",
        technology: "ERPNext and Frappe, containerized with Docker for consistent deployment.",
        features: ["Custom CRM and sales workflows", "Customer management", "Custom fields and print formats", "Role-based permissions"],
      },
    },
    {
      id: "admin-dashboard",
      name: "Admin Dashboard",
      category: "Dashboard",
      short: "A management dashboard for tracking reports and business data at a glance.",
      tech: ["React", "Node.js", "REST APIs", "MongoDB"],
      url: null,
      github: null,
      case: {
        problem: "Business data was hard to review because it lived across disconnected sources with no central view.",
        solution: "Built a centralized admin dashboard that pulls key data into clear reports and visual summaries.",
        technology: "A React frontend consuming REST APIs backed by Node.js and MongoDB.",
        features: ["Data visualizations", "Role-based dashboard access", "Report generation", "Responsive admin layout"],
      },
    },
    {
      id: "agrichatbot",
      name: "AgriChatBot",
      category: "Web Development",
      short: "A React-based chatbot application built to assist with agriculture-related queries.",
      tech: ["React", "JavaScript", "Node.js"],
      url: null,
      github: null,
      case: {
        problem: "Users needed a fast, conversational way to get answers to common agriculture-related questions.",
        solution: "Developed a React-based chatbot interface with a Node.js service layer handling responses.",
        technology: "React on the frontend, Node.js powering the conversational logic and API layer.",
        features: ["Conversational chat UI", "Responsive design", "Modular question handling", "Clean component architecture"],
      },
    },
    {
      id: "developer-portfolio",
      name: "Developer Portfolio",
      category: "Web Development",
      short: "A custom developer portfolio designed as a premium interactive digital studio experience.",
      tech: ["HTML", "CSS", "JavaScript"],
      url: null,
      github: null,
      case: {
        problem: "Needed a professional, fast, animated portfolio that reflects real development skill instead of a generic template.",
        solution: "Designed and built a fully custom, responsive portfolio with a centralized configuration system.",
        technology: "Vanilla HTML, CSS and JavaScript with custom scroll, cursor and modal interactions.",
        features: ["Custom design system", "Cursor-reactive interactions", "Dark / light mode", "Centralized content config"],
      },
    },
  ],

  whyChooseMe: [
    { title: "Business First", desc: "We focus on the actual workflow, goal and user problem behind the build." },
    { title: "Modern Technology", desc: "We choose practical tools that support performance, maintainability and scale." },
    { title: "Responsive by Design", desc: "Every interface is planned for desktop, tablet and mobile from the start." },
    { title: "Security & Performance", desc: "Auth, APIs, data flow and loading behavior are treated as core product quality." },
    { title: "Clear Communication", desc: "Project decisions, tradeoffs and progress stay easy to understand." },
    { title: "Long-Term Support", desc: "The code and structure are built so future improvements remain realistic." },
  ],

  process: [
    { step: "01", title: "Discover", desc: "Understand the business, users and requirements." },
    { step: "02", title: "Plan", desc: "Map features, structure and delivery priorities." },
    { step: "03", title: "Design", desc: "Shape the interface, flow and visual direction." },
    { step: "04", title: "Build", desc: "Develop frontend, backend, data and integrations." },
    { step: "05", title: "Test", desc: "Check usability, responsiveness and functionality." },
    { step: "06", title: "Launch", desc: "Deploy and configure the production experience." },
    { step: "07", title: "Grow", desc: "Support updates, improvements and next features." },
  ],
};
