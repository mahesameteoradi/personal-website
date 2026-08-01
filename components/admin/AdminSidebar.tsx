"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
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
  LogOut,
  Menu,
  X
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
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar on route change for mobile
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <>
      {/* Mobile Header */}
      <div 
        className="lg:hidden fixed top-0 left-0 right-0 h-16 border-b z-40 flex items-center justify-between px-6"
        style={{ 
          background: "rgba(10,10,15,0.95)",
          borderColor: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)"
        }}
      >
        <h2 
          className="text-lg font-bold"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
        >
          CMS <span className="text-gradient">Admin</span>
        </h2>
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 text-[#8888a8] hover:text-white transition-colors rounded-lg"
          style={{ background: "rgba(255,255,255,0.05)" }}
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <div 
        className={`w-64 h-screen fixed left-0 top-0 border-r flex flex-col z-50 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ 
          background: "rgba(10,10,15,0.95)",
          borderColor: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)"
        }}
      >
        <div className="p-6 border-b flex justify-between items-center" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <h2 
            className="text-lg font-bold"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
          >
            CMS <span className="text-gradient">Admin</span>
          </h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1 text-[#8888a8] hover:text-white transition-colors rounded-lg"
          >
            <X size={20} />
          </button>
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

        <div className="p-4 border-t bg-[#0a0a0f]" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors hover:bg-white/5 text-[#8888a8] hover:text-[#f0f0f8]"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>
    </>
  );
}
