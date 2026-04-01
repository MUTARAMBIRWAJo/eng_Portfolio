"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Github, Send, CheckCircle, AlertCircle } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "Email", value: "mutarambirwaj1@gmail.com", href: "mailto:mutarambirwaj1@gmail.com", color: "#00D4FF" },
  { icon: Phone, label: "Phone", value: "+250 780 126 094", href: "tel:+250780126094", color: "#00B4A6" },
  { icon: MapPin, label: "Location", value: "Kigali, Rwanda", href: "#", color: "#39FF14" },
  { icon: Github, label: "GitHub", value: "MUTARAMBIRWAJo", href: "https://github.com/MUTARAMBIRWAJo", color: "#FF6B35" },
];

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate async send (replace with real email service like Resend/Formspree)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[600px] h-[300px] rounded-full blur-[120px]" style={{ background: "rgba(0,212,255,0.05)" }} />
      </div>

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">06 / Contact</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00D4FF]/30 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
            Let&apos;s build something
            <br />
            <span className="text-gradient">extraordinary.</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            Whether it&apos;s a full-stack platform, a network architecture project, or something that bridges hardware and software — I&apos;m ready to engineer it.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            {contactInfo.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex items-center gap-4 glass rounded-2xl p-5 border border-white/[0.06] hover:border-white/[0.15] transition-all duration-300 group hover:-translate-x-1"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110" style={{ background: `${item.color}18` }}>
                  <item.icon size={20} style={{ color: item.color }} />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-500 mb-0.5">{item.label}</p>
                  <p className="text-sm text-slate-200 font-medium">{item.value}</p>
                </div>
              </motion.a>
            ))}

            {/* Availability card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="glass rounded-2xl p-5 border"
              style={{ borderColor: "rgba(0,212,255,0.2)", background: "rgba(0,212,255,0.04)" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                <p className="text-sm text-slate-300">
                  <span className="font-semibold text-white">Available for work</span> — open to full-time, freelance, and internship opportunities.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 border border-white/[0.06]">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-1.5">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 outline-none focus:ring-1 transition-all"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      outline: "none",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,255,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-500 mb-1.5">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 transition-all"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", outline: "none" }}
                    onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,255,0.4)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-xs font-mono text-slate-500 mb-1.5">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  placeholder="What's this about?"
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 transition-all"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", outline: "none" }}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,255,0.4)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
              </div>
              <div className="mb-6">
                <label className="block text-xs font-mono text-slate-500 mb-1.5">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-2.5 rounded-xl text-sm text-white placeholder-slate-600 resize-none transition-all"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", outline: "none" }}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,212,255,0.4)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending" || status === "success"}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 disabled:opacity-70"
                style={
                  status === "success"
                    ? { background: "rgba(57,255,20,0.15)", color: "#39FF14", border: "1px solid rgba(57,255,20,0.3)" }
                    : { background: "#00D4FF", color: "#050A0F" }
                }
              >
                {status === "idle" && (<><Send size={15} /> Send Message</>)}
                {status === "sending" && (<><span className="w-4 h-4 border-2 border-[#050A0F]/30 border-t-[#050A0F] rounded-full animate-spin" /> Sending...</>)}
                {status === "success" && (<><CheckCircle size={15} /> Message Sent!</>)}
                {status === "error" && (<><AlertCircle size={15} /> Try Again</>)}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
