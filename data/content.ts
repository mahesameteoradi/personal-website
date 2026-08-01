import type { Skill, Experience, Project, SocialLink, NavLink } from "@/types";

// ─── PERSONAL INFO ────────────────────────────────────────────────────────────
export const personalInfo = {
  name: "Nama Kamu",
  nameShort: "NK",
  role: "Full-Stack Developer & UI Enthusiast",
  tagline: "Crafting digital experiences that merge\nperformance with pixel-perfect design.",
  bio: [
    "Halo! Saya seorang Full-Stack Developer yang bersemangat membangun aplikasi web modern dengan pengalaman lebih dari 3 tahun. Saya percaya bahwa kode yang baik bukan hanya tentang fungsionalitas — tetapi juga tentang keeleganan, performa, dan pengalaman pengguna yang bermakna.",
    "Spesialisasi saya berada di persimpangan antara rekayasa perangkat lunak dan desain UI/UX. Saya senang bekerja dengan teknologi terkini seperti Next.js, TypeScript, dan berbagai ekosistem modern untuk menghadirkan solusi yang tidak hanya berjalan dengan baik, tetapi juga terasa luar biasa.",
    "Di luar pekerjaan, saya aktif berkontribusi pada proyek open-source, menulis tentang pengembangan web, dan terus belajar hal-hal baru di dunia teknologi yang terus berkembang.",
  ],
  location: "Jakarta, Indonesia",
  email: "hello@namakamu.dev",
  resumeUrl: "#",
  availableForWork: true,
};

// ─── NAVIGATION ───────────────────────────────────────────────────────────────
export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "Activities", href: "#activities" },
  { label: "Contact", href: "#contact" },
];

// ─── SKILLS ───────────────────────────────────────────────────────────────────
export const skills: Skill[] = [
  // Frontend
  { name: "React / Next.js", icon: "Code2", category: "frontend", level: 5 },
  { name: "TypeScript", icon: "FileCode", category: "frontend", level: 5 },
  { name: "Tailwind CSS", icon: "Paintbrush", category: "frontend", level: 5 },
  { name: "Framer Motion", icon: "Zap", category: "frontend", level: 4 },
  { name: "Vue.js", icon: "Layers", category: "frontend", level: 3 },

  // Backend
  { name: "Node.js", icon: "Server", category: "backend", level: 4 },
  { name: "Python", icon: "Terminal", category: "backend", level: 4 },
  { name: "PostgreSQL", icon: "Database", category: "backend", level: 4 },
  { name: "Prisma ORM", icon: "GitBranch", category: "backend", level: 4 },
  { name: "REST & GraphQL", icon: "Globe", category: "backend", level: 4 },

  // Tools
  { name: "Git & GitHub", icon: "Github", category: "tools", level: 5 },
  { name: "Docker", icon: "Box", category: "tools", level: 3 },
  { name: "Vercel / Netlify", icon: "Rocket", category: "tools", level: 5 },
  { name: "Figma", icon: "Figma", category: "tools", level: 4 },
  { name: "VS Code", icon: "Code", category: "tools", level: 5 },

  // Design
  { name: "UI/UX Design", icon: "Palette", category: "design", level: 4 },
  { name: "Design Systems", icon: "LayoutGrid", category: "design", level: 4 },
  { name: "Responsive Design", icon: "Monitor", category: "design", level: 5 },
];

// ─── EXPERIENCE & EDUCATION ───────────────────────────────────────────────────
export const experiences: Experience[] = [
  {
    id: "exp-1",
    type: "work",
    title: "Senior Frontend Engineer",
    company: "TechCorp Digital",
    location: "Jakarta, Indonesia (Hybrid)",
    period: "Jan 2024 – Present",
    description: [
      "Memimpin pengembangan dashboard analitik real-time menggunakan Next.js 14 dan WebSockets, meningkatkan waktu pemuatan 40%.",
      "Merancang dan mengimplementasikan design system berbasis Storybook yang digunakan oleh 5 tim produk.",
      "Mentoring 3 junior developer dan melakukan code review rutin untuk menjaga kualitas kode.",
    ],
    tags: ["Next.js", "TypeScript", "WebSocket", "Storybook"],
  },
  {
    id: "exp-2",
    type: "work",
    title: "Full-Stack Developer",
    company: "Startup Inovasi XYZ",
    location: "Bandung, Indonesia (Remote)",
    period: "Jun 2022 – Dec 2023",
    description: [
      "Membangun platform SaaS dari nol menggunakan React, Node.js, dan PostgreSQL, melayani 10.000+ pengguna aktif.",
      "Mengintegrasikan payment gateway (Midtrans & Stripe) dan sistem notifikasi real-time.",
      "Mengoptimalkan query database yang mengurangi waktu respons API rata-rata dari 800ms ke 120ms.",
    ],
    tags: ["React", "Node.js", "PostgreSQL", "Prisma", "Redis"],
  },
  {
    id: "exp-3",
    type: "work",
    title: "Frontend Developer (Intern)",
    company: "Agency Kreatif ABC",
    location: "Jakarta, Indonesia",
    period: "Jan 2022 – May 2022",
    description: [
      "Mengembangkan 8 landing page klien dengan desain responsif menggunakan React dan Tailwind CSS.",
      "Berkolaborasi langsung dengan tim desain untuk mengimplementasikan animasi dan interaksi UI yang kompleks.",
    ],
    tags: ["React", "Tailwind CSS", "JavaScript", "GSAP"],
  },
  {
    id: "edu-1",
    type: "education",
    title: "S1 Teknik Informatika",
    company: "Universitas Indonesia",
    location: "Depok, Indonesia",
    period: "2018 – 2022",
    description: [
      "IPK: 3.87 / 4.00 — Lulus dengan predikat Cum Laude.",
      "Thesis: Implementasi Machine Learning untuk Deteksi Anomali pada Sistem Jaringan.",
      "Aktif di UKM Programming Club sebagai Ketua Divisi Web Development.",
    ],
    tags: ["Computer Science", "Algorithms", "Machine Learning", "Web Dev"],
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "proj-1",
    title: "NovaDash — Analytics Platform",
    description:
      "Platform analitik real-time dengan visualisasi data interaktif, dashboard yang dapat dikustomisasi, dan laporan otomatis. Dibangun untuk menangani jutaan event per hari.",
    tags: ["Next.js", "TypeScript", "D3.js", "WebSocket", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: "proj-2",
    title: "AetherUI — Design System",
    description:
      "Library komponen React open-source dengan 50+ komponen yang fully accessible, dark/light mode, dan dokumentasi interaktif berbasis Storybook.",
    tags: ["React", "TypeScript", "Storybook", "Rollup", "Radix UI"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    gradient: "from-purple-500/20 to-cyan-500/20",
  },
  {
    id: "proj-3",
    title: "FlowTask — Project Manager",
    description:
      "Aplikasi manajemen proyek dengan Kanban board drag-and-drop, kolaborasi real-time, dan fitur AI untuk estimasi waktu pengerjaan task.",
    tags: ["Next.js", "Prisma", "Socket.io", "OpenAI API", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    gradient: "from-cyan-500/20 to-green-500/20",
  },
  {
    id: "proj-4",
    title: "CryptoScope — Market Tracker",
    description:
      "Dashboard pelacak pasar kripto dengan data harga live, alert harga kustom, dan analisis sentimen berbasis Twitter/X API.",
    tags: ["React", "Node.js", "WebSocket", "MongoDB", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    gradient: "from-yellow-500/20 to-orange-500/20",
  },
  {
    id: "proj-5",
    title: "EduPath — Learning Platform",
    description:
      "Platform e-learning dengan video streaming, quiz interaktif, progress tracking, dan sertifikat digital berbasis blockchain.",
    tags: ["Next.js", "FFmpeg", "Prisma", "Stripe", "AWS S3"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    gradient: "from-pink-500/20 to-red-500/20",
  },
  {
    id: "proj-6",
    title: "WeatherAI — Smart Forecast",
    description:
      "Aplikasi cuaca dengan prediksi AI berbasis data historis lokal, visualisasi peta interaktif, dan rekomendasi aktivitas harian.",
    tags: ["React", "Python", "FastAPI", "Leaflet.js", "TensorFlow"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    gradient: "from-indigo-500/20 to-blue-500/20",
  },
];

// ─── SOCIAL LINKS ─────────────────────────────────────────────────────────────
export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/namakamu", icon: "Github" },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/namakamu",
    icon: "Linkedin",
  },
  { name: "Twitter/X", url: "https://twitter.com/namakamu", icon: "Twitter" },
  {
    name: "Instagram",
    url: "https://instagram.com/namakamu",
    icon: "Instagram",
  },
  { name: "Email", url: "mailto:hello@namakamu.dev", icon: "Mail" },
];

// ─── STATS ────────────────────────────────────────────────────────────────────
export const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Completed", value: "40+" },
  { label: "Happy Clients", value: "25+" },
  { label: "Open Source Contributions", value: "100+" },
];
