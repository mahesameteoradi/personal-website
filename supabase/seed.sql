-- Seed personal_info
INSERT INTO public.personal_info (name, name_short, role, tagline, bio, location, email, resume_url, available_for_work)
VALUES (
    'Nama Kamu',
    'NK',
    'Full-Stack Developer & UI Enthusiast',
    'Crafting digital experiences that merge\nperformance with pixel-perfect design.',
    ARRAY[
        'Halo! Saya seorang Full-Stack Developer yang bersemangat membangun aplikasi web modern dengan pengalaman lebih dari 3 tahun. Saya percaya bahwa kode yang baik bukan hanya tentang fungsionalitas — tetapi juga tentang keeleganan, performa, dan pengalaman pengguna yang bermakna.',
        'Spesialisasi saya berada di persimpangan antara rekayasa perangkat lunak dan desain UI/UX. Saya senang bekerja dengan teknologi terkini seperti Next.js, TypeScript, dan berbagai ekosistem modern untuk menghadirkan solusi yang tidak hanya berjalan dengan baik, tetapi juga terasa luar biasa.',
        'Di luar pekerjaan, saya aktif berkontribusi pada proyek open-source, menulis tentang pengembangan web, dan terus belajar hal-hal baru di dunia teknologi yang terus berkembang.'
    ],
    'Jakarta, Indonesia',
    'hello@namakamu.dev',
    '#',
    true
);

-- Seed skills
INSERT INTO public.skills (name, icon, category, level, order_index) VALUES
('React / Next.js', 'Code2', 'frontend', 5, 1),
('TypeScript', 'FileCode', 'frontend', 5, 2),
('Tailwind CSS', 'Paintbrush', 'frontend', 5, 3),
('Framer Motion', 'Zap', 'frontend', 4, 4),
('Vue.js', 'Layers', 'frontend', 3, 5),
('Node.js', 'Server', 'backend', 4, 6),
('Python', 'Terminal', 'backend', 4, 7),
('PostgreSQL', 'Database', 'backend', 4, 8),
('Prisma ORM', 'GitBranch', 'backend', 4, 9),
('REST & GraphQL', 'Globe', 'backend', 4, 10),
('Git & GitHub', 'Code2', 'tools', 5, 11),
('Docker', 'Box', 'tools', 3, 12),
('Vercel / Netlify', 'Rocket', 'tools', 5, 13),
('Figma', 'Pen', 'tools', 4, 14),
('VS Code', 'Code', 'tools', 5, 15),
('UI/UX Design', 'Palette', 'design', 4, 16),
('Design Systems', 'LayoutGrid', 'design', 4, 17),
('Responsive Design', 'Monitor', 'design', 5, 18);

-- Seed experiences
INSERT INTO public.experiences (id, type, title, company, location, period, description, tags, order_index) VALUES
(uuid_generate_v4(), 'work', 'Senior Frontend Engineer', 'TechCorp Digital', 'Jakarta, Indonesia (Hybrid)', 'Jan 2024 – Present', ARRAY['Memimpin pengembangan dashboard analitik real-time menggunakan Next.js 14 dan WebSockets, meningkatkan waktu pemuatan 40%.', 'Merancang dan mengimplementasikan design system berbasis Storybook yang digunakan oleh 5 tim produk.', 'Mentoring 3 junior developer dan melakukan code review rutin untuk menjaga kualitas kode.'], ARRAY['Next.js', 'TypeScript', 'WebSocket', 'Storybook'], 1),
(uuid_generate_v4(), 'work', 'Full-Stack Developer', 'Startup Inovasi XYZ', 'Bandung, Indonesia (Remote)', 'Jun 2022 – Dec 2023', ARRAY['Membangun platform SaaS dari nol menggunakan React, Node.js, dan PostgreSQL, melayani 10.000+ pengguna aktif.', 'Mengintegrasikan payment gateway (Midtrans & Stripe) dan sistem notifikasi real-time.', 'Mengoptimalkan query database yang mengurangi waktu respons API rata-rata dari 800ms ke 120ms.'], ARRAY['React', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis'], 2),
(uuid_generate_v4(), 'work', 'Frontend Developer (Intern)', 'Agency Kreatif ABC', 'Jakarta, Indonesia', 'Jan 2022 – May 2022', ARRAY['Mengembangkan 8 landing page klien dengan desain responsif menggunakan React dan Tailwind CSS.', 'Berkolaborasi langsung dengan tim desain untuk mengimplementasikan animasi dan interaksi UI yang kompleks.'], ARRAY['React', 'Tailwind CSS', 'JavaScript', 'GSAP'], 3),
(uuid_generate_v4(), 'education', 'S1 Teknik Informatika', 'Universitas Indonesia', 'Depok, Indonesia', '2018 – 2022', ARRAY['IPK: 3.87 / 4.00 — Lulus dengan predikat Cum Laude.', 'Thesis: Implementasi Machine Learning untuk Deteksi Anomali pada Sistem Jaringan.', 'Aktif di UKM Programming Club sebagai Ketua Divisi Web Development.'], ARRAY['Computer Science', 'Algorithms', 'Machine Learning', 'Web Dev'], 4);

-- Seed projects
INSERT INTO public.projects (id, title, description, tags, live_url, github_url, featured, gradient, order_index) VALUES
(uuid_generate_v4(), 'NovaDash — Analytics Platform', 'Platform analitik real-time dengan visualisasi data interaktif, dashboard yang dapat dikustomisasi, dan laporan otomatis. Dibangun untuk menangani jutaan event per hari.', ARRAY['Next.js', 'TypeScript', 'D3.js', 'WebSocket', 'PostgreSQL'], '#', '#', true, 'from-blue-500/20 to-purple-500/20', 1),
(uuid_generate_v4(), 'AetherUI — Design System', 'Library komponen React open-source dengan 50+ komponen yang fully accessible, dark/light mode, dan dokumentasi interaktif berbasis Storybook.', ARRAY['React', 'TypeScript', 'Storybook', 'Rollup', 'Radix UI'], '#', '#', true, 'from-purple-500/20 to-cyan-500/20', 2),
(uuid_generate_v4(), 'FlowTask — Project Manager', 'Aplikasi manajemen proyek dengan Kanban board drag-and-drop, kolaborasi real-time, dan fitur AI untuk estimasi waktu pengerjaan task.', ARRAY['Next.js', 'Prisma', 'Socket.io', 'OpenAI API', 'Redis'], '#', '#', true, 'from-cyan-500/20 to-green-500/20', 3),
(uuid_generate_v4(), 'CryptoScope — Market Tracker', 'Dashboard pelacak pasar kripto dengan data harga live, alert harga kustom, dan analisis sentimen berbasis Twitter/X API.', ARRAY['React', 'Node.js', 'WebSocket', 'MongoDB', 'Chart.js'], '#', '#', false, 'from-yellow-500/20 to-orange-500/20', 4),
(uuid_generate_v4(), 'EduPath — Learning Platform', 'Platform e-learning dengan video streaming, quiz interaktif, progress tracking, dan sertifikat digital berbasis blockchain.', ARRAY['Next.js', 'FFmpeg', 'Prisma', 'Stripe', 'AWS S3'], '#', '#', false, 'from-pink-500/20 to-red-500/20', 5),
(uuid_generate_v4(), 'WeatherAI — Smart Forecast', 'Aplikasi cuaca dengan prediksi AI berbasis data historis lokal, visualisasi peta interaktif, dan rekomendasi aktivitas harian.', ARRAY['React', 'Python', 'FastAPI', 'Leaflet.js', 'TensorFlow'], '#', '#', false, 'from-indigo-500/20 to-blue-500/20', 6);

-- Seed social_links
INSERT INTO public.social_links (name, url, icon, order_index) VALUES
('GitHub', 'https://github.com/namakamu', 'Code2', 1),
('LinkedIn', 'https://linkedin.com/in/namakamu', 'Globe', 2),
('Twitter/X', 'https://twitter.com/namakamu', 'Share2', 3),
('Instagram', 'https://instagram.com/namakamu', 'Camera', 4),
('Email', 'mailto:hello@namakamu.dev', 'Mail', 5);

-- Seed stats
INSERT INTO public.stats (label, value, order_index) VALUES
('Years Experience', '3+', 1),
('Projects Completed', '40+', 2),
('Happy Clients', '25+', 3),
('Open Source Contributions', '100+', 4);
