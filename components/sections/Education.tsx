"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Computer Engineering",
    institution: "University of Rwanda",
    period: "2022 – May 2026 (Expected)",
    current: true,
    description: "Specialization in Networking, Software Engineering, Embedded Systems & IT Infrastructure.",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Computer Networks",
      "Database Systems",
      "Operating Systems",
      "Digital Electronics",
      "Microprocessors & Embedded Systems",
      "Software Engineering",
    ],
    color: "#00D4FF",
  },
  {
    degree: "Advanced Level — Mathematics, Economics & Computer Science",
    institution: "Ecole Secondaires de Rukozo",
    period: "2018 – 2021",
    current: false,
    description: "Foundation in mathematics, economics, and computer science principles.",
    coursework: [],
    color: "#00B4A6",
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full blur-[120px]" style={{ background: "rgba(0,212,255,0.03)" }} />
      </div>

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">05 / Education</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00D4FF]/30 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
            Academic <span className="text-gradient">Foundation</span>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="glass rounded-2xl p-8 border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 h-full w-1 rounded-l-2xl" style={{ background: edu.color }} />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4 pl-4">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: `${edu.color}18` }}
                  >
                    <GraduationCap size={22} style={{ color: edu.color }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
                      {edu.degree}
                    </h3>
                    <p className="font-mono mt-1" style={{ color: edu.color, fontSize: "0.85rem" }}>
                      {edu.institution}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs font-mono px-3 py-1.5 rounded-full shrink-0 self-start"
                  style={
                    edu.current
                      ? { background: "rgba(0,212,255,0.12)", color: "#00D4FF", border: "1px solid rgba(0,212,255,0.25)" }
                      : { background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }
                  }
                >
                  {edu.current ? "● " : ""}{edu.period}
                </span>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed pl-4 mb-4">{edu.description}</p>

              {edu.coursework.length > 0 && (
                <div className="pl-4">
                  <div className="flex items-center gap-2 mb-3">
                    <BookOpen size={14} className="text-slate-500" />
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">Relevant Coursework</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-xs px-3 py-1 rounded-lg font-mono"
                        style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.06)" }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
