// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file only —
//  every section reads from it, so no component changes needed.
// ─────────────────────────────────────────────────────────────

export const personal = {
  name: "Utkarsh Gayguwal",
  firstName: "Utkarsh",
  initials: "UG",
  roles: ["Laravel Developer", "Python Developer", "Backend Engineer", "DevOps Enthusiast"],
  tagline:
    "I build fast, secure and well-tested backends for banking, enterprise and public-sector platforms — and ship them end to end.",
  location: "Pune, Maharashtra, India",
  email: "utkarshgayguwal@gmail.com",
  phone: "+91 8329778934",
  photo: "profile.jpg",
  resumes: [
    { label: "Laravel Resume", file: "resumes/Utkarsh_Gayguwal_Laravel_Developer.pdf" },
    // Hidden until the PDF is updated: { label: "Python Resume", file: "resumes/Utkarsh_Gayguwal_Python_Developer_Resume.pdf" },
  ],
  availability: "Open to backend roles",
};

export const socials = [
  { name: "GitHub", icon: "github", url: "https://github.com/utkarshgayguwal" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/utkarsh-gayguwal" },
  { name: "Email", icon: "mail", url: "mailto:utkarshgayguwal@gmail.com" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  paragraphs: [
    "I'm a backend developer with 1.7+ years of experience building and modernising production REST APIs for enterprise, banking and public-sector platforms. My main stack is PHP / Laravel, and I deliver in Python (Django, FastAPI) too.",
    "I care about the parts users never see but always feel: RBAC and Laravel Policies, audit trails, query performance and test coverage. I also own the path to production — Docker, Nginx, CI/CD with GitHub Actions and Jenkins, and deployments on AWS and Linode.",
    "Lately I've been weaving LLM and MCP-based agentic tooling into my workflow, which has sped up feature delivery by around 60%.",
  ],
  stats: [
    { value: "1.7+", label: "Years experience" },
    { value: "98%", label: "Faster admin APIs" },
    { value: "170+", label: "Audit trigger points" },
    { value: "8.84", label: "B.E. CGPA" },
  ],
};

export const skills = [
  { category: "Languages", icon: "code", items: ["PHP", "Python", "JavaScript", "SQL"] },
  { category: "Frameworks", icon: "layers", items: ["Laravel", "Django", "FastAPI", "React"] },
  {
    category: "Backend & APIs",
    icon: "server",
    items: ["REST API design", "RBAC", "JWT auth", "Eloquent ORM", "SQLAlchemy", "Pydantic", "Queues & caching", "Audit logging"],
  },
  {
    category: "Databases",
    icon: "database",
    items: ["MySQL", "PostgreSQL", "MSSQL", "MongoDB", "Schema design", "Query optimisation"],
  },
  {
    category: "DevOps & Cloud",
    icon: "cloud",
    items: ["Docker", "Docker Compose", "Nginx", "GitHub Actions", "Jenkins", "AWS EC2", "Linode", "Linux"],
  },
  { category: "Testing", icon: "check", items: ["Pest", "PHPUnit", "pytest", "Playwright", "Postman"] },
  { category: "AI / LLM", icon: "spark", items: ["LLM API integration", "MCP", "Claude Code", "Codex", "Agentic tooling"] },
  { category: "Version Control", icon: "branch", items: ["Git", "GitHub", "GitLab", "Bitbucket"] },
];

export const experience = [
  {
    role: "Software Engineer — Backend Developer",
    company: "12grids",
    location: "Dombivli, Maharashtra",
    period: "Dec 2024 — May 2026",
    stack: ["Laravel", "Django", "FastAPI", "Docker", "AWS", "Pest", "Playwright"],
    points: [
      "Migrated the SBI Payments banking platform from Laravel 5.6 to Laravel 12, refactoring legacy modules and REST APIs and making admin panel APIs 98% faster.",
      "Architected an audit & log management system with 170+ trigger points for a US-based enterprise product, reaching 98% activity coverage with every entry linked to its exact create/edit page.",
      "Implemented RBAC across 5 admin roles with strict Laravel Policy enforcement, closing 92% of gaps flagged in the pre-migration security review.",
      "Containerised apps with Docker Compose (PHP-FPM, Nginx, PostgreSQL) and automated CI/CD with GitHub Actions and Jenkins.",
      "Wrote Pest suites covering 100% of core flows plus Playwright tests for 60% end-to-end coverage.",
      "Built a Holiday Management System for CSMVS Museum with approval workflows and audit-ready records.",
    ],
  },
  {
    role: "Backend Developer Intern",
    company: "12grids",
    location: "Pune, Maharashtra",
    period: "Oct 2024 — Dec 2024",
    stack: ["Laravel", "Django", "FastAPI", "MySQL", "Docker"],
    points: [
      "Built CRUD REST APIs in Laravel with Eloquent, form-request validation and structured error handling, plus supporting services in Django and FastAPI.",
      "Handled MySQL schema design, migrations and query debugging; deployed containerised services to AWS EC2 using Git feature-branch workflows and peer reviews.",
    ],
  },
];

export const education = [
  {
    degree: "B.E. — Computer Science & Engineering",
    school: "Government College of Engineering, Chandrapur",
    period: "2020 — 2024",
    score: "CGPA 8.84",
  },
];

export const certifications = [
  { name: "Fundamentals of Agents", issuer: "Hugging Face" },
  { name: "Introduction to Modern AI", issuer: "Cisco" },
  { name: "Frontend Developer Career Path", issuer: "Scrimba" },
  { name: "Web Development Bootcamp", issuer: "Udemy" },
];

// type: "client" = professional work, "personal" = side / open-source
export const projects = [
  {
    title: "SBI Payments",
    type: "client",
    description:
      "Large-scale banking payments platform. Led the migration from Laravel 5.6 to Laravel 12, refactored legacy modules and APIs, and integrated a cross-domain HR recruitment system into a unified admin panel.",
    highlights: ["98% faster admin APIs", "Laravel 5.6 → 12", "RBAC & audit trails"],
    tech: ["Laravel 12", "PHP", "MySQL", "Docker", "Pest"],
    live: "https://www.sbipayments.com/",
    github: null,
    accent: "from-sky-500 to-indigo-600",
  },
  {
    title: "CSMVS Museum",
    type: "client",
    description:
      "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya, Mumbai. Built a Holiday Management System with scheduling, admin approval workflows and audit-ready record keeping.",
    highlights: ["Approval workflows", "Audit-ready records", "Role-based access"],
    tech: ["Laravel", "PHP", "MySQL", "Blade"],
    live: "https://www.csmvs.in/",
    github: null,
    accent: "from-amber-500 to-rose-600",
  },
  {
    title: "DNS Bank",
    type: "client",
    description:
      "Website for Dombivli Nagari Sahakari Bank. Backend modules, admin features and secure, policy-driven access for a public-facing banking portal.",
    highlights: ["Banking portal", "Secure admin", "Production deploys"],
    tech: ["Laravel", "PHP", "MySQL", "Nginx"],
    live: "https://dns.bank.in/",
    github: null,
    accent: "from-emerald-500 to-teal-600",
  },
  {
    title: "laravel-smart-scaffold",
    type: "personal",
    description:
      "Open-source Laravel package that generates a full CRUD API stack from one Artisan command (make:crud): model, controller, migration, factory, form request, API resource, filter class and routes.",
    highlights: ["Published on Packagist", "One command, full CRUD stack", "Laravel 10, 11 & 12"],
    tech: ["PHP 8", "Laravel", "Composer", "Artisan"],
    live: "https://packagist.org/packages/utkarshgayguwal/laravel-smart-scaffold",
    liveLabel: "View on Packagist",
    github: null,
    accent: "from-red-500 to-orange-600",
  },
  {
    title: "Automatic Issue Resolver",
    type: "personal",
    description:
      "Agentic tool that pulls open issues, resolves each one on an isolated feature branch, runs the test suite and pushes only verified branches for review.",
    highlights: ["LLM-powered agent", "Branch per issue", "Test-verified before push"],
    tech: ["Python", "LLM APIs", "MCP", "Git"],
    live: null,
    github: "https://github.com/utkarshgayguwal/automatic-issue-solving-implementation",
    accent: "from-cyan-500 to-blue-600",
  },
  {
    title: "Himanshu Photography 25",
    type: "personal",
    description:
      "Portfolio website for a photographer. Visitors browse galleries by category, watch reels, read about services and reviews, and send booking enquiries straight to WhatsApp.",
    highlights: ["Booking enquiries via WhatsApp", "Automated photo & reel optimisation", "Content API ready, with static fallback"],
    tech: ["React 19", "Vite", "Tailwind CSS 4", "Motion", "Lenis", "Vercel"],
    live: "https://himanshu-photography-25.vercel.app",
    github: "https://github.com/utkarshgayguwal/himanshu-photography-25",
    accent: "from-pink-500 to-orange-500",
  },
  {
    title: "Telegram Video Bot",
    type: "personal",
    description:
      "Personal video library bot that uses Telegram as free, unlimited storage. Browse courses, search, stream and download videos right in the chat.",
    highlights: ["Telegram as the video storage", "Browse, search, stream & download", "Local Bot API in Docker"],
    tech: ["Python", "python-telegram-bot", "Docker", "Flask", "Vercel"],
    live: null,
    github: null,
    accent: "from-sky-400 to-blue-600",
  },
  {
    title: "Pennywhere",
    type: "personal",
    description:
      "Personal finance web app that turns bank statement PDFs into a ledger, checks it against the bank's balance, and adds budgets, goals, loan planning and forecasts. Runs with one Docker Compose command, and GitHub Actions checks every change.",
    highlights: ["Bank PDFs → double-entry ledger", "MCP server: AI apps see totals only", "Docker for dev & production", "CI: lint → test → Trivy scan → GHCR", "590+ automated tests"],
    tech: ["Laravel 13", "PHP", "MySQL", "React 19", "TypeScript", "MCP", "Docker", "Nginx", "GitHub Actions"],
    live: null,
    github: "https://github.com/utkarshgayguwal/Pennywhere",
    accent: "from-red-800 to-indigo-800",
  },
];


export const contact = {
  heading: "Let's build something reliable.",
  text: "Hiring for a backend role, or need an API that's fast, secure and tested? My inbox is open.",
};
