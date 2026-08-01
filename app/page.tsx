import { createClient } from "@/lib/supabase/server";
import LoadingScreen from "@/components/ui/LoadingScreen";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Hobbies from "@/components/sections/Hobbies";
import Activities from "@/components/sections/Activities";
import Contact from "@/components/sections/Contact";
import MusicPlayer from "@/components/ui/MusicPlayer";

export const revalidate = 0; // Disable cache so it always fetches fresh data

async function getAllData() {
  try {
    const supabase = await createClient();
    const [
      { data: personalInfo },
      { data: skills },
      { data: experiences },
      { data: projects },
      { data: socialLinks },
      { data: stats },
      { data: hobbies },
      { data: activities },
      { data: music },
    ] = await Promise.all([
      supabase.from("personal_info").select("*").single(),
      supabase.from("skills").select("*").order("order_index"),
      supabase.from("experiences").select("*").order("order_index"),
      supabase.from("projects").select("*").order("order_index"),
      supabase.from("social_links").select("*").order("order_index"),
      supabase.from("stats").select("*").order("order_index"),
      supabase.from("hobbies").select("*").order("order_index"),
      supabase.from("activities").select("*").order("order_index"),
      supabase.from("music").select("*").order("order_index"),
    ]);

    return { personalInfo, skills, experiences, projects, socialLinks, stats, hobbies, activities, music };
  } catch {
    // Return nulls if Supabase is not configured yet
    return {
      personalInfo: null,
      skills: null,
      experiences: null,
      projects: null,
      socialLinks: null,
      stats: null,
      hobbies: null,
      activities: null,
      music: null,
    };
  }
}

export default async function Home() {
  const { personalInfo, skills, experiences, projects, socialLinks, stats, hobbies, activities, music } =
    await getAllData();

  return (
    <>
      {/* Loading screen overlay */}
      <LoadingScreen personalInfo={personalInfo} />

      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Sticky navigation */}
      <Navbar personalInfo={personalInfo} />

      {/* Main content */}
      <main>
        <Hero personalInfo={personalInfo} />
        <About personalInfo={personalInfo} stats={stats} />
        <Skills skills={skills} />
        <Experience experiences={experiences} />
        <Projects projects={projects} />
        <Hobbies hobbies={hobbies} />
        <Activities activities={activities} />
        <Contact personalInfo={personalInfo} socialLinks={socialLinks} />
      </main>

      {/* Footer */}
      <Footer personalInfo={personalInfo} socialLinks={socialLinks} />

      {/* Persistent Music Player */}
      <MusicPlayer tracks={music} />
    </>
  );
}

