"use client";

import { motion } from "framer-motion";
import { ArrowUp, Heart, Globe, Code2, Share2, Camera, Mail } from "lucide-react";
import { personalInfo as staticInfo, socialLinks as staticLinks } from "@/data/content";

const iconMap: Record<string, React.ElementType> = {
  Github: Code2,
  Linkedin: Globe,
  Twitter: Share2,
  Instagram: Camera,
  Mail,
  Code2,
  Globe,
  Share2,
  Camera,
};

type DbPersonalInfo = { name?: string; } | null;
type DbSocialLink = { id?: string; name: string; url: string; icon: string; };

export default function Footer({ personalInfo: dbInfo, socialLinks: dbLinks }: { personalInfo?: DbPersonalInfo, socialLinks?: DbSocialLink[] | null }) {
  const personalInfo = { name: dbInfo?.name ?? staticInfo.name };
  const socialLinks = (dbLinks && dbLinks.length > 0) ? dbLinks : staticLinks;
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{
        background: "#0a0a0f",
        borderColor: "rgba(255,255,255,0.06)",
      }}
    >
      {/* Top decorative line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #4f9dff, transparent)" }}
      />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left — Logo + tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center sm:items-start gap-2"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: "linear-gradient(135deg, rgba(79,157,255,0.2), rgba(167,139,250,0.2))",
                  border: "1px solid rgba(79,157,255,0.25)",
                  color: "#4f9dff",
                }}
              >
                NK
              </div>
              <span
                className="text-sm font-semibold"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
              >
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs flex items-center gap-1" style={{ color: "#555570" }}>
              Made with <Heart size={10} className="text-red-400" fill="currentColor" /> & lots of coffee
            </p>
          </motion.div>

          {/* Center — Social links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-3"
          >
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon] || Mail;
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    color: "#555570",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#4f9dff";
                    e.currentTarget.style.borderColor = "rgba(79,157,255,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#555570";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  }}
                  aria-label={link.name}
                >
                  <Icon size={14} />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Right — Back to top */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center sm:items-end gap-2"
          >
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 text-xs font-medium px-4 py-2 rounded-lg transition-all duration-200"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background: "rgba(79,157,255,0.08)",
                border: "1px solid rgba(79,157,255,0.2)",
                color: "#4f9dff",
              }}
              id="back-to-top"
              aria-label="Back to top"
            >
              <ArrowUp size={13} />
              Back to top
            </motion.button>
            <p className="text-xs" style={{ color: "#3a3a55" }}>
              © {year} {personalInfo.name}. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
