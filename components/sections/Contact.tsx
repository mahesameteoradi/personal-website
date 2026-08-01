"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Globe, Code2, Share2, Camera, Mail, CheckCircle2, AlertCircle, MapPin, Clock } from "lucide-react";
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

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = "idle" | "sending" | "success" | "error";
type DbPersonalInfo = { email?: string; location?: string; } | null;
type DbSocialLink = { id?: string; name: string; url: string; icon: string; };

export default function Contact({ personalInfo: dbInfo, socialLinks: dbLinks }: { personalInfo?: DbPersonalInfo, socialLinks?: DbSocialLink[] | null }) {
  const personalInfo = { email: dbInfo?.email ?? staticInfo.email, location: dbInfo?.location ?? staticInfo.location };
  const socialLinks = (dbLinks && dbLinks.length > 0) ? dbLinks : staticLinks;
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    // Simulate API call — replace with your actual form submission logic
    await new Promise((r) => setTimeout(r, 1800));
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  const inputClass = `
    w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200
    placeholder:text-[#3a3a55] focus:ring-0
  `;

  const inputStyle = (field: keyof FormState) => ({
    background: "rgba(255,255,255,0.03)",
    border: errors[field]
      ? "1px solid rgba(239,68,68,0.5)"
      : "1px solid rgba(255,255,255,0.08)",
    color: "#f0f0f8",
    fontFamily: "'Inter', sans-serif",
  });

  const focusStyle = {
    borderColor: "rgba(79,157,255,0.4)",
    background: "rgba(79,157,255,0.04)",
    boxShadow: "0 0 0 3px rgba(79,157,255,0.08)",
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d0d14 0%, #0a0a0f 100%)" }}
    >
      {/* BG orbs */}
      <div
        className="absolute top-1/4 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(79,157,255,0.06)" }}
      />
      <div
        className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(167,139,250,0.06)" }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <p className="section-label mb-3">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ color: "#f0f0f8" }}>
            Let&apos;s Work{" "}
            <span className="text-gradient">Together</span>
          </h2>
          <p className="text-base max-w-lg mx-auto" style={{ color: "#8888a8" }}>
            Have a project in mind or just want to say hello? I&apos;d love to hear from you.
            My inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 lg:gap-16">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 flex flex-col gap-6"
          >
            {/* Info cards */}
            {[
              { icon: Mail, label: "Email", value: personalInfo.email, color: "#4f9dff" },
              { icon: MapPin, label: "Location", value: personalInfo.location, color: "#a78bfa" },
              { icon: Clock, label: "Response Time", value: "Usually within 24h", color: "#22d3ee" },
            ].map((item) => (
              <div
                key={item.label}
                className="glass-card rounded-xl p-5 flex items-center gap-4"
                style={{ border: `1px solid ${item.color}15` }}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                >
                  <item.icon size={16} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-xs mb-0.5" style={{ color: "#555570" }}>
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-medium"
                    style={{ color: "#f0f0f8", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    {item.value}
                  </p>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="mt-2">
              <p
                className="text-xs font-semibold mb-4 tracking-widest uppercase"
                style={{ color: "#555570", fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Find me on
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.icon] || Mail;
                  return (
                    <motion.a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "#8888a8",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "rgba(79,157,255,0.3)";
                        e.currentTarget.style.color = "#4f9dff";
                        e.currentTarget.style.background = "rgba(79,157,255,0.08)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                        e.currentTarget.style.color = "#8888a8";
                        e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                      }}
                      aria-label={link.name}
                    >
                      <Icon size={16} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-3"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass-card rounded-2xl p-8"
              style={{ border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {/* Success message */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl mb-6 text-sm"
                  style={{
                    background: "rgba(34,197,94,0.08)",
                    border: "1px solid rgba(34,197,94,0.2)",
                    color: "#22c55e",
                  }}
                >
                  <CheckCircle2 size={16} />
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {/* Name */}
                <div>
                  <label
                    className="block text-xs font-medium mb-2"
                    style={{ color: "#8888a8", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                    style={inputStyle("name")}
                    onFocus={(e) => Object.assign(e.currentTarget.style, focusStyle)}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = "";
                      e.currentTarget.style.background = errors.name
                        ? "rgba(239,68,68,0.04)"
                        : "rgba(255,255,255,0.03)";
                    }}
                  />
                  {errors.name && (
                    <p className="flex items-center gap-1 text-xs mt-1" style={{ color: "#ef4444" }}>
                      <AlertCircle size={11} /> {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    className="block text-xs font-medium mb-2"
                    style={{ color: "#8888a8", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                    style={inputStyle("email")}
                    onFocus={(e) => Object.assign(e.currentTarget.style, focusStyle)}
                    onBlur={(e) => {
                      e.currentTarget.style.boxShadow = "";
                      e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                    }}
                  />
                  {errors.email && (
                    <p className="flex items-center gap-1 text-xs mt-1" style={{ color: "#ef4444" }}>
                      <AlertCircle size={11} /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mb-4">
                <label
                  className="block text-xs font-medium mb-2"
                  style={{ color: "#8888a8", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Project Collaboration"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className={inputClass}
                  style={inputStyle("subject")}
                  onFocus={(e) => Object.assign(e.currentTarget.style, focusStyle)}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = "";
                    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  }}
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label
                  className="block text-xs font-medium mb-2"
                  style={{ color: "#8888a8", fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project, timeline, and budget..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                  style={inputStyle("message")}
                  onFocus={(e) => Object.assign(e.currentTarget.style, focusStyle)}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = "";
                    e.currentTarget.style.background = errors.message
                      ? "rgba(239,68,68,0.04)"
                      : "rgba(255,255,255,0.03)";
                  }}
                />
                {errors.message && (
                  <p className="flex items-center gap-1 text-xs mt-1" style={{ color: "#ef4444" }}>
                    <AlertCircle size={11} /> {errors.message}
                  </p>
                )}
                <p className="text-xs mt-1.5 text-right" style={{ color: "#3a3a55" }}>
                  {form.message.length} characters
                </p>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full justify-center"
                style={{ opacity: status === "sending" ? 0.7 : 1 }}
              >
                {status === "sending" ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
