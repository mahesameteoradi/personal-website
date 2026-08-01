"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, MapPin, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { experiences as staticExperiences } from "@/data/content";
import type { Experience } from "@/types";

type DbExperience = { id: string; type: string; title: string; company: string; location: string; period: string; description: string[]; tags: string[]; order_index?: number; };

function TimelineItem({
  exp,
  index,
}: {
  exp: Experience;
  index: number;
}) {
  const [expanded, setExpanded] = useState(index === 0);
  const isLeft = index % 2 === 0;
  const Icon = exp.type === "work" ? Briefcase : GraduationCap;
  const color = exp.type === "work" ? "#4f9dff" : "#a78bfa";

  return (
    <div className="relative flex items-start gap-6 md:gap-8">
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        {/* Dot */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 z-10"
          style={{
            background: `linear-gradient(135deg, ${color}25, ${color}15)`,
            border: `2px solid ${color}50`,
            boxShadow: `0 0 16px ${color}25`,
          }}
        >
          <Icon size={16} style={{ color }} />
        </motion.div>

        {/* Vertical line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
          className="w-px flex-1 mt-2 origin-top"
          style={{
            background: `linear-gradient(180deg, ${color}40, transparent)`,
            minHeight: "40px",
          }}
        />
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        className="glass-card rounded-2xl p-6 flex-1 mb-6 group"
        style={{ border: `1px solid ${color}15` }}
      >
        {/* Type badge */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              background: `${color}15`,
              color,
              border: `1px solid ${color}25`,
            }}
          >
            {exp.type === "work" ? "Work" : "Education"}
          </span>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: "#555570" }}>
            <Calendar size={12} />
            {exp.period}
          </div>
        </div>

        {/* Title & company */}
        <h3
          className="text-lg font-bold mb-1"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
        >
          {exp.title}
        </h3>
        <p className="font-semibold text-sm mb-1" style={{ color }}>
          {exp.company}
        </p>
        <div className="flex items-center gap-1.5 text-xs mb-4" style={{ color: "#555570" }}>
          <MapPin size={11} />
          {exp.location}
        </div>

        {/* Description (expandable) */}
        <motion.div
          animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <ul className="space-y-2 mb-4">
            {exp.description.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: "#8888a8" }}>
                <span
                  className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                  style={{ background: color }}
                />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {exp.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-0.5 rounded"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "#6888a8",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs font-medium transition-colors duration-200"
          style={{ color: "#555570", fontFamily: "'Space Grotesk', sans-serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = color)}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#555570")}
        >
          {expanded ? (
            <>
              <ChevronUp size={13} /> Show less
            </>
          ) : (
            <>
              <ChevronDown size={13} /> Show details
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}

export default function Experience({ experiences: dbExperiences }: { experiences?: DbExperience[] | null }) {
  const experiences = (dbExperiences && dbExperiences.length > 0) ? dbExperiences as unknown as Experience[] : staticExperiences;
  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #0d0d14 100%)" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-1/3 left-1/2 w-96 h-96 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"
        style={{ background: "rgba(79,157,255,0.04)" }}
      />

      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="section-label mb-3">My Journey</p>
          <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: "#f0f0f8" }}>
            Experience &{" "}
            <span className="text-gradient">Education</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div>
          {experiences.map((exp, i) => (
            <TimelineItem key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
