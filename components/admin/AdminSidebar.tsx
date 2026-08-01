"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  User, 
  Code2, 
  Briefcase, 
  FolderGit2, 
  Share2, 
  BarChart,
  Camera,
  Music,
  Calendar,
  LogOut
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Personal Info", href: "/admin/personal-info", icon: User },
  { name: "Skills", href: "/admin/skills", icon: Code2 },
  { name: "Experience", href: "/admin/experience", icon: Briefcase },
  { name: "Projects", href: "/admin/projects", icon: FolderGit2 },
  { name: "Social Links", href: "/admin/social-links", icon: Share2 },
  { name: "Stats", href: "/admin/stats", icon: BarChart },
  { name: "Hobbies", href: "/admin/hobbies", icon: Camera },
  { name: "Activities", href: "/admin/activities", icon: Calendar },
  { name: "Music", href: "/admin/music", icon: Music },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div 
      className="w-64 h-screen fixed left-0 top-0 border-r flex flex-col"
      style={{ 
        background: "rgba(10,10,15,0.95)",
        borderColor: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)"
      }}
    >
      <div className="p-6 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <h2 
          className="text-lg font-bold"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
        >
          CMS <span className="text-gradient">Admin</span>
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className="relative px-4 py-3 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors"
              style={{
                color: isActive ? "#f0f0f8" : "#8888a8",
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: "rgba(79,157,255,0.1)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon size={18} className="relative z-10" style={{ color: isActive ? "#4f9dff" : "currentColor" }} />
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors hover:bg-white/5 text-[#8888a8] hover:text-[#f0f0f8]"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
