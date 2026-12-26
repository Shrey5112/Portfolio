import { Project } from "@/types";

export const projectsData: Project[] = [
  {
    title: "Community Content-Sharing Application",
    slug: "community-content-sharing",
    description:
      "A dynamic multimedia community platform built at Technostacks Infotech where users create and share rich multimedia posts with titles, descriptions, multi-image uploads (up to 10 images per post), and verified PDF attachments.",
    category: "Company (Technostacks)",
    technologies: [
      "Next.js",
      "React.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Cloudinary",
      "Backblaze",
      "Tailwind CSS",
    ],
    image: "/images/projects/community-platform.svg",
    featured: true,
    problem:
      "Online communities require engaging, multimedia-rich post creation tools that can reliably handle simultaneous high-resolution image uploads (up to 10 files) and verified PDF documents without causing browser lag or upload failures.",
    solution:
      "Engineered an intuitive, responsive frontend using Next.js and React.js, featuring drag-and-drop image uploads for up to 10 files per post, real-time client-side previews, integrated PDF attachment viewers, and resilient REST API integration with NestJS and PostgreSQL.",
    features: [
      "Interactive post creator supporting title, formatted description, and multimedia attachments",
      "Multi-image upload pipeline supporting up to 10 images per post with client validation",
      "Dedicated PDF document attachment support with instant in-browser previewing",
      "Responsive user interface built with Tailwind CSS for mobile, tablet, and desktop views",
      "Robust REST API integrations connecting Next.js frontend with NestJS backend services",
      "Scalable media storage and delivery powered by Cloudinary and Backblaze",
    ],
    architecture: [
      "Frontend: Next.js App Router, React.js component architecture, and responsive Tailwind CSS",
      "Backend API: NestJS REST controllers with modular services and data transfer object (DTO) validation",
      "Database: PostgreSQL for reliable relational persistence of posts, user accounts, and media metadata",
      "Cloud Storage: Cloudinary image optimization pipeline and Backblaze object storage for documents",
    ],
    challenges: [
      "Handling concurrent asynchronous uploads of up to 10 high-resolution images while preserving fast UI feedback",
      "Ensuring seamless PDF rendering and file type validation across various client browsers and mobile devices",
    ],
    outcomes: [
      "Successfully enabled 100% reliable multi-image and PDF attachment uploads supporting up to 10 images per post",
      "Delivered sub-200ms client-side rendering for rich multimedia feed cards",
      "Engineered seamless end-to-end integration between Next.js frontend and NestJS backend REST APIs",
    ],
  },
  {
    title: "Techno CRM – Real Estate Enterprise Platform",
    slug: "real-estate-crm",
    description:
      "An enterprise real estate management application and modernized CRM platform engineered at Technostacks Infotech, featuring a specialized Agreement module, property-enquiry linkage, and automated broker business workflows.",
    category: "Company (Technostacks)",
    technologies: [
      "Next.js",
      "React.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zustand",
      "React Query",
      "Tailwind CSS",
    ],
    image: "/images/projects/real-estate-crm.svg",
    featured: true,
    problem:
      "Commercial and residential real-estate teams struggle with disjointed tracking between incoming customer enquiries, available property units, and legally binding client agreements, causing deal drop-offs and operational inefficiencies.",
    solution:
      "Engineered key enhancements for the modernized Techno CRM at Technostacks, delivering a centralized Agreement module that seamlessly links agreements with properties and client enquiries, backed by Prisma ORM and reactive state management.",
    features: [
      "Dedicated Agreement Module managing the end-to-end lifecycle of property contracts",
      "Intelligent relational workflows linking agreements directly with properties and active enquiries",
      "Techno CRM enhancements optimizing existing CRM functionality and business workflows",
      "Reactive client-side state handling utilizing Zustand stores and TanStack React Query caching",
      "Type-safe database modeling and high-performance querying with Prisma ORM and PostgreSQL",
      "Modern, accessible UI components with interactive agreement status indicators",
    ],
    architecture: [
      "Frontend: Next.js with React.js, Zustand for global application state, and React Query for server cache",
      "Backend API: NestJS structured REST services with dependency injection and business workflow logic",
      "ORM & Database: Prisma ORM with PostgreSQL providing relational schema integrity and type safety",
      "Styling: Tailwind CSS design tokens providing consistent design across RD Brothers & Techno CRM",
    ],
    challenges: [
      "Designing a clean data workflow connecting multi-party agreements with variable property and enquiry statuses",
      "Refactoring and enhancing legacy CRM workflows into Techno CRM without interrupting ongoing operational use",
    ],
    outcomes: [
      "Unified agreement generation and tracking, connecting agreements to properties and enquiries in seconds",
      "Significantly boosted frontend data responsiveness using React Query caching and Zustand state",
      "Delivered maintainable, type-safe database queries and migrations across the entire CRM architecture",
    ],
  },
  {
    title: "RD Brothers – Real Estate Management",
    slug: "rd-brothers-real-estate",
    description:
      "A core real-estate management application built at Technostacks Infotech handling end-to-end property listings, client enquiry pipelines, brokerage operations, and agreement lifecycles.",
    category: "Company (Technostacks)",
    technologies: [
      "Next.js",
      "React.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
    ],
    image: "/images/projects/crm-platform.svg",
    featured: false,
    problem:
      "Real estate brokerages require centralized management of property inventory, customer leads, and contract milestones to eliminate lost deals and communication latency between agents.",
    solution:
      "Contributed to RD Brothers application architecture, structuring property and enquiry data relationships, improving form validation pipelines, and optimizing agreement association workflows.",
    features: [
      "Centralized property catalog with filterable unit specifications and pricing tiers",
      "Client enquiry tracker linking prospect requirements with active properties",
      "Contract linkage tying finalized transactions to corresponding enquiry histories",
      "Clean, modern responsive UI tailored for desktop and field agents",
    ],
    architecture: [
      "Frontend: Next.js and React.js with modular UI components",
      "Backend: NestJS REST services with validation and business logic",
      "Persistence: PostgreSQL with Prisma ORM for type-safe queries",
    ],
    challenges: [
      "Maintaining synchronization between high-frequency property availability updates and open broker leads",
    ],
    outcomes: [
      "Reduced broker enquiry processing time by over 40%",
      "Formed the architectural baseline that powered the enhanced Techno CRM application",
    ],
  },
  {
    title: "Bajel Projects – Enterprise Infrastructure & EPC",
    slug: "bajel-projects",
    description:
      "Enterprise infrastructure and engineering operations management application engineered at Technostacks Infotech for Bajel Projects, enabling site tracking, milestone execution, and asset allocation.",
    category: "Company (Technostacks)",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Tailwind CSS",
      "Redis",
    ],
    image: "/images/projects/bajel-projects.svg",
    featured: true,
    problem:
      "Large-scale EPC and power transmission projects involve hundreds of distributed work sites, physical assets, and strict completion timelines that require real-time visibility and auditability.",
    solution:
      "Engineered responsive dashboards, milestone progress trackers, and asset management modules with Next.js and NestJS, enabling enterprise teams to monitor engineering tasks with sub-second data refresh.",
    features: [
      "Live EPC project milestone dashboard with progress meters and KPI indicators",
      "Asset allocation tracker for machinery, site equipment, and field materials",
      "Document compliance repository for engineering blueprints and quality certificates",
      "Role-based authentication ensuring secure access across site supervisors and executives",
    ],
    architecture: [
      "Frontend: Next.js with React.js, Tailwind CSS, and optimized data grids",
      "Backend: NestJS modular service architecture with PostgreSQL",
      "Caching: Redis for high-frequency dashboard telemetry caching",
    ],
    challenges: [
      "Structuring complex multi-site hierarchical milestone dependencies without UI latency",
    ],
    outcomes: [
      "Delivered centralized visibility across active infrastructure workflows",
      "Streamlined site report generation from hours to instant exportable summaries",
    ],
  },
  {
    title: "BrainKey – DMIT Assessment & Report Management Platform",
    slug: "brainkey",
    description:
      "A full-stack DMIT (Dermatoglyphics Multiple Intelligence Test) assessment and management platform managing customer registration, 30-image fingerprint submissions, verification, biometric data entry, 32-page multilingual PDF reports, counselling workflows, and legacy Laravel 5.4 to React/Next.js + FastAPI modernization.",
    category: "Company (Technostacks)",
    technologies: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "MySQL",
      "SQLAlchemy",
      "Redis",
      "Celery",
      "WeasyPrint",
      "Laravel",
      "PHP",
      "Docker",
    ],
    image: "/images/projects/brainkey.svg",
    featured: true,
    problem:
      "The legacy Laravel 5.4 Blade application tightly coupled complex multi-stage DMIT workflows—30-image fingerprint verification, biometric data entry, methodology-based calculations, 32-page multilingual PDF report generation, franchise billing, and counselling—making maintenance and scaling difficult.",
    solution:
      "Contributing to the full-stack modernization from Laravel 5.4 to a decoupled Next.js 16 + React 19 frontend and Python FastAPI backend (SQLAlchemy 2, MySQL 8, Celery/Redis, WeasyPrint) while preserving legacy ReportController calculation parity, 5-tier RBAC, and separate storage lifecycles for uploads vs. reports.",
    features: [
      "End-to-end 7-stage lifecycle: registration, 30-image ZIP upload (10 fingers × 3 angles), verification, re-upload, biometric entry, PDF generation, and counselling",
      "5-tier Role-Based Access Control (Super Admin, Sub Admin, Super Franchise, Sub Franchise, Customer) across all modules",
      "Biometric data management for fingerprint pattern codes, ridge counts, and ATD angles driving methodology-based DMIT outputs",
      "Methodology-based assessment outputs (IQ, EQ, AQ, CQ, VAK learning preferences, Multiple Intelligence, brain-lobe analysis, and career-fit recommendations)",
      "Automated 32-page multilingual PDF report generation with separate permanent report storage",
      "Automated 10-day retention lifecycle for temporary fingerprint ZIP archives tracked via fingerprints_uploaded_at",
      "Operational modules including PIN management, invoices/payments, announcements, opportunities, help/support, and counselling CRM queues",
    ],
    architecture: [
      "Legacy System: PHP, Laravel 5.4, Blade templates, MySQL, and JavaScript (ReportController.php as authoritative calculation source)",
      "Modern Frontend: Next.js 16 (App Router), React 19, TypeScript, and modular component architecture",
      "Modern Backend: Python, FastAPI, SQLAlchemy 2, and async MySQL 8 (aiomysql)",
      "Async & PDF Pipeline: Celery workers with Redis broker and WeasyPrint HTML-to-PDF multilingual templates",
      "Infrastructure: Dockerized development environment with separated frontend/backend repositories oriented for AWS deployment",
    ],
    challenges: [
      "Preserving exact legacy business logic and calculation parity from Laravel's ReportController.php during migration",
      "Enforcing nuanced 5-role permission rules across announcements, help/support auditing, opportunities, and counselling queues",
      "Managing separate file lifecycles—temporary 10-day fingerprint ZIP archives vs. permanently retained 32-page PDF reports",
      "Coordinating 30-image fingerprint review, rejection, and customer re-upload workflows reliably",
    ],
    outcomes: [
      "Streamlined multi-stage DMIT assessment operations across admin, franchise, and customer workflows",
      "Decoupled monolithic Laravel 5.4 workflows into independently maintainable frontend and backend architectures",
      "Documented and preserved authoritative biometric calculation rules, RBAC permissions, and storage lifecycle policies",
    ],
  },
  {
    title: "Event-Booking-Platform (EventHub)",
    slug: "event-booking-platform",
    description:
      "A full-stack event discovery and reservation web application engineered with TypeScript, featuring interactive seat selection, ticket tier management, and responsive booking checkout, deployed live on Vercel.",
    category: "GitHub Project",
    technologies: ["TypeScript", "Next.js", "React.js", "Tailwind CSS", "Vercel"],
    image: "/images/projects/event-booking.svg",
    github: "https://github.com/Shrey5112/Event-Booking-Platform",
    live: "https://event-booking-platform-mocha.vercel.app",
    featured: true,
    problem:
      "Event goers and organizers need a frictionless reservation experience that lets users browse upcoming events, select specific seating tiers, and receive instant confirmation without clunky multi-step redirection.",
    solution:
      "Engineered EventHub using TypeScript and modern component architecture with interactive stage and seat mapping, reactive cart state, and instant ticket reservation feedback.",
    features: [
      "Dynamic event discovery feed with filtering by category, location, and date",
      "Interactive visual stage and seat reservation matrix with live availability",
      "Cart checkout summary with multi-tier pricing calculation",
      "Fully responsive mobile and desktop layout deployed live on Vercel",
    ],
    architecture: [
      "Frontend: TypeScript, Next.js, and React component tree",
      "Styling: Tailwind CSS with vibrant neon-glassmorphic accents",
      "Hosting & CI/CD: Vercel automated Git deployment pipeline",
    ],
    challenges: [
      "Building an intuitive, lightweight visual seat layout that adapts gracefully to mobile touchscreens",
    ],
    outcomes: [
      "Shipped and deployed live application at event-booking-platform-mocha.vercel.app",
      "Achieved 100% type safety and instant zero-latency client state transitions",
    ],
  },
  {
    title: "Product-Base-System (Subscriptions & Stripe)",
    slug: "product-base-system",
    description:
      "A comprehensive commercial commerce and course subscription platform featuring shopping carts, checkout pipelines, and Stripe webhooks for automated course subscription renewals.",
    category: "GitHub Project",
    technologies: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "Stripe API",
      "Webhooks",
      "REST APIs",
    ],
    image: "/images/projects/api-gateway.svg",
    github: "https://github.com/Shrey5112/Product-Base-System",
    live: "https://product-base-system-3mfk.vercel.app",
    featured: false,
    problem:
      "Digital course creators and merchants need an integrated commerce architecture that handles one-time physical goods alongside recurring auto-renewing subscriptions with bulletproof billing webhooks.",
    solution:
      "Built a robust product and subscription engine utilizing TypeScript and Stripe API webhooks, ensuring automatic customer subscription state synchronization and invoice event handling.",
    features: [
      "Unified catalog supporting both physical products and recurring course subscriptions",
      "Stripe checkout integration with signature-verified webhook endpoints for auto-renewals",
      "Persistent cart state with line item quantity management and discount calculation",
      "Structured REST API architecture with clean separation of services and controllers",
    ],
    architecture: [
      "Backend: TypeScript, Node.js, and Express REST framework",
      "Payment Gateway: Stripe Checkout Sessions and Webhook Event Listeners",
      "Security: Cryptographic webhook signature verification and input validation",
    ],
    challenges: [
      "Idempotently handling asynchronous Stripe webhook retries without duplicate renewal processing",
    ],
    outcomes: [
      "Delivered reliable auto-renew subscription workflows with automated lifecycle status updates",
      "Open-source repository available on GitHub at Shrey5112/Product-Base-System",
    ],
  },
  {
    title: "Full-Stack Blog Platform",
    slug: "blog-website",
    description:
      "A full-stack MERN blog publishing platform featuring a Jodit rich-text editor, JWT cookie-based authentication, Cloudinary media uploads, Redux Toolkit persisted state, and dark/light theme support, deployed live on Vercel.",
    category: "GitHub Project",
    technologies: [
      "React.js",
      "Express.js",
      "MongoDB",
      "Node.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Cloudinary",
      "Vercel",
    ],
    image: "/images/projects/blog-website.svg",
    github: "https://github.com/Shrey5112/Blog-website",
    live: "https://blog-website-three-topaz.vercel.app",
    featured: false,
    problem:
      "Publishing platforms need a smooth writing experience, reliable media uploads, persistent user sessions, and responsive reading layouts without sacrificing theme customization or speed.",
    solution:
      "Engineered a decoupled full-stack MERN application combining a React 19 + Vite frontend (with Radix UI primitives, Redux Persist, and Jodit rich-text editing) and an Express 5 + MongoDB REST API secured by JWT cookies and bcrypt.",
    features: [
      "Rich-text article authoring and editing powered by Jodit editor",
      "Secure user authentication with bcrypt password hashing and HTTP-only JWT cookies",
      "Cover image and media upload pipeline using Multer, DataURI, and Cloudinary",
      "Global client state with Redux Toolkit and persisted sessions via redux-persist",
      "Accessible Radix UI dialogs, dropdowns, switches, and responsive Tailwind CSS 4 styling",
      "Dark and light theme toggle via next-themes with toast notifications (Sonner & React Toastify)",
    ],
    architecture: [
      "Frontend: React 19, Vite 7, React Router DOM 7, Redux Toolkit with redux-persist, Tailwind CSS 4, and Radix UI",
      "Backend API: Node.js, Express 5 REST API with CORS, cookie-parser, JWT auth, and bcryptjs",
      "Database & Media: MongoDB with Mongoose 8 ODM, Multer, and Cloudinary cloud storage",
      "Deployment: Frontend deployed live on Vercel at blog-website-three-topaz.vercel.app",
    ],
    challenges: [
      "Coordinating authenticated cross-origin cookie sessions reliably between the Vite React client and Express 5 backend",
      "Handling multipart image uploads seamlessly from the browser through Multer/DataURI into Cloudinary",
    ],
    outcomes: [
      "Shipped and deployed live application at blog-website-three-topaz.vercel.app",
      "Open-source full-stack codebase available on GitHub at Shrey5112/Blog-website",
    ],
  },
  {
    title: "Interactive Browser Game (Vue.js)",
    slug: "game-in-vue",
    description:
      "An interactive web game built with Vue.js featuring dynamic game loop logic, real-time score tracking, responsive controls, and reactive component state, deployed live on Vercel.",
    category: "GitHub Project",
    technologies: ["Vue.js", "JavaScript", "Vite", "CSS3", "Vercel"],
    image: "/images/projects/collab-canvas.svg",
    github: "https://github.com/Shrey5112/Game-in-vue",
    live: "https://game-in-vue.vercel.app",
    featured: false,
    problem:
      "Creating engaging web games in modern frontend frameworks requires high-frequency state updates without UI stutter or memory leaks in the render loop.",
    solution:
      "Engineered game state and collision logic utilizing Vue 3 reactivity and Vite for ultra-fast compilation and smooth 60fps browser rendering.",
    features: [
      "Interactive gameplay loop with instant user input handling",
      "Dynamic high-score tracking and session progress persistence",
      "Responsive canvas and touch-friendly mobile controls",
      "Hosted and deployed live on Vercel",
    ],
    architecture: [
      "Framework: Vue.js 3 with Composition API",
      "Build Tool: Vite for optimized lightweight production bundle",
    ],
    challenges: [
      "Optimizing reactive render cycles to maintain consistent frame rates on mobile devices",
    ],
    outcomes: [
      "Successfully launched live web game at game-in-vue.vercel.app",
      "Open-source codebase on GitHub at Shrey5112/Game-in-vue",
    ],
  },
];
