"use client";

import { motion } from "framer-motion";
import { Camera } from "lucide-react";

type Hobby = {
  id: string;
  title: string;
  description: string;
  photo_url: string;
  photo_position?: string | null;
  date_taken: string | null;
};

export default function Hobbies({ hobbies }: { hobbies?: Hobby[] | null }) {
  const displayHobbies = hobbies || [];

  return (
    <section id="hobbies" className="section-padding relative">
      {/* Background styling */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20"
          style={{ background: "#4f9dff" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              background: "rgba(79,157,255,0.1)",
              border: "1px solid rgba(79,157,255,0.2)",
              color: "#4f9dff",
            }}
          >
            <Camera size={14} />
            <span>Through My Lens</span>
          </div>
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
          >
            My <span className="text-gradient">Hobbies</span>
          </h2>
          <p className="text-[#8888a8] max-w-2xl mx-auto">
            A glimpse into my life outside of coding. Here are some moments I've captured and passions I pursue.
          </p>
        </motion.div>

        {/* Masonry Layout via CSS columns */}
        {displayHobbies.length === 0 ? (
          <div className="text-center text-[#8888a8] py-12 glass-card rounded-2xl border border-[#ffffff10]">
            No hobbies added yet. Add some in the Admin Dashboard!
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {displayHobbies.map((hobby, index) => (
            <motion.div
              key={hobby.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden glass-card"
              style={{ border: "1px solid rgba(255,255,255,0.05)" }}
            >
              {hobby.photo_url && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={hobby.photo_url}
                  alt={hobby.title}
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                  style={{ objectPosition: hobby.photo_position || "center" }}
                  loading="lazy"
                />
              )}
              
              <div 
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/90 via-[#0a0a0f]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6"
              >
                <h3 className="text-lg font-bold mb-1 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {hobby.title}
                </h3>
                {hobby.date_taken && (
                  <p className="text-xs text-[#a78bfa] mb-2">{new Date(hobby.date_taken).toLocaleDateString()}</p>
                )}
                <p className="text-sm text-gray-300 line-clamp-3">
                  {hobby.description}
                </p>
              </div>
            </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
