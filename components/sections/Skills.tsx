"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Code2, FileCode, Paintbrush, Zap, Layers,
  Server, Terminal, Database, GitBranch, Globe,
  Box, Rocket, Code, Palette,
  LayoutGrid, Monitor, Pen,
} from "lucide-react";
import { skills as staticSkills } from "@/data/content";
import type { Skill } from "@/types";

type DbSkill = { id?: string; name: string; icon: string; category: string; level: number; };

const iconMap: Record<string, React.ElementType> = {
  Code2, FileCode, Paintbrush, Zap, Layers,
  Server, Terminal, Database, GitBranch, Globe,
  Github: Code2, Box, Rocket, Code, Palette,
  LayoutGrid, Monitor, Figma: Pen,
};

const categories = ["all", "frontend", "backend", "tools", "design"] as const;
type Category = (typeof categories)[number];

const categoryLabels: Record<Category, string> = {
  all: "All Skills",
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools",
  design: "Design",
};

const categoryColors: Record<string, string> = {
  frontend: "#4f9dff",
  backend: "#a78bfa",
  tools: "#22d3ee",
  design: "#f472b6",
};

function SkillCard({ skill, index }: { skill: Skill; index: number }) {
  const Icon = iconMap[skill.icon] || Code2;
  const color = categoryColors[skill.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-card rounded-xl p-5 group cursor-default"
      style={{
        border: `1px solid ${color}15`,
        transition: "border-color 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = `${color}40`;
        e.currentTarget.style.boxShadow = `0 8px 30px ${color}12`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = `${color}15`;
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:scale-110"
          style={{
            background: `${color}15`,
            border: `1px solid ${color}25`,
          }}
        >
          <Icon size={18} style={{ color }} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p
            className="font-semibold text-sm mb-2 truncate"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
          >
            {skill.name}
          </p>

          {/* Skill level bar */}
          <div
            className="h-1 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.06)" }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${(skill.level / 5) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.05 + 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
            />
          </div>
          <p className="text-xs mt-1.5" style={{ color: "#3a3a55" }}>
            {["", "Beginner", "Basic", "Intermediate", "Advanced", "Expert"][skill.level]}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills({ skills: dbSkills }: { skills?: DbSkill[] | null }) {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const allSkills = (dbSkills && dbSkills.length > 0) ? dbSkills as unknown as Skill[] : staticSkills;

  const filtered = activeCategory === "all"
    ? allSkills
    : allSkills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
      style={{ background: "#0a0a0f" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-1/2 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(79,157,255,0.05)", transform: "translateY(-50%)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="section-label mb-3">What I Know</p>
          <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: "#f0f0f8" }}>
            Skills &{" "}
            <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                background:
                  activeCategory === cat
                    ? "linear-gradient(135deg, rgba(79,157,255,0.2), rgba(167,139,250,0.2))"
                    : "rgba(255,255,255,0.04)",
                border:
                  activeCategory === cat
                    ? "1px solid rgba(79,157,255,0.3)"
                    : "1px solid rgba(255,255,255,0.06)",
                color: activeCategory === cat ? "#4f9dff" : "#8888a8",
              }}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill as Skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
