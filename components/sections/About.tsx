"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, GraduationCap, Heart } from "lucide-react";
import { personalInfo as staticInfo, stats as staticStats } from "@/data/content";

type DbPersonalInfo = { location?: string; bio?: string[]; available_for_work?: boolean; avatar_url?: string; name_short?: string; } | null;
type DbStat = { label: string; value: string; };

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function About({ personalInfo: dbInfo, stats: dbStats }: { personalInfo?: DbPersonalInfo, stats?: DbStat[] | null }) {
  const personalInfo = {
    location: dbInfo?.location ?? staticInfo.location,
    bio: dbInfo?.bio ?? staticInfo.bio,
    available_for_work: dbInfo?.available_for_work ?? staticInfo.availableForWork,
    avatar_url: dbInfo?.avatar_url || null,
    name_short: dbInfo?.name_short || staticInfo.nameShort,
  };
  const stats = (dbStats && dbStats.length > 0) ? dbStats : staticStats;
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d0d14 0%, #0a0a0f 100%)" }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute top-1/2 left-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(167,139,250,0.05)", transform: "translateY(-50%)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="section-label mb-3">About Me</p>
          <h2
            className="text-4xl sm:text-5xl font-bold"
            style={{ color: "#f0f0f8" }}
          >
            Passion Meets{" "}
            <span className="text-gradient">Precision</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Avatar + Info cards */}
          <div className="flex flex-col gap-6">
            {/* Avatar */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div
                className="w-full aspect-square max-w-xs mx-auto md:mx-0 rounded-2xl relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(79,157,255,0.1), rgba(167,139,250,0.1))",
                  border: "1px solid rgba(79,157,255,0.15)",
                }}
              >
                {personalInfo.avatar_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img 
                    src={personalInfo.avatar_url} 
                    alt="Profile Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                    <div
                      className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        background: "linear-gradient(135deg, rgba(79,157,255,0.3), rgba(167,139,250,0.3))",
                        border: "2px solid rgba(79,157,255,0.3)",
                        color: "#4f9dff",
                      }}
                    >
                      {personalInfo.name_short}
                    </div>
                    <p className="text-sm" style={{ color: "#555570" }}>
                      Replace with your photo
                    </p>
                    <p className="text-xs" style={{ color: "#3a3a55" }}>
                      Use next/image component
                    </p>
                  </div>
                )}

                {/* Glow corners */}
                <div
                  className="absolute top-0 right-0 w-16 h-16 blur-2xl"
                  style={{ background: "rgba(79,157,255,0.3)" }}
                />
                <div
                  className="absolute bottom-0 left-0 w-16 h-16 blur-2xl"
                  style={{ background: "rgba(167,139,250,0.25)" }}
                />
              </div>
            </motion.div>

            {/* Quick info cards */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: MapPin, label: "Location", value: personalInfo.location, color: "#4f9dff" },
                { icon: Briefcase, label: "Status", value: "Open to Work", color: "#22d3ee" },
                { icon: GraduationCap, label: "Education", value: "S1 Informatika", color: "#a78bfa" },
                { icon: Heart, label: "Hobbies", value: "Code & Design", color: "#f472b6" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-card rounded-xl p-4"
                  style={{ border: `1px solid ${item.color}20` }}
                >
                  <item.icon size={16} style={{ color: item.color }} className="mb-2" />
                  <p className="text-xs mb-0.5" style={{ color: "#555570" }}>
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "#f0f0f8", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Bio text + Stats */}
          <div>
            {personalInfo.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="text-base leading-relaxed mb-5"
                style={{ color: i === 0 ? "#c0c0d8" : "#8888a8" }}
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-4 mt-8"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-xl p-5 text-center"
                  style={{ border: "1px solid rgba(79,157,255,0.1)" }}
                >
                  <div
                    className="text-3xl font-bold mb-1"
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
                  <div className="text-xs" style={{ color: "#555570" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
