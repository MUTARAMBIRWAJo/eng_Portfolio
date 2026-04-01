"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Code2, Network, Cpu, Globe, Award, Brain, Users, FileText, Rocket } from "lucide-react";
import { fadeIn, fadeSide, fadeUp, motionTiming } from "@/lib/motion";

const pillars = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    desc: "Production-grade web apps from Laravel MVC backends to Next.js frontends, with clean RESTful APIs connecting every layer.",
    color: "#00D4FF",
  },
  {
    icon: Network,
    title: "Network Architecture",
    desc: "CCNA-certified with hands-on experience designing and troubleshooting enterprise LAN/WAN topologies using Cisco technologies.",
    color: "#00B4A6",
  },
  {
    icon: Cpu,
    title: "Embedded & Hardware",
    desc: "PC assembly, circuit design, IoT prototyping, and system administration — bridging physical hardware with software systems.",
    color: "#39FF14",
  },
  {
    icon: Globe,
    title: "Mobile Development",
    desc: "Cross-platform Flutter apps targeting Android and iOS, integrated with real-time APIs and complex business logic.",
    color: "#FF6B35",
  },
];

const softSkills = [
  { icon: Brain, label: "Analytical Problem-Solving", color: "#00D4FF" },
  { icon: Users, label: "Team Collaboration", color: "#00B4A6" },
  { icon: FileText, label: "Technical Documentation", color: "#39FF14" },
  { icon: Rocket, label: "Continuous Learning", color: "#FF6B35" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          {...fadeIn(reduceMotion)}
          animate={inView ? { opacity: 1 } : {}}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">01 / About</span>
            <div className="flex-1 h-px bg-gradient-to-r from-[#00D4FF]/30 to-transparent" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
            {/* Left: text */}
            <div>
              <motion.h2
                {...fadeSide(reduceMotion, 0.06, 14, "left")}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.slow, delay: reduceMotion ? 0 : 0.06 }}
                className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight"
                style={{ fontFamily: "var(--font-syne), sans-serif" }}
              >
                Building at the
                <br />
                <span className="text-gradient">intersection</span>
                <br />
                of everything.
              </motion.h2>

              <motion.div
                {...fadeSide(reduceMotion, 0.12, 14, "left")}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.slow, delay: reduceMotion ? 0 : 0.12 }}
                className="space-y-4 text-slate-400 leading-relaxed"
              >
                <p>
                  I&apos;m a Computer Engineering student at the University of Rwanda, expected to graduate in May 2026. What drives me is the challenge of building systems that work — not just in theory, but in production.
                </p>
                <p>
                  My edge comes from spanning multiple disciplines: I can design an enterprise network topology in Cisco Packet Tracer, implement the backend API in Laravel, build the mobile interface in Flutter, and deploy the whole stack on a Linux server — all in the same project.
                </p>
                <p>
                  With Cisco CCNA I, II & III certifications and real-world projects spanning AI, mobile, web, and embedded systems, I approach every problem with an{" "}
                  <span className="text-slate-300 font-medium">end-to-end engineering mindset.</span>
                </p>
              </motion.div>

              {/* Quick info grid */}
              <motion.div
                {...fadeUp(reduceMotion, 0.2, 10)}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.base, delay: reduceMotion ? 0 : 0.2 }}
                className="mt-8 grid grid-cols-2 gap-3"
              >
                {[
                  { label: "Location", value: "Kigali, Rwanda" },
                  { label: "Status", value: "Open to Work" },
                  { label: "Degree", value: "B.Eng Computer Engineering" },
                  { label: "Graduation", value: "May 2026 (Expected)" },
                  { label: "Email", value: "mutarambirwaj1@gmail.com" },
                  { label: "GitHub", value: "MUTARAMBIRWAJo" },
                ].map((item) => (
                  <div key={item.label} className="glass rounded-xl p-3 border border-white/[0.05]">
                    <p className="text-xs text-slate-500 font-mono mb-1">{item.label}</p>
                    <p
                      className="text-xs text-slate-200 font-medium truncate"
                      style={item.label === "Status" ? { color: "#39FF14" } : {}}
                    >
                      {item.label === "Status" ? "● " : ""}
                      {item.value}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: pillars */}
            <div className="grid grid-cols-2 gap-4">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  {...fadeUp(reduceMotion, 0.14 + i * motionTiming.stagger, 12)}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.base, delay: reduceMotion ? 0 : 0.14 + i * motionTiming.stagger }}
                  className="glass rounded-2xl p-5 border border-white/[0.06] hover:border-white/[0.15] transition-all duration-300 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                    style={{ background: `${pillar.color}18` }}
                  >
                    <pillar.icon size={20} style={{ color: pillar.color }} />
                  </div>
                  <h3
                    className="text-sm font-semibold text-white mb-2"
                    style={{ fontFamily: "var(--font-syne), sans-serif" }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{pillar.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Soft skills */}
          <motion.div
            {...fadeUp(reduceMotion, 0.26, 10)}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.base, delay: reduceMotion ? 0 : 0.26 }}
            className="mb-8"
          >
            <h3
              className="text-sm font-mono text-slate-500 uppercase tracking-widest mb-4"
            >
              Professional Skills
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {softSkills.map((skill, i) => (
                <motion.div
                  key={skill.label}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: reduceMotion ? motionTiming.quick : 0.3, delay: reduceMotion ? 0 : 0.3 + i * 0.06 }}
                  className="glass rounded-xl p-4 border border-white/[0.06] hover:border-white/[0.15] transition-all duration-300 group flex flex-col items-center text-center gap-2"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ background: `${skill.color}15` }}
                  >
                    <skill.icon size={18} style={{ color: skill.color }} />
                  </div>
                  <p className="text-xs text-slate-400 font-medium leading-snug">{skill.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div
            {...fadeUp(reduceMotion, 0.34, 10)}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.base, delay: reduceMotion ? 0 : 0.34 }}
            className="glass rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 border border-white/[0.06]"
          >
            <Award size={24} className="text-[#00D4FF] shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-slate-300 font-medium mb-2">Languages</p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                <span>🇷🇼 <strong className="text-slate-300">Kinyarwanda</strong> — Native</span>
                <span>🇬🇧 <strong className="text-slate-300">English</strong> — Proficient (B2+)</span>
                <span>🇫🇷 <strong className="text-slate-300">French</strong> — Intermediate (B1)</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
