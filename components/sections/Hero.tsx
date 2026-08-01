"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Sparkles, MapPin } from "lucide-react";
import { personalInfo as staticInfo } from "@/data/content";

type PersonalInfoProp = {
  name?: string;
  name_short?: string;
  role?: string;
  tagline?: string;
  location?: string;
  available_for_work?: boolean;
  avatar_url?: string;
  avatar_position?: string;
} | null;

// Animated text that reveals letter by letter
function AnimatedTitle({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center md:justify-start">
      {words.map((word, wi) => (
        <div key={wi} className="overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.7,
              delay: 2.6 + wi * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </div>
      ))}
    </div>
  );
}

// Pre-computed dot data — static to prevent SSR/client hydration mismatch
// (Math.random() produces different values on server vs client)
const COLORS = ["#4f9dff", "#a78bfa", "#22d3ee"] as const;
const DOTS = [
  { left: "56%",  top: "15%",  opacity: 0.40, duration: 2.8, delay: 0.0 },
  { left: "23%",  top: "80%",  opacity: 0.45, duration: 3.5, delay: 1.2 },
  { left: "78%",  top: "45%",  opacity: 0.35, duration: 2.2, delay: 0.8 },
  { left: "12%",  top: "30%",  opacity: 0.50, duration: 4.0, delay: 2.1 },
  { left: "88%",  top: "60%",  opacity: 0.38, duration: 3.1, delay: 0.5 },
  { left: "40%",  top: "85%",  opacity: 0.42, duration: 2.6, delay: 3.3 },
  { left: "65%",  top: "22%",  opacity: 0.33, duration: 3.8, delay: 1.7 },
  { left: "19%",  top: "68%",  opacity: 0.48, duration: 2.4, delay: 0.3 },
  { left: "82%",  top: "14%",  opacity: 0.36, duration: 4.2, delay: 2.6 },
  { left: "35%",  top: "52%",  opacity: 0.44, duration: 3.0, delay: 1.0 },
  { left: "72%",  top: "78%",  opacity: 0.30, duration: 2.9, delay: 3.8 },
  { left: "50%",  top: "38%",  opacity: 0.52, duration: 3.6, delay: 0.7 },
  { left: "28%",  top: "12%",  opacity: 0.41, duration: 2.3, delay: 2.9 },
  { left: "91%",  top: "33%",  opacity: 0.37, duration: 4.5, delay: 1.4 },
  { left: "15%",  top: "55%",  opacity: 0.46, duration: 2.7, delay: 0.2 },
  { left: "60%",  top: "70%",  opacity: 0.34, duration: 3.3, delay: 3.0 },
  { left: "44%",  top: "20%",  opacity: 0.49, duration: 2.5, delay: 1.6 },
  { left: "75%",  top: "48%",  opacity: 0.39, duration: 3.9, delay: 0.9 },
  { left: "08%",  top: "75%",  opacity: 0.43, duration: 2.1, delay: 2.3 },
  { left: "55%",  top: "90%",  opacity: 0.31, duration: 4.1, delay: 1.1 },
].map((d, i) => ({ ...d, color: COLORS[i % 3] }));

// Floating animated grid dots
function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 grid-pattern opacity-40"
        style={{ maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)" }}
      />

      {/* Animated orbs */}
      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full blur-[80px]"
        style={{ background: "rgba(79,157,255,0.12)" }}
      />
      <motion.div
        animate={{
          x: [0, -40, 0],
          y: [0, 30, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full blur-[100px]"
        style={{ background: "rgba(167,139,250,0.1)" }}
      />
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="absolute top-1/2 right-1/3 w-60 h-60 rounded-full blur-[70px]"
        style={{ background: "rgba(34,211,238,0.06)" }}
      />

      {/* Scattered dots — positions pre-computed to avoid SSR/client hydration mismatch */}
      {DOTS.map((dot, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            background: dot.color,
            left: dot.left,
            top: dot.top,
            opacity: dot.opacity,
          }}
          animate={{
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            delay: dot.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero({ personalInfo: dbInfo }: { personalInfo?: PersonalInfoProp }) {
  const personalInfo = {
    name: dbInfo?.name ?? staticInfo.name,
    name_short: dbInfo?.name_short ?? staticInfo.nameShort,
    role: dbInfo?.role ?? staticInfo.role,
    tagline: dbInfo?.tagline ?? staticInfo.tagline,
    location: dbInfo?.location ?? staticInfo.location,
    available_for_work: dbInfo?.available_for_work ?? staticInfo.availableForWork,
    avatar_url: dbInfo?.avatar_url || null,
    avatar_position: dbInfo?.avatar_position || "center",
  };
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0a0f 0%, #0d0d14 100%)" }}
    >
      <GridBackground />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-16">
          {/* Left — Text */}
          <div className="flex-1 text-center md:text-left">
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 2.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm mb-8"
              style={{
                background: "rgba(79,157,255,0.08)",
                border: "1px solid rgba(79,157,255,0.2)",
                color: "#8888a8",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              <motion.span
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full"
                style={{ background: "#22d3ee", boxShadow: "0 0 6px #22d3ee" }}
              />
              <span style={{ color: "#b0b0c8" }}>
                Available for new projects
              </span>
              <MapPin size={12} style={{ color: "#4f9dff" }} />
              <span style={{ color: "#6888a8", fontSize: "0.8rem" }}>
                {personalInfo.location}
              </span>
            </motion.div>

            {/* Main heading */}
            <div
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold mb-4"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "-0.03em",
                lineHeight: 1,
                color: "#f0f0f8",
              }}
            >
              <AnimatedTitle text={personalInfo.name} />
            </div>

            {/* Role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 3.0 }}
              className="mb-8"
            >
              <span
                className="text-xl sm:text-2xl font-medium"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: "linear-gradient(135deg, #4f9dff, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {personalInfo.role}
              </span>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 3.2 }}
              className="text-lg mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed whitespace-pre-line"
              style={{ color: "#8888a8" }}
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 3.4 }}
              className="flex flex-wrap items-center gap-4 justify-center md:justify-start"
            >
              <motion.button
                onClick={() =>
                  document
                    .querySelector("#projects")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-primary"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <Sparkles size={16} />
                View My Work
              </motion.button>
              <motion.button
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-outline"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 3.6 }}
              className="flex flex-wrap gap-8 mt-12 justify-center md:justify-start"
            >
              {[
                { value: "3+", label: "Years Exp." },
                { value: "40+", label: "Projects" },
                { value: "25+", label: "Clients" },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div
                    className="text-2xl font-bold"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      background: "linear-gradient(135deg, #4f9dff, #a78bfa)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: "#555570" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Visual card */}
          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 3.0, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:flex flex-col gap-4 w-72 lg:w-80 flex-shrink-0"
          >
            {/* Profile card */}
            <div
              className="glass-card rounded-2xl p-6 relative overflow-hidden"
              style={{ boxShadow: "0 0 40px rgba(79,157,255,0.06)" }}
            >
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[50px]"
                style={{ background: "rgba(79,157,255,0.2)" }}
              />
              <div className="relative z-10">
                {/* Avatar */}
                {personalInfo.avatar_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={personalInfo.avatar_url}
                    alt="Avatar"
                    className="w-16 h-16 rounded-2xl mb-4 object-cover"
                    style={{ 
                      border: "1px solid rgba(79,157,255,0.3)",
                      objectPosition: personalInfo.avatar_position || "center"
                    }}
                  />
                ) : (
                  <div
                    className="w-16 h-16 rounded-2xl mb-4 flex items-center justify-center text-2xl font-bold"
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      background: "linear-gradient(135deg, rgba(79,157,255,0.25), rgba(167,139,250,0.25))",
                      border: "1px solid rgba(79,157,255,0.3)",
                      color: "#4f9dff",
                    }}
                  >
                     {personalInfo.name_short ?? "NK"}
                  </div>
                )}
                <p
                  className="font-semibold text-base"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
                >
                  {personalInfo.name}
                </p>
                <p className="text-sm mt-1" style={{ color: "#8888a8" }}>
                  {personalInfo.role}
                </p>
                <div
                  className="flex items-center gap-1.5 mt-3 text-xs"
                  style={{ color: "#555570" }}
                >
                  <MapPin size={10} />
                  {personalInfo.location}
                </div>
              </div>
            </div>

            {/* Floating tech tags */}
            {[
              { label: "Next.js 15", delay: 0.1, color: "#4f9dff" },
              { label: "TypeScript", delay: 0.2, color: "#a78bfa" },
              { label: "Framer Motion", delay: 0.3, color: "#22d3ee" },
              { label: "Tailwind CSS", delay: 0.4, color: "#4f9dff" },
            ].map((tag) => (
              <motion.div
                key={tag.label}
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3 + tag.delay * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: tag.delay * 3,
                }}
                className="glass-card rounded-lg px-3 py-2 text-xs font-medium self-start"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: tag.color,
                  border: `1px solid ${tag.color}30`,
                }}
              >
                {tag.label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
        onClick={() =>
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
        aria-label="Scroll to about"
      >
        <span
          className="text-xs font-medium tracking-widest uppercase"
          style={{ color: "#555570", fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="group-hover:text-blue-400 transition-colors"
          style={{ color: "#555570" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
