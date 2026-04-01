"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/data/skills";
import { Briefcase, GraduationCap, Award } from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">04 / Experience</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00D4FF]/30 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
            Professional <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-[#00D4FF]/40 via-[#00B4A6]/20 to-transparent" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pl-12"
              >
                {/* Dot */}
                <div
                  className="absolute left-0 top-1.5 w-10 h-10 rounded-full flex items-center justify-center glass border"
                  style={{ borderColor: exp.current ? "rgba(0,212,255,0.4)" : "rgba(255,255,255,0.08)" }}
                >
                  <Briefcase size={16} style={{ color: exp.current ? "#00D4FF" : "rgba(255,255,255,0.3)" }} />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-base font-bold text-white" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
                        {exp.role}
                      </h3>
                      <p className="text-sm text-[#00B4A6] font-mono mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className="text-xs font-mono px-3 py-1 rounded-full"
                        style={
                          exp.current
                            ? { background: "rgba(0,212,255,0.15)", color: "#00D4FF", border: "1px solid rgba(0,212,255,0.3)" }
                            : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }
                        }
                      >
                        {exp.current ? "● " : ""}{exp.period}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded font-mono" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
