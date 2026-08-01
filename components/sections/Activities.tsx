"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

type Activity = {
  id: string;
  title: string;
  description: string;
  photo_url: string;
  photo_position?: string | null;
  date_taken: string | null;
};

export default function Activities({ activities }: { activities?: Activity[] | null }) {
  const displayActivities = activities || [];

  return (
    <section id="activities" className="section-padding relative bg-[#0a0a0f]">
      {/* Background styling */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 left-0 w-[600px] h-[600px] rounded-full blur-[150px] opacity-10"
          style={{ background: "#a78bfa" }}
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
              background: "rgba(167,139,250,0.1)",
              border: "1px solid rgba(167,139,250,0.2)",
              color: "#a78bfa",
            }}
          >
            <Calendar size={14} />
            <span>Recent Events</span>
          </div>
          <h2
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#f0f0f8" }}
          >
            My <span className="text-gradient">Activities</span>
          </h2>
          <p className="text-[#8888a8] max-w-2xl mx-auto">
            Events, meetups, and notable moments I've participated in.
          </p>
        </motion.div>

        {/* Masonry Layout */}
        {displayActivities.length === 0 ? (
          <div className="text-center text-[#8888a8] py-12 glass-card rounded-2xl border border-[#ffffff10]">
            No activities added yet. Add some in the Admin Dashboard!
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {displayActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden glass-card"
              style={{ border: "1px solid rgba(255,255,255,0.08)" }}
            >
              {activity.photo_url && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={activity.photo_url}
                  alt={activity.title}
                  className="w-full h-auto object-cover"
                  style={{ objectPosition: activity.photo_position || "center" }}
                  loading="lazy"
                />
              )}
              
              <div className="p-5 border-t border-[#ffffff0a]">
                {activity.date_taken && (
                  <div className="text-xs font-semibold text-[#4f9dff] mb-1">
                    {new Date(activity.date_taken).toLocaleDateString(undefined, {
                      year: 'numeric', month: 'short', day: 'numeric'
                    })}
                  </div>
                )}
                <h3 className="text-lg font-bold mb-2 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {activity.title}
                </h3>
                <p className="text-sm text-[#8888a8]">
                  {activity.description}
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
