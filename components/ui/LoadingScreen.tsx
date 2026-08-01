"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { personalInfo as staticInfo } from "@/data/content";

type DbPersonalInfo = { name?: string; name_short?: string; avatar_url?: string; } | null;

export default function LoadingScreen({ personalInfo: dbInfo }: { personalInfo?: DbPersonalInfo }) {
  const [loading, setLoading] = useState(true);
  
  const personalInfo = {
    name: dbInfo?.name || staticInfo.name,
    name_short: dbInfo?.name_short || staticInfo.nameShort,
    avatar_url: dbInfo?.avatar_url || null,
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[999] flex items-center justify-center"
          style={{ backgroundColor: "#0a0a0f" }}
        >
          {/* Radial glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(79,157,255,0.08) 0%, transparent 70%)",
            }}
          />

          <div className="flex flex-col items-center gap-8">
            {/* Logo / Initials */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className="relative"
            >
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background:
                    "linear-gradient(135deg, rgba(79,157,255,0.2), rgba(167,139,250,0.2))",
                  border: "1px solid rgba(79,157,255,0.3)",
                  color: "#4f9dff",
                  boxShadow:
                    "0 0 30px rgba(79,157,255,0.2), 0 0 80px rgba(79,157,255,0.05)",
                }}
              >
                {personalInfo.avatar_url ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={personalInfo.avatar_url} alt="Profile Avatar" className="w-full h-full object-cover rounded-2xl" />
                ) : (
                  <>{personalInfo.name_short}</>
                )}
              </div>
              {/* Pulse rings */}
              <motion.div
                animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-2xl"
                style={{ border: "1px solid rgba(79,157,255,0.3)" }}
              />
              <motion.div
                animate={{ scale: [1, 1.8], opacity: [0.2, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay: 0.3,
                }}
                className="absolute inset-0 rounded-2xl"
                style={{ border: "1px solid rgba(167,139,250,0.2)" }}
              />
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <p
                className="text-xl font-semibold tracking-tight"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "#f0f0f8",
                }}
              >
                {personalInfo.name}
              </p>
              <p className="text-sm mt-1" style={{ color: "#8888a8" }}>
                Portfolio
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="w-48 h-[2px] rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #4f9dff, #a78bfa)",
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
