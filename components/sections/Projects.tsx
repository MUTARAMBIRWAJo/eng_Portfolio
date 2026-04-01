"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { GithubIcon, ExternalLink, Star, ChevronRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";

const categories = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI / ML" },
  { id: "mobile", label: "Mobile" },
  { id: "systems", label: "Systems" },
  { id: "network", label: "Network" },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const githubLinks = Array.isArray(project.github) ? project.github : [project.github];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative glass rounded-2xl border border-white/[0.06] overflow-hidden group cursor-default transition-all duration-300 hover:border-white/[0.14] hover:-translate-y-1"
      style={{
        boxShadow: hovered ? `0 8px 40px ${project.color}18` : undefined,
      }}
    >
      {/* Top color bar */}
      <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

      {/* Featured badge */}
      {project.featured && (
        <div
          className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-mono"
          style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}
        >
          <Star size={10} fill="currentColor" />
          Featured
        </div>
      )}

      <div className="p-6">
        {/* Category chip */}
        <span
          className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded mb-4 inline-block"
          style={{ background: `${project.color}15`, color: project.color }}
        >
          {project.category}
        </span>

        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-white/90" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
          {project.title}
        </h3>
        <p className="text-xs text-slate-500 mb-3 font-mono">{project.subtitle}</p>
        <p className="text-sm text-slate-400 leading-relaxed mb-5">{project.description}</p>

        {/* Highlights */}
        <ul className="space-y-1.5 mb-5">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2 text-xs text-slate-500">
              <ChevronRight size={12} className="mt-0.5 shrink-0" style={{ color: project.color }} />
              {h}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded-md font-mono"
              style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.5)" }}
            >
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="text-xs px-2 py-0.5 rounded-md font-mono" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)" }}>
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
          {githubLinks.slice(0, 2).map((url, i) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            >
              <GithubIcon size={13} />
              {githubLinks.length > 1 ? `Repo ${i + 1}` : "GitHub"}
            </a>
          ))}
          {githubLinks.length > 2 && (
            <a
              href={githubLinks[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            >
              <GithubIcon size={13} />
              Repo 3
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs ml-auto transition-colors"
              style={{ color: project.color }}
            >
              <ExternalLink size={13} />
              Live Site
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const githubLinks = Array.isArray(project.github) ? project.github : [project.github];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="relative rounded-3xl overflow-hidden mb-12 border border-white/[0.08]"
      style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(0,180,166,0.03) 100%)" }}
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #00D4FF, transparent)" }} />
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-[80px]" style={{ background: "rgba(0,212,255,0.08)" }} />

      <div className="relative p-8 md:p-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono" style={{ background: "rgba(0,212,255,0.15)", color: "#00D4FF", border: "1px solid rgba(0,212,255,0.3)" }}>
            <Star size={10} fill="currentColor" />
            Flagship Project
          </span>
          <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)" }}>
            AI · Mobile · Backend
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-2" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
          {project.title}
        </h3>
        <p className="text-[#00D4FF] font-mono text-sm mb-4">{project.subtitle}</p>
        <p className="text-slate-400 leading-relaxed max-w-2xl mb-6">{project.longDescription}</p>

        {/* Architecture highlight */}
        <div className="grid sm:grid-cols-3 gap-3 mb-6">
          {[
            { label: "Backend", desc: "Laravel Filament + Admin Panel + RBAC", color: "#00D4FF" },
            { label: "Mobile", desc: "Flutter/Dart · Android & iOS · Real-time GPS", color: "#00B4A6" },
            { label: "AI Service", desc: "Python · Route Optimization · Demand Prediction", color: "#39FF14" },
          ].map((layer) => (
            <div key={layer.label} className="glass rounded-xl p-4 border border-white/[0.06]">
              <p className="text-xs font-mono mb-1" style={{ color: layer.color }}>{layer.label}</p>
              <p className="text-xs text-slate-400">{layer.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-lg font-mono" style={{ background: "rgba(0,212,255,0.1)", color: "#00D4FF", border: "1px solid rgba(0,212,255,0.15)" }}>
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4">
          {githubLinks.map((url, i) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 glass rounded-xl text-sm text-white hover:text-[#00D4FF] transition-colors border border-white/[0.08] hover:border-[#00D4FF]/30">
              <GithubIcon size={15} />
              {["Backend", "Mobile App", "AI Service"][i]}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const featured = projects.find((p) => p.featured);
  const filtered = filter === "all" ? projects.filter((p) => !p.featured) : projects.filter((p) => p.category === filter && !p.featured);

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute left-0 top-1/3 w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none" style={{ background: "rgba(0,212,255,0.04)" }} />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="flex items-center gap-4 mb-16">
          <span className="text-xs font-mono text-[#00D4FF] tracking-widest uppercase">03 / Projects</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#00D4FF]/30 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
            Built & <span className="text-gradient">Shipped</span>
          </h2>
          <p className="text-slate-500 max-w-xl">
            Real projects, real deployments, real users. From AI-powered mobile ecosystems to news platforms and agricultural tools.
          </p>
        </motion.div>

        {/* Featured */}
        {featured && <FeaturedProject project={featured} />}

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className="px-4 py-2 rounded-xl text-sm font-mono transition-all duration-200"
              style={
                filter === cat.id
                  ? { background: "rgba(0,212,255,0.15)", color: "#00D4FF", border: "1px solid rgba(0,212,255,0.3)" }
                  : { background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.08)" }
              }
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/MUTARAMBIRWAJo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 glass rounded-xl text-sm text-slate-300 hover:text-white transition-colors border border-white/[0.08] hover:border-white/[0.2]"
          >
            <GithubIcon size={16} />
            View full portfolio on GitHub
            <ExternalLink size={13} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
