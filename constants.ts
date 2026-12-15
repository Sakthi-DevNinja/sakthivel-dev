
import { SystemWork, ExperienceItem, CapabilityGroup, Product } from './types';

export const PERSON_NAME = "Sakthivel S";
export const HEADLINE = "Full Stack Developer | Frontend & UI/UX Engineer | JavaScript, React, PHP, MySQL, REST APIs | Figma | 3.7 Years in ERP & SaaS Products";

export const ABOUT_TEXT = `I am a Full Stack Developer with a strong UI/UX and frontend focus, and 3 years 8 months of experience building real-world ERP and SaaS products. I design it, and I build it — from the first layout sketch to production interfaces, backed by clean APIs and optimized SQL.

At EssEmm Technologies, a product-based company in Coimbatore, I worked on an enterprise ERP platform used by 25+ companies for presales, service management, reporting and internal workflows. I was the only UI developer on the team, and I grew from UI/UX into full stack development — designing every screen and building most of the tools I worked on end to end.

I enjoy turning messy manual processes (phone calls, chats, paper and spreadsheets) into simple, reliable web apps. Right now I am strengthening my skills in React, TypeScript and system design, and I am open to Full Stack, Frontend and UI/UX developer roles.`;

export const HOW_I_WORK = [
  "I start by understanding the business workflow and the people who will use the screen every day.",
  "I sketch the layout first, build the structure in HTML, then style and refine it with the team through review rounds. The B2B app revamp and Mirabella I designed in Figma first.",
  "I prefer practical, maintainable solutions over theoretical complexity — what works in production matters most.",
  "I work closely with stakeholders and team members, ship in small steps and improve based on real feedback.",
  "I value clean code, clear structure and long-term stability in product environments."
];


export const TECHNICAL_CAPABILITIES = [
  {
    category: "Frontend Engineering",
    skills: [
      "HTML5, CSS3, JavaScript (ES6+)",
      "jQuery, AJAX, jQuery Templates",
      "React.js, TypeScript (learning)",
      "Bootstrap, Tailwind CSS",
      "Responsive, mobile-first design and PWA"
    ]
  },
  {
    category: "Backend & Data",
    skills: [
      "PHP (MVC architecture)",
      "MySQL — dynamic queries and optimization",
      "RESTful APIs with JSON responses",
      "Server-side validation and session management",
      "Third-party API integration (SMS, OTP, notifications)"
    ]
  },
  {
    category: "UI/UX Design",
    skills: [
      "Figma, Adobe XD",
      "Design → production code",
      "Dashboards and data-heavy interfaces",
      "Mobile-first apps for field teams",
      "UI revamps of legacy systems"
    ]
  },
  {
    category: "Product & ERP Systems",
    skills: [
      "ERP module development",
      "Ticketing and service workflows",
      "Dashboards, reports and analytics",
      "Role-based access and verification flows",
      "Git and version control"
    ]
  }
];


export const SYSTEM_THINKING_TEXT = `I approach system design by first understanding data flow, user roles and operational constraints. I build modules on a clear MVC structure — controllers, validated inputs, dynamic queries and JSON APIs — so they are easy to extend, debug and maintain. I pay special attention to permissions, data accuracy, performance and long-term usability, so teams can confidently use and evolve the system over time.`;

export const INTERNAL_TOOLS_PHILOSOPHY_TEXT = `
Internal tools are used every day by operations, sales and support teams, so reliability and clarity are critical.
I focus on tools that reduce friction, replace manual follow-ups and simplify day-to-day work instead of adding complexity.
I prioritize usability, consistency and long-term stability over visual noise or short-term design trends.
`;


export const KEY_STRENGTHS = [
  "Apps and dashboards built on top of existing ERP modules",
  "UI/UX design and pixel-perfect implementation",
  "Custom dashboards and reports for existing ERP modules",
  "Ticketing, service management and presales workflows",
  "Secure OTP-based customer verification flows",
  "Mobile-first web apps and PWAs for field teams"
];

export const CONFIDENTIAL_NOTICE = "Most of the work shown here was built for B2B clients of a product-based company. Due to client confidentiality, internal product names, screenshots and source code are not shared publicly.";

// Product Lab: products and client builds I design and build on my own.
export const PRODUCTS: Product[] = [
  {
    // My own product. Name and details stay private until launch: keep this tile vague on purpose.
    id: "unnamed",
    name: "Unnamed project",
    tagline: "Something new I am building on my own.",
    organization: "My own product",
    status: "Under Wraps",
    teaser: true,
    aiAssisted: true,
    description:
      "Designed and built end to end by me. What it is, the name and the screens stay under wraps until launch.",
    problemStatement: "",
    features: [],
    developerContribution: "",
    techStack: [],
    isConfidential: true,
  },
  {
    id: "district-38",
    name: "District 38 Motor Gear",
    tagline: "An online store for a motorcycle gear dealer in Trichy.",
    organization: "Client project · District 38 Motor Gear, Trichy",
    status: "Launching Soon",
    purpose:
      "District 38 is an authorised dealer for motorcycle helmets, riding gear and bike accessories in Trichy. The store wanted to sell online across India while keeping what riders trust in the shop: genuine stock, the right size and quick help.",
    description:
      "A complete online store for a motorcycle gear dealer: catalogue, filters, product pages, cart and payments. Designed and built by me, end to end.",
    problemStatement:
      "Riders choose helmets and jackets on fit and safety, so most sales happened in the store. Customers asked about sizes, stock and certification over calls and WhatsApp, and there was no single place online to see the full range, the brands and the offers.",
    solutionStatement:
      "I designed and built a full online store. Products are organised by category and brand, with filters for what riders actually search by. Each product page shows the safety certification, sizes and colours, stock and delivery speed up front, and checkout takes UPI, cards, net banking and wallets.",
    impactStatement:
      "The store is in final testing and launches soon. Until then, the demo runs with sample data.",
    scope: [
      "UI/UX design for every page, on desktop and mobile",
      "Home page with a hero slider, shop-by-category and shop-by-brand sections, and a store film",
      "Shop page with filters for category, brand, price, in stock and on sale, plus sorting",
      "Product pages with image zoom, size and colour options, certification badges and a delivery check by pincode",
      "Cart, wishlist, Buy now and checkout with Razorpay payments",
      "Backend APIs for products, cart and orders, built with NestJS and PostgreSQL",
      "Admin for managing products and orders",
      "SEO basics: a title and description for every page and clean product URLs",
      "Installable web app and a WhatsApp chat button for quick help",
    ],
    features: [
      "Shop by category and by brand",
      "Filters and sorting across the full catalogue",
      "Size and colour options on each product",
      "Delivery speed and store pickup check by pincode",
      "UPI, cards, net banking and wallets through Razorpay",
    ],
    developerContribution:
      "I did the whole project on my own: the UI/UX design, the frontend, the backend APIs, the payment integration and the admin. It is an AI-assisted project: I used AI coding tools to speed up the build, and I planned, reviewed, tested and shipped every part myself.",
    techStack: ["React", "TypeScript", "Vite", "NestJS", "PostgreSQL", "REST APIs", "Razorpay", "PWA"],
    aiAssisted: true,
    liveLink: "https://d38.iamsakthi.in",
    liveLabel: "View demo",
    isConfidential: false,
  },
];

export const SYSTEMS: SystemWork[] = [
  {
    id: "ticket-management",
    name: "Ticket Management & Support System",
    objective: "Replace scattered chat messages, forms and spreadsheets with one system where customer issues are raised, tracked and resolved.",
    role: "Full Stack Developer (UI/UX + Backend)",
    contribution:
      "Built on top of the existing ERP service module, on its own server. I designed all the screens and built most of the module. Customers raise tickets from a simple form; the support team works on them in list and Kanban views with advanced filters, inline quick edits, activity logs, attachments (voice, video, images) and printable reports.",
    features: [
      "Customer ticket-raising screen with request types and attachments",
      "List and Kanban views with advanced filters",
      "Inline quick edits for engineer, status and priority",
      "Activity logs for every change",
      "Instant notifications for new and closed tickets",
      "Printable reports and dashboards"
    ],
    impact: "Tickets are created automatically and nothing gets missed — no more manual tracking in chats and spreadsheets.",
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "REST APIs", "HTML", "CSS"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "time-tracking",
    name: "Time Tracking & Analytics Module",
    objective: "Track and analyze the time spent by each person across tickets, services and projects.",
    role: "Full Stack Developer (UI/UX + Backend)",
    contribution:
      "Designed and built the time analyzer — every handled ticket's time flows into reports. Every activity is logged with time, and managers can drill down by person, customer, ticket and date, compare against budgets and export reports for daily reviews.",
    features: [
      "Activity-level time logs",
      "Drill-down by person, customer and ticket",
      "Budget vs actual comparison",
      "Daily work reports for managers",
      "Exportable reports"
    ],
    impact: "Teams use it for daily work reports instead of writing them by hand.",
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "HTML", "CSS"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "in-ticket-chat",
    name: "In-Ticket Chat Module",
    objective: "Move follow-up conversations from outside messaging apps into each ticket, so the full history stays in one place.",
    role: "Full Stack Developer (UI/UX + Backend)",
    contribution:
      "Added conversations to each ticket, inspired by Telegram. I designed and built the chat interface for internal and customer conversations — modern messaging UI with message bubbles, grouping by sender and live updates without page reload.",
    features: [
      "Reply, edit (with edit history) and delete",
      "Internal and customer conversation threads",
      "New messages appear without reload (polling)",
      "Quick actions recorded as activities",
      "Chat locks automatically when the ticket is closed",
      "Notification with a direct link to the ticket"
    ],
    impact: "All ticket communication is now searchable and auditable in one place.",
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "HTML", "CSS"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "field-service-app",
    name: "Field Service Mobile Web App",
    objective: "Help field technicians manage and complete service jobs from their phones.",
    role: "UI/UX Developer (all screens) · ~60% of backend integration",
    contribution:
      "Built on top of the existing ERP service module. I designed the complete mobile-first interface and did most of the backend integration — service dashboard, job execution flow, checklists, visit reports, expenses and secure job closing.",
    features: [
      "Service dashboard with status tabs (Open, In-Progress, Closed)",
      "GPS check-in at job start and completion",
      "Mandatory technician checklists",
      "Visit reports with file uploads",
      "Expense tracking with documents",
      "OTP-based job closing with customer feedback and rating"
    ],
    impact: "Used by field technicians at client companies — less paperwork and verifiable job closures.",
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "HTML", "CSS"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "service-agreement-dashboard",
    name: "Service Agreement & Visit Tracking Dashboard",
    objective: "Connect service agreements with planned visits so no scheduled service is missed.",
    role: "Full Stack Developer (UI/UX + Backend)",
    contribution:
      "A custom dashboard for the existing contract module, which I designed and built: an agreement with N visits automatically creates upcoming service tickets. Teams can view agreements by type, see the service list per agreement and plan upcoming visits into the schedule.",
    features: [
      "Auto-created service tickets from agreements",
      "Dashboard by agreement type",
      "Per-agreement service list with copy and print",
      "Plan upcoming services into the schedule",
      "Links sales, service and the field app"
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "HTML", "CSS"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "lead-follow-up-dashboard",
    name: "Lead Follow-up & Call Tracking Dashboard",
    objective: "Give the sales team one place to track leads, calls and follow-ups.",
    role: "Full Stack Developer (UI/UX + Backend)",
    contribution:
      "A custom dashboard for the existing telecalling module, which I designed and built: lead stage counters and pipeline, activity logging and scheduling per lead, bulk Excel import with preview and export to Excel.",
    features: [
      "Lead stage counters and pipeline view",
      "Call and activity logging per lead",
      "Follow-up scheduling",
      "Bulk Excel import with preview",
      "Export to Excel"
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "HTML", "CSS"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "customer-verification",
    name: "Customer Verification System",
    objective: "Make sure customer and supplier data is accurate and verified before it is used.",
    role: "Full Stack Developer (all screens) · backend shared with the team",
    contribution:
      "I designed and built all the screens, and shared the backend work with the team. The flow: the customer gets an SMS link (encrypted, time-limited), reviews prefilled details, completes missing data, uploads documents, verifies mobile and email by OTP and submits — the record is then marked as verified.",
    features: [
      "Encrypted, expiring verification links",
      "Prefilled data review",
      "Document upload",
      "OTP verification for mobile and email",
      "Automatic status update after submission"
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "SMS/OTP APIs"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "management-dashboards",
    name: "Management Analytics Dashboards",
    objective: "Give management a clear, real-time view of the business.",
    role: "Full Stack Developer (all screens) · logic shared with the team",
    contribution:
      "Designed and built all the dashboard screens, and shared the logic work with the team — dashboards for finance (receivables and payables), business development funnel and targets, pipeline Kanban, projects, maintenance contracts and team activity, along with inventory insights and a custom report builder.",
    features: [
      "Finance and receivables/payables views",
      "Sales funnel, targets and pipeline Kanban",
      "Project and contract tracking",
      "Team activity dashboards",
      "Custom report builder with export"
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "AJAX", "Charts", "HTML", "CSS"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "b2b-order-app",
    name: "B2B Order Taking App – UI Revamp (PWA)",
    objective: "Modernize a B2B ordering app used by distributors and dealers.",
    role: "UI/UX Developer · integration",
    contribution:
      "Redesigned the complete UI in Figma and handled the integration without changing the existing functionality, and added upgrades like PWA support. Orders placed in the app flow directly into the ERP as sales orders.",
    features: [
      "Complete UI revamp",
      "Installable PWA",
      "Customer signup and OTP login",
      "Product catalogue and ordering",
      "Orders synced to the ERP"
    ],
    technologies: ["HTML", "CSS", "JavaScript", "jQuery", "PWA", "PHP"],
    note: "This is a B2B product. Due to client confidentiality, source code and screenshots are not shared."
  },
  {
    id: "restaurant-website",
    name: "Restaurant Website & Menu Management System",
    link: "https://saporitosonline.com/",
    objective: "Give a US restaurant a fast, modern website that stays in sync with its menu admin.",
    role: "Full Stack Developer",
    contribution:
      "Designed and built every screen of the website, including its backend AJAX handlers. For the menu management admin, I recreated the legacy UI and did the backend integration and the rebranding; a senior developer handled the core logic. Menus, daily specials and coupons are managed in the admin and appear live on the website.",
    features: [
      "Responsive website for desktop and mobile",
      "Menu, specials and coupons synced live from the admin",
      "Online ordering call-to-action flow",
      "Menu admin with image upload and drag-and-drop ordering",
      "Printable specials (PDF)",
      "SEO-friendly structure"
    ],
    impact: "Lighthouse scores: 97 Performance, 93 Accessibility, 100 Best Practices, 100 SEO.",
    technologies: ["PHP", "MySQL", "JavaScript", "jQuery", "jQuery Templates", "HTML", "CSS"]
  },
  {
    id: "mirabella-ministry",
    name: "Mirabella Ministry – Community PWA",
    link: "https://mirabellaapp.org/",
    objective: "Give a ministry its own digital platform to share content and engage its community.",
    role: "Project Owner & Full Stack Developer",
    contribution:
      "Designed and built the complete app — every screen (24+) designed in Figma, plus the UI/UX, routing, frontend and backend — as an installable PWA. A senior developer built the authentication.",
    features: [
      "OTP login and session-based access",
      "Songs and lyrics in Tamil and English",
      "Events and announcements",
      "Prayer requests",
      "Store and donations",
      "Installable PWA for mobile and desktop"
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "PWA"]
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "EssEmm Technologies",
    location: "Coimbatore, India",
    department: "Core Engineering",
    roles: [
      {
        title: "UI/UX Developer",
        duration: "Jan 2024 – Sep 2026",
        description: "Worked on an enterprise ERP platform used by 25+ companies, as the only UI developer on the team. On the core ERP, I made design updates and responsive fixes that follow the existing design. My main work was building focused apps and dashboards on top of existing ERP modules — I designed every screen and built most of them end to end.",
        highlights: [
          "Designed the screens for every project listed here — from pencil sketch to HTML structure, styling and team reviews — and built the frontend and most of the PHP MVC APIs and MySQL logic.",
          "Designed a field service mobile app on top of the existing ERP service module, so technicians can see their assigned service tickets and log time from their phones.",
          "Reused that service workflow to build a ticket management system on its own server — customers raise tickets, a ticket analyzer, time reports and a Telegram-style chat inside each ticket.",
          "Designed and built custom dashboards for existing modules: service contracts, telecalling and management reports.",
          "Designed and built all the screens of a customer verification system, sharing the backend work with the team.",
          "Redesigned a B2B ordering app in Figma without changing its functionality, and added upgrades such as PWA support.",
          "Worked closely with the team lead and stakeholders to turn business requirements into production features."
        ]
      },
      {
        title: "Junior Developer",
        duration: "Jan 2023 – Jan 2024",
        highlights: [
          "Built responsive web pages and UI components with HTML5, CSS3, JavaScript and jQuery.",
          "Implemented AJAX-based features and integrated third-party APIs.",
          "Worked on backend features with PHP and MySQL.",
          "Fixed issues and improved existing applications and internal tools.",
          "Learned the product, the codebase and real business workflows."
        ]
      }
    ]
  }
];

export const EDUCATION = [
  { 
    degree: "Master of Computer Applications (MCA)", 
    university: "Anna University",
    institution: "Hindusthan College of Engineering & Technology", 
    city: "Coimbatore", 
    period: "2021 – 2023",
    percentage: "78%" 
  },
  { 
    degree: "Bachelor of Computer Applications (BCA)", 
    university: "Periyar University",
    institution: "Government Arts College",
    city: "Dharmapuri", 
    period: "2018 – 2021",
    percentage: "79%" 
  },
];
export const AVAILABILITY = "I am open to Full Stack, Frontend and UI/UX Developer roles — Bengaluru preferred, and open to relocation.";
export const CORE_TECH = ["JavaScript", "PHP", "MySQL", "REST APIs", "jQuery", "HTML", "CSS", "Figma"];
export const INDEPENDENT_TECH = ["React.js", "TypeScript", "Tailwind CSS"];
