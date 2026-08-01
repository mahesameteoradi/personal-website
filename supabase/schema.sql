-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: personal_info (Only one row expected)
CREATE TABLE IF NOT EXISTS public.personal_info (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    name text NOT NULL,
    name_short text NOT NULL,
    role text NOT NULL,
    tagline text NOT NULL,
    bio text[] NOT NULL,
    location text NOT NULL,
    email text NOT NULL,
    resume_url text,
    available_for_work boolean DEFAULT true,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Table: skills
CREATE TABLE IF NOT EXISTS public.skills (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    name text NOT NULL,
    icon text NOT NULL,
    category text NOT NULL CHECK (category IN ('frontend', 'backend', 'tools', 'design')),
    level integer NOT NULL CHECK (level >= 1 AND level <= 5),
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Table: experiences
CREATE TABLE IF NOT EXISTS public.experiences (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    type text NOT NULL CHECK (type IN ('work', 'education')),
    title text NOT NULL,
    company text NOT NULL,
    location text NOT NULL,
    period text NOT NULL,
    description text[] NOT NULL,
    tags text[] NOT NULL,
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Table: projects
CREATE TABLE IF NOT EXISTS public.projects (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    title text NOT NULL,
    description text NOT NULL,
    tags text[] NOT NULL,
    live_url text,
    github_url text,
    featured boolean DEFAULT false,
    gradient text NOT NULL,
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Table: social_links
CREATE TABLE IF NOT EXISTS public.social_links (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    name text NOT NULL,
    url text NOT NULL,
    icon text NOT NULL,
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Table: stats
CREATE TABLE IF NOT EXISTS public.stats (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    label text NOT NULL,
    value text NOT NULL,
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Set up Row Level Security (RLS)
-- Enable RLS for all tables
ALTER TABLE public.personal_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stats ENABLE ROW LEVEL SECURITY;

-- Allow public read access (anon and authenticated)
CREATE POLICY "Allow public read access on personal_info" ON public.personal_info FOR SELECT USING (true);
CREATE POLICY "Allow public read access on skills" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Allow public read access on experiences" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Allow public read access on projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public read access on social_links" ON public.social_links FOR SELECT USING (true);
CREATE POLICY "Allow public read access on stats" ON public.stats FOR SELECT USING (true);

-- Allow full access to authenticated users only (Admins)
CREATE POLICY "Allow authenticated users full access on personal_info" ON public.personal_info FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users full access on skills" ON public.skills FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users full access on experiences" ON public.experiences FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users full access on projects" ON public.projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users full access on social_links" ON public.social_links FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users full access on stats" ON public.stats FOR ALL USING (auth.role() = 'authenticated');

-- Storage setup for avatars/images
INSERT INTO storage.buckets (id, name, public) VALUES ('public', 'public', true) ON CONFLICT DO NOTHING;

CREATE POLICY "Avatar images are publicly accessible."
  ON storage.objects FOR SELECT
  USING ( bucket_id = 'public' );

CREATE POLICY "Anyone can upload an avatar."
  ON storage.objects FOR INSERT
  WITH CHECK ( bucket_id = 'public' AND auth.role() = 'authenticated' );

CREATE POLICY "Anyone can update an avatar."
  ON storage.objects FOR UPDATE
  WITH CHECK ( bucket_id = 'public' AND auth.role() = 'authenticated' );

CREATE POLICY "Anyone can delete an avatar."
  ON storage.objects FOR DELETE
  USING ( bucket_id = 'public' AND auth.role() = 'authenticated' );
