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
    title: "Custom React E-Commerce Storefront",
    slug: "custom-ecommerce-platform",
    description:
      "A custom-built e-commerce storefront engineered with React and modern JavaScript, featuring dynamic product filtering, responsive shopping cart state, and seamless checkout flows, deployed on Vercel.",
    category: "GitHub Project",
    technologies: [
      "React.js",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Vercel",
    ],
    image: "/images/projects/ecommerce-platform.svg",
    github: "https://github.com/Shrey5112/Ecommerce-web-technology",
    live: "https://ecommerce-web-technology.vercel.app",
    featured: false,
    problem:
      "Traditional shopping interfaces often suffer from sluggish filtering, clunky cart updates, and poor mobile responsiveness that hurt conversion rates.",
    solution:
      "Built a modern, component-driven e-commerce interface featuring instant product search, category filtering, persistent cart state, and smooth checkout animations.",
    features: [
      "Instant product search and multi-facet category filtering",
      "Persistent cart drawer with real-time tax and shipping calculation",
      "Responsive, mobile-first design adhering to modern UI/UX standards",
      "Clean modular component architecture with reusable UI elements",
    ],
    architecture: [
      "Frontend: React.js with modular component tree and hooks-based state management",
      "Styling: Modern CSS3 Flexbox/Grid with Tailwind CSS utility architecture",
      "Deployment: Continuous deployment on Vercel edge network",
    ],
    challenges: [
      "Managing complex cart mutations and inventory limits across multiple product variations",
    ],
    outcomes: [
      "Achieved sub-100ms instant client-side product filtering",
      "Live deployment available at ecommerce-web-technology.vercel.app",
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
  {
    title: "Real-Time Weather Forecasting App",
    slug: "weather-app",
    description:
      "A sleek weather forecast application featuring instant location lookup, live meteorological metrics, dynamic background conditions, and responsive design, deployed on Vercel.",
    category: "GitHub Project",
    technologies: ["JavaScript", "HTML5", "CSS3", "REST Weather API", "Vercel"],
    image: "/images/projects/ai-analytics.svg",
    github: "https://github.com/Shrey5112/Weather-App",
    live: "https://weather-app-theta-lyart-17.vercel.app",
    featured: false,
    problem:
      "Weather tools often bombard users with cluttered tables instead of presenting essential temperature, humidity, wind, and forecast trends at a glance.",
    solution:
      "Engineered a clean glassmorphism weather UI that fetches real-time meteorological data asynchronously with instant error handling and caching.",
    features: [
      "Instant city search with live asynchronous temperature and conditions lookup",
      "Extended multi-day forecast breakdown and hourly weather trends",
      "Dynamic visual styling adapting to sunny, rainy, and overcast weather conditions",
      "Live deployment accessible on Vercel",
    ],
    architecture: [
      "Frontend: Vanilla JavaScript ES6+, HTML5 semantic markup, CSS3 glassmorphism",
      "API: Open weather REST API with error handling and fallback states",
    ],
    challenges: [
      "Gracefully handling API rate limits and network latency on slow mobile connections",
    ],
    outcomes: [
      "Shipped live web app at weather-app-theta-lyart-17.vercel.app",
      "Code publicly available on GitHub at Shrey5112/Weather-App",
    ],
  },
];
