"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code2, ArrowRight } from "lucide-react";
import { projects as staticProjects } from "@/data/content";
import type { Project } from "@/types";

type DbProject = { id: string; title: string; description: string; tags: string[]; live_url?: string | null; github_url?: string | null; featured: boolean; gradient: string; order_index?: number; };

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6 }}
      className="glass-card rounded-2xl overflow-hidden group relative"
      style={{ border: "1px solid rgba(255,255,255,0.07)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Card visual header */}
      <div
        className="h-44 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.gradient.replace("from-", "").replace("to-", "")})`,
        }}
      >
        {/* Gradient fill */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`}
          style={{ opacity: 0.8 }}
        />

        {/* Animated grid overlay */}
        <div
          className="absolute inset-0 grid-pattern opacity-30"
          style={{ maskImage: "linear-gradient(to bottom, transparent, black)" }}
        />

        {/* Project number */}
        <div
          className="absolute top-4 left-4 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            background: "rgba(0,0,0,0.4)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div
            className="absolute top-4 right-4 text-xs font-semibold px-2 py-1 rounded-full"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              background: "rgba(79,157,255,0.2)",
              border: "1px solid rgba(79,157,255,0.3)",
              color: "#4f9dff",
            }}
          >
            Featured
          </div>
        )}

        {/* Hover overlay with links */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center gap-4"
              style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(79,157,255,0.2)",
                    border: "1px solid rgba(79,157,255,0.4)",
                    color: "#4f9dff",
                  }}
                  aria-label="Live demo"
                >
                  <ExternalLink size={16} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "#f0f0f8",
                  }}
                  aria-label="GitHub repository"
                >
                  <Code2 size={16} />
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card content */}
      <div className="p-6">
        <h3
          className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors duration-200"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
        >
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "#8888a8" }}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 4).map((tag) => (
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
          {project.tags.length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded" style={{ color: "#555570" }}>
              +{project.tags.length - 4} more
            </span>
          )}
        </div>

        {/* Footer link */}
        <a
          href={project.liveUrl || project.githubUrl || "#"}
          className="flex items-center gap-1.5 text-xs font-medium transition-all duration-200 group/link"
          style={{ color: "#555570", fontFamily: "'Space Grotesk', sans-serif" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#4f9dff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#555570")}
        >
          View Project
          <ArrowRight size={12} className="transition-transform duration-200 group-hover/link:translate-x-1" />
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects({ projects: dbProjects }: { projects?: DbProject[] | null }) {
  const [showAll, setShowAll] = useState(false);
  const projects = (dbProjects && dbProjects.length > 0) ? dbProjects as unknown as Project[] : staticProjects;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const displayed = showAll ? projects : featured;

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      style={{ background: "#0a0a0f" }}
    >
      {/* Background accent */}
      <div
        className="absolute bottom-0 left-1/2 w-96 h-96 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"
        style={{ background: "rgba(167,139,250,0.05)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
        >
          <div>
            <p className="section-label mb-3">What I&apos;ve Built</p>
            <h2 className="text-4xl sm:text-5xl font-bold" style={{ color: "#f0f0f8" }}>
              Featured{" "}
              <span className="text-gradient">Projects</span>
            </h2>
          </div>
          <p className="text-sm" style={{ color: "#8888a8", maxWidth: "280px" }}>
            A curated selection of projects that showcase my skills and passion for building great products.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {displayed.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* Show more / less button */}
        {others.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="btn-outline"
            >
              {showAll ? "Show Less" : `Show All Projects (${projects.length})`}
              <ArrowRight
                size={15}
                className={`transition-transform duration-200 ${showAll ? "rotate-90" : ""}`}
              />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
