"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { skillCategories, certifications } from "@/data/skills";
import { fadeIn, fadeUp, motionTiming } from "@/lib/motion";

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs text-slate-400">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 w-[400px] h-[400px] rounded-full blur-[100px]" style={{ background: "rgba(0,180,166,0.04)" }} />
      </div>

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">02 / Skills</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00D4FF]/30 to-transparent" />
        </div>

        <motion.div
          {...fadeUp(reduceMotion, 0.04, 10)}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.base, delay: reduceMotion ? 0 : 0.04 }}
          className="mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-slate-500 max-w-xl">
            A diverse skill set spanning networking, software engineering, hardware systems, and DevOps — built through real project delivery.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.id}
              {...fadeUp(reduceMotion, 0.1 + catIdx * motionTiming.stagger, 12)}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.base, delay: reduceMotion ? 0 : 0.1 + catIdx * motionTiming.stagger }}
              className="glass rounded-2xl p-6 border border-white/[0.06] hover:border-white/[0.12] transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="text-sm font-semibold text-white" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
                  {cat.title}
                </h3>
              </div>
              {cat.skills.map((skill, sIdx) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  delay={catIdx * 0.1 + sIdx * 0.06}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          {...fadeIn(reduceMotion, 0.26)}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduceMotion ? motionTiming.quick : motionTiming.base, delay: reduceMotion ? 0 : 0.26 }}
        >
          <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
            Certifications
          </h3>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.title}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: reduceMotion ? motionTiming.quick : 0.3, delay: reduceMotion ? 0 : 0.32 + i * 0.06 }}
                className="glass rounded-xl p-4 border border-white/[0.06] hover:border-white/[0.15] transition-all duration-300 flex items-start gap-3"
              >
                <span className="text-2xl">{cert.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-white" style={{ fontFamily: "var(--font-syne), sans-serif", color: cert.color }}>
                    {cert.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{cert.subtitle}</p>
                  <p className="text-xs mt-1 font-mono" style={{ color: "#00D4FF", opacity: 0.7 }}>Cisco Certified</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
