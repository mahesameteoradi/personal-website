import { createClient } from "@/lib/supabase/server";
import { 
  Users, Code2, Briefcase, FolderGit2, Share2, BarChart 
} from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const supabase = await createClient();
  
  // Fetch some counts for the dashboard
  const [
    { count: skillsCount },
    { count: experiencesCount },
    { count: projectsCount },
    { data: personalInfo }
  ] = await Promise.all([
    supabase.from('skills').select('*', { count: 'exact', head: true }),
    supabase.from('experiences').select('*', { count: 'exact', head: true }),
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase.from('personal_info').select('name').single()
  ]);

  const cards = [
    { title: "Personal Info", icon: Users, href: "/admin/personal-info", desc: "Manage your profile, bio, and role." },
    { title: "Skills", icon: Code2, href: "/admin/skills", count: skillsCount || 0, desc: "Manage your technical skills and expertise." },
    { title: "Experience", icon: Briefcase, href: "/admin/experience", count: experiencesCount || 0, desc: "Update your work history and education." },
    { title: "Projects", icon: FolderGit2, href: "/admin/projects", count: projectsCount || 0, desc: "Add or edit portfolio projects." },
    { title: "Social Links", icon: Share2, href: "/admin/social-links", desc: "Update your social media profiles." },
    { title: "Stats", icon: BarChart, href: "/admin/stats", desc: "Edit your highlight statistics." },
  ];

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-3xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Welcome back, {personalInfo?.name || 'Admin'}
        </h1>
        <p className="text-[#8888a8] mt-2">
          Manage your portfolio content here. Changes will be reflected immediately on the public site.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link 
              key={card.href}
              href={card.href}
              className="glass-card p-6 rounded-2xl hover:-translate-y-1 transition-transform duration-200 group"
              style={{ border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                  style={{ 
                    background: "rgba(79,157,255,0.1)", 
                    border: "1px solid rgba(79,157,255,0.2)",
                    color: "#4f9dff"
                  }}
                >
                  <Icon size={24} />
                </div>
                {card.count !== undefined && (
                  <span className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {card.count}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#4f9dff] transition-colors">
                {card.title}
              </h3>
              <p className="text-sm text-[#8888a8]">
                {card.desc}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
