"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X, Maximize2, Share2, Heart, Calendar } from "lucide-react";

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
  const [selectedHobby, setSelectedHobby] = useState<Hobby | null>(null);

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
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
            {displayHobbies.map((hobby, index) => (
            <motion.div
              key={hobby.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="break-inside-avoid mb-6 relative group rounded-2xl overflow-hidden glass-card cursor-pointer"
              style={{ border: "1px solid rgba(255,255,255,0.05)" }}
              onClick={() => setSelectedHobby(hobby)}
            >
              <div className="relative overflow-hidden bg-black/20">
                {hobby.photo_url && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={hobby.photo_url}
                    alt={hobby.title}
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
                    style={{ objectPosition: hobby.photo_position || "center" }}
                    loading="lazy"
                  />
                )}
                
                {/* Hover Overlay */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-5"
                >
                  <div className="flex justify-end transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/40 transition-colors shadow-lg">
                      <Maximize2 size={18} />
                    </div>
                  </div>
                  
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold mb-1 text-white drop-shadow-md" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {hobby.title}
                    </h3>
                    {hobby.date_taken && (
                      <p className="text-xs text-[#a78bfa] mb-2 font-medium drop-shadow-md">{new Date(hobby.date_taken).toLocaleDateString()}</p>
                    )}
                    <p className="text-sm text-gray-200 line-clamp-2 drop-shadow-md">
                      {hobby.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedHobby && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedHobby(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[90vh] bg-[#0a0a0f] rounded-2xl overflow-hidden border border-white/10 flex flex-col md:flex-row shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors border border-white/10"
                onClick={() => setSelectedHobby(null)}
              >
                <X size={20} />
              </button>

              {/* Image side */}
              <div className="w-full md:w-2/3 h-[40vh] md:h-auto bg-black relative flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedHobby.photo_url}
                  alt={selectedHobby.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Content side */}
              <div className="w-full md:w-1/3 p-6 md:p-8 flex flex-col overflow-y-auto max-h-[50vh] md:max-h-[90vh] custom-scrollbar">
                <div className="mb-6">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {selectedHobby.title}
                  </h3>
                  {selectedHobby.date_taken && (
                    <div className="flex items-center gap-2 text-sm text-[#4f9dff] bg-[#4f9dff]/10 w-fit px-3 py-1.5 rounded-lg border border-[#4f9dff]/20">
                      <Calendar size={14} />
                      <span className="font-medium">{new Date(selectedHobby.date_taken).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                  )}
                </div>
                
                <div className="text-[#8888a8] leading-relaxed flex-1 whitespace-pre-wrap">
                  {selectedHobby.description}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex gap-3">
                    <button className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center gap-2 transition-colors text-white border border-white/10 font-medium text-sm">
                      <Heart size={16} className="text-pink-500" /> Like
                    </button>
                    <button className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center gap-2 transition-colors text-white border border-white/10 font-medium text-sm">
                      <Share2 size={16} /> Share
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
