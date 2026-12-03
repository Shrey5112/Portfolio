# Shrey Shah — Full Stack Developer Portfolio

A modern, premium, fully responsive developer portfolio built with **Next.js 15+ (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Motion for React**, and **Lucide React**.

Designed with a high-end product/SaaS aesthetic featuring dark-first luxury styling, subtle ambient gradients, glassmorphism, responsive micro-interactions, dynamic case study pages, and an accessible theme toggle.

---

## 🚀 Key Features

* **Dark-First Modern Aesthetic**: Built around a `#08090B` canvas, `#101216` card surface, and `#151820` elevated surfaces with electric blue (`#3B82F6`), indigo (`#6366F1`), and violet (`#8B5CF6`) accents.
* **Dual Theme Support**: Default Dark mode with a seamless toggle to a refined Light mode via `next-themes` with zero hydration flash.
* **Sticky Smart Navbar**: Glassmorphic blurred header on scroll with Intersection Observer scroll-spy active indicators and an animated mobile drawer.
* **Interactive Hero**: Two-column layout with bold gradient headline, CTAs, and a developer console with Build & System Architecture tabs.
* **Editorial About Section**: Story narrative, engineering philosophy, problem-solving approach, and 4 key metric cards driven by structured data.
* **Categorized Skills**: Filterable tabs for Frontend, Backend, Database, and DevOps & Cloud with animated proficiency indicators.
* **Interactive Timeline**: Responsive professional experience timeline with company highlights, achievements, and tech tags (converts to stacked cards on mobile).
* **Projects Showcase**: Flagship project highlight card, category filters (All, Full Stack, Frontend, AI / Cloud, Backend), and reusable `ProjectCard` components.
* **Dynamic Case Study Routes (`/projects/[slug]`)**: In-depth pages generated with `generateStaticParams()` covering Problem, Solution, Architecture, Features, Challenges, Measurable Outcomes, and Next/Previous navigation.
* **Services**: 4 core engineering service offerings with deliverable checklists.
* **Developer GitHub Activity**: Contribution heatmap visual, repository metrics, and pinned project repositories.
* **Interactive Contact Section**: Direct contact cards with 1-click email copy-to-clipboard, client-validated form, and API endpoint (`/api/contact`).
* **SEO Ready**: Next.js Metadata API with OpenGraph, Twitter card, canonical tags, automated `sitemap.xml`, and `robots.txt`.
* **Accessibility**: Conforms to WCAG 2.1 AA with semantic markup, focus states, and `prefers-reduced-motion` support.

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| **Next.js 15+** | React framework with App Router, Server Components & Static Site Generation |
| **React 19** | Modern UI library |
| **TypeScript** | Strict type safety with `@/*` path aliases |
| **Tailwind CSS v4** | Modern CSS-first utility styling with `@import "tailwindcss";` |
| **Motion for React** | Smooth, accessible micro-interactions and scroll animations |
| **Lucide React** | Clean, modern developer iconography |
| **next-themes** | Dark/Light theme management with local storage persistence |

---

## 📦 Getting Started

### Prerequisites

* **Node.js**: v18.18.0 or higher (v20+ recommended)
* **npm**: v9+ (or pnpm / yarn)

### Installation

```bash
# Clone or navigate into the portfolio directory
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Launch

```bash
# Build optimized static and server bundles
npm run build

# Start the production server
npm start
```

---

## 📂 Project Structure

```text
portfolio/
├── app/
│   ├── layout.tsx                     # Root layout with fonts, ThemeProvider, metadata, smooth scroll
│   ├── page.tsx                       # Home page bringing all portfolio sections together
│   ├── globals.css                    # Tailwind v4 configuration, theme variables, grid patterns
│   ├── not-found.tsx                  # Custom 404 page
│   ├── icon.svg                       # Dynamic application favicon
│   ├── sitemap.ts                     # Dynamic XML sitemap generator
│   ├── robots.ts                      # Search engine robots configuration
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx               # Dynamic case study page with generateStaticParams
│   └── api/
│       └── contact/
│           └── route.ts               # Contact form API endpoint with validation
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                 # Sticky responsive navbar with scroll spy & mobile drawer
│   │   └── Footer.tsx                 # Branding, quick links, status indicator, back-to-top
│   ├── sections/
│   │   ├── Hero.tsx                   # Two-column hero with interactive terminal visualizer
│   │   ├── About.tsx                  # Bio, philosophy, 4 stat cards, profile visual card
│   │   ├── Skills.tsx                 # Categorized technical skill cards with proficiency bars
│   │   ├── Experience.tsx             # Interactive vertical experience timeline
│   │   ├── Projects.tsx               # Featured project banner + filterable project grid
│   │   ├── Services.tsx               # 4 service cards with deliverables
│   │   ├── GithubActivity.tsx         # Heatmap visual, stats cards, and pinned repositories
│   │   └── Contact.tsx                # Copy-email button, form validation, and feedback state
│   ├── projects/
│   │   ├── ProjectCard.tsx            # Reusable card with preview, tech stack, and links
│   │   ├── ProjectFilter.tsx          # Filter pill selector with spring animation
│   │   └── ProjectHero.tsx            # Breadcrumbs, header, and action buttons for case studies
│   ├── ui/
│   │   ├── Button.tsx                 # Reusable button with primary, secondary, outline, ghost variants
│   │   ├── Card.tsx                   # Glassmorphic card with subtle glow on hover
│   │   ├── Badge.tsx                  # Accent-colored status and tech badges
│   │   ├── SectionHeading.tsx         # Eyebrow tag, gradient headline, and description
│   │   └── ThemeToggle.tsx            # Animated Sun/Moon dark-mode switcher
│   └── providers/
│       └── ThemeProvider.tsx          # Client-side theme provider wrapper
│
├── data/
│   ├── profile.ts                     # Developer bio, stats, social links, contact info
│   ├── projects.ts                    # 6 detailed case study projects
│   ├── experience.ts                  # Work history timeline, achievements, and tech stacks
│   ├── skills.ts                      # Grouped technical skills and proficiencies
│   ├── services.ts                    # Service offerings and deliverable lists
│   └── github.ts                      # GitHub statistics, repositories, and activity
│
├── lib/
│   └── utils.ts                       # ClassName helper combining clsx and tailwind-merge
│
├── types/
│   └── index.ts                       # TypeScript interfaces for all data structures
│
├── public/
│   ├── resume.pdf                     # Resume file (downloadable)
│   └── images/
│       └── projects/                  # High-resolution vector preview visuals for projects
│
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── README.md
```

---

## 🎨 How to Customize

### 1. Update Personal Information
Edit [`data/profile.ts`](file:///c:/Users/sHREY/Downloads/Portfolio/data/profile.ts):
* Change `name`, `role`, `headline`, and `subheading`.
* Edit `bio` paragraphs, `approach`, and `philosophy`.
* Update `stats` (Years Experience, Projects, Technologies, Passion).
* Update `socialLinks` (GitHub, LinkedIn, Twitter, Email).

### 2. Add or Edit Projects
Edit [`data/projects.ts`](file:///c:/Users/sHREY/Downloads/Portfolio/data/projects.ts):
```ts
export const projectsData: Project[] = [
  {
    title: "Your Project Name",
    slug: "your-project-name",
    description: "Short elevator pitch...",
    category: "Full Stack", // "Full Stack" | "Frontend" | "AI / Cloud" | "Backend"
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    image: "/images/projects/your-project.svg",
    github: "https://github.com/yourusername/project",
    live: "https://yourproject.com",
    featured: true, // true for the top flagship banner
    problem: "Description of the problem...",
    solution: "How your architecture solved it...",
    features: ["Feature 1", "Feature 2"],
    architecture: ["Frontend: ...", "Backend: ..."],
    challenges: ["Key technical hurdle..."],
    outcomes: ["Key measurable outcome..."],
  },
];
```

### 3. Update Work Experience
Edit [`data/experience.ts`](file:///c:/Users/sHREY/Downloads/Portfolio/data/experience.ts):
* Add companies, positions, durations, locations, summaries, and achievement bullets.

### 4. Update Skills & Categories
Edit [`data/skills.ts`](file:///c:/Users/sHREY/Downloads/Portfolio/data/skills.ts):
* Adjust categories or add new technical proficiencies with percentage levels.

### 5. Replace Project Images
Place your project screenshots or visuals in:
```text
public/images/projects/
```
Reference them in `data/projects.ts` (e.g. `image: "/images/projects/my-app.png"`).

### 6. Replace Resume
Place your actual PDF file at:
```text
public/resume.pdf
```
The "Download Resume" buttons in the Navbar, Hero, and Footer will automatically link to this file.

### 7. Connect Email Service (Contact Form)
Open [`app/api/contact/route.ts`](file:///c:/Users/sHREY/Downloads/Portfolio/app/api/contact/route.ts):
The form currently validates input and returns a simulated success response. To forward submissions to your inbox:
1. Install an email client such as Resend: `npm install resend`
2. Add your API key in `.env.local`: `RESEND_API_KEY=re_...`
3. Send email inside `POST`:
```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "Portfolio <onboarding@resend.dev>",
  to: "your-email@example.com",
  subject: `[Portfolio Inquiry] ${subject}`,
  text: `From: ${name} (${email})\n\n${message}`,
});
```

---

## 🚢 Deployment

### Deploying to Vercel (Recommended)

1. Push your repository to GitHub.
2. Go to [Vercel](https://vercel.com) and import the repository.
3. Framework Preset will be automatically detected as **Next.js**.
4. Click **Deploy**.

### Deploying with Docker

#### Option A: Using Docker Compose (Recommended)
Make sure Docker Desktop is running, then run:
```bash
docker compose up -d --build
```
Your portfolio will be available at `http://localhost:3000`.

To stop the container:
```bash
docker compose down
```

#### Option B: Using Plain Docker CLI
```bash
# 1. Build the production image
docker build -t portfolio-app .

# 2. Run the container with your environment file
docker run -d -p 3000:3000 --env-file .env.local --name portfolio portfolio-app
```

---

## 📄 License

MIT License © 2026 Shrey Shah. Free for personal and commercial use.
