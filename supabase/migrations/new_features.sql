-- Table: hobbies
CREATE TABLE IF NOT EXISTS public.hobbies (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    title text NOT NULL,
    description text NOT NULL,
    photo_url text NOT NULL,
    date_taken date,
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Table: activities
CREATE TABLE IF NOT EXISTS public.activities (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    title text NOT NULL,
    description text NOT NULL,
    photo_url text NOT NULL,
    date_taken date,
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Table: music
CREATE TABLE IF NOT EXISTS public.music (
    id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
    title text NOT NULL,
    artist text NOT NULL,
    audio_url text NOT NULL,
    cover_url text,
    order_index integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

-- Enable RLS for all new tables
ALTER TABLE public.hobbies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.music ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Allow public read access on hobbies" ON public.hobbies FOR SELECT USING (true);
CREATE POLICY "Allow public read access on activities" ON public.activities FOR SELECT USING (true);
CREATE POLICY "Allow public read access on music" ON public.music FOR SELECT USING (true);

-- Allow full access to authenticated users only (Admins)
CREATE POLICY "Allow authenticated users full access on hobbies" ON public.hobbies FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users full access on activities" ON public.activities FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow authenticated users full access on music" ON public.music FOR ALL USING (auth.role() = 'authenticated');
