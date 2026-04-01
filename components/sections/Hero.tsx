"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Github, Mail, MapPin, ArrowDown, Download } from "lucide-react";
import Image from "next/image";

const roles = [
  "Software & Hardware Engineer",
  "Full-Stack Developer",
  "Network & Systems Engineer",
  "Embedded Systems Builder",
  "CCNA Certified Engineer",
];

type TerminalLine = {
  type: "prompt" | "output" | "blank";
  text: string;
  color?: string;
};

const terminalScript: TerminalLine[] = [
  { type: "prompt", text: "whoami" },
  { type: "output", text: "mutarambirwa-joseph", color: "#00D4FF" },
  { type: "blank", text: "" },
  { type: "prompt", text: "cat ./about.txt" },
  { type: "output", text: "Software & Hardware Engineer" },
  { type: "output", text: "CCNA I, II & III Certified" },
  { type: "output", text: "Based in Kigali, Rwanda" },
  { type: "blank", text: "" },
  { type: "prompt", text: "ls ./projects" },
  { type: "output", text: "RideConnect/  Tuganire/" },
  { type: "output", text: "CropCare/  FinalYear/" },
  { type: "blank", text: "" },
  { type: "prompt", text: "git status" },
  { type: "output", text: "● branch: main", color: "#39FF14" },
  { type: "output", text: "✓ open-to-work: true", color: "#39FF14" },
  { type: "blank", text: "" },
  { type: "prompt", text: "echo $STACK" },
  { type: "output", text: "PHP · Laravel · Next.js · Flutter", color: "#00B4A6" },
];

function TerminalWindow() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [typingText, setTypingText] = useState("");
  const [showPromptCursor, setShowPromptCursor] = useState(true);
  const lineIdxRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  const clearTimer = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const run = useCallback(() => {
    const idx = lineIdxRef.current;

    if (idx >= terminalScript.length) {
      timeoutRef.current = setTimeout(() => {
        setLines([]);
        setTypingText("");
        lineIdxRef.current = 0;
        run();
      }, 3500);
      return;
    }

    const line = terminalScript[idx];

    if (line.type === "blank") {
      setLines((prev) => [...prev, line]);
      lineIdxRef.current++;
      timeoutRef.current = setTimeout(run, 80);
      return;
    }

    if (line.type === "output") {
      timeoutRef.current = setTimeout(() => {
        setLines((prev) => [...prev, line]);
        lineIdxRef.current++;
        run();
      }, 120);
      return;
    }

    // prompt: type character by character
    let charI = 0;
    setShowPromptCursor(true);

    const typeChar = () => {
      if (charI < line.text.length) {
        setTypingText(line.text.slice(0, charI + 1));
        charI++;
        timeoutRef.current = setTimeout(typeChar, 50 + Math.random() * 40);
      } else {
        timeoutRef.current = setTimeout(() => {
          setLines((prev) => [...prev, line]);
          setTypingText("");
          lineIdxRef.current++;
          run();
        }, 350);
      }
    };

    timeoutRef.current = setTimeout(typeChar, 450);
  }, []);

  useEffect(() => {
    run();
    return clearTimer;
  }, [run]);

  useEffect(() => {
    if (!terminalBodyRef.current) return;

    // Keep the typing output pinned to the bottom without moving the page viewport.
    terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
  }, [lines, typingText]);

  return (
    <div
      className="rounded-xl overflow-hidden border border-white/[0.1]"
      style={{
        background: "#0D1117",
        boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04), 0 0 40px rgba(0,212,255,0.05)",
      }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]"
        style={{ background: "#161B22" }}
      >
        <div className="w-3 h-3 rounded-full" style={{ background: "#FF5F56" }} />
        <div className="w-3 h-3 rounded-full" style={{ background: "#FEBC2E" }} />
        <div className="w-3 h-3 rounded-full" style={{ background: "#27C93F" }} />
        <span className="text-xs font-mono text-slate-500 ml-2 select-none">
          joseph@portfolio: ~
        </span>
        <div className="ml-auto flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs font-mono text-green-400/70">live</span>
        </div>
      </div>

      {/* Terminal body */}
      <div
        ref={terminalBodyRef}
        className="p-4 h-[185px] 2xl:h-[220px] overflow-y-auto overflow-x-hidden font-mono text-xs leading-6"
      >
        {lines.map((line, i) => (
          <div key={i}>
            {line.type === "prompt" ? (
              <div className="flex items-center gap-1">
                <span style={{ color: "#39FF14" }}>❯</span>
                <span className="text-white">{line.text}</span>
              </div>
            ) : line.type === "output" ? (
              <div className="pl-3" style={{ color: line.color || "#94A3B8" }}>
                {line.text}
              </div>
            ) : (
              <div className="h-3" />
            )}
          </div>
        ))}

        {/* Active typing line */}
        {typingText !== "" || (lines.length < terminalScript.length && terminalScript[lineIdxRef.current]?.type === "prompt") ? (
          <div className="flex items-center gap-1">
            <span style={{ color: "#39FF14" }}>❯</span>
            <span className="text-white">{typingText}</span>
            <span
              className="inline-block w-2 h-[14px] align-middle animate-pulse"
              style={{ background: "#00D4FF", opacity: 0.9 }}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 4200);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={index}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: reduceMotion ? 0.2 : 0.28 }}
        className="flex items-center gap-2 text-sm md:text-base font-mono"
        style={{ color: "#00B4A6" }}
      >
        <span style={{ color: "#39FF14" }}>❯</span>
        <span>{roles[index]}</span>
        <span
          className="inline-block w-2 h-4 align-middle animate-pulse"
          style={{ background: "#00B4A6", opacity: 0.8 }}
        />
      </motion.div>
    </AnimatePresence>
  );
}

const techBadges = [
  { label: "PHP", color: "#8892BF" },
  { label: "Laravel", color: "#FF2D20" },
  { label: "Next.js", color: "#E2E8F0" },
  { label: "Flutter", color: "#54C5F8" },
  { label: "Python", color: "#FFD845" },
  { label: "CCNA", color: "#00D4FF" },
  { label: "MySQL", color: "#00758F" },
  { label: "Docker", color: "#2496ED" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100svh-72px)] md:min-h-screen flex flex-col items-center justify-start xl:justify-center overflow-hidden grid-lines pt-24 md:pt-28 xl:pt-32 pb-10 md:pb-14 scroll-mt-24"
    >
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px]"
          style={{ background: "rgba(0,212,255,0.06)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[100px]"
          style={{ background: "rgba(0,180,166,0.05)" }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }}
        />
      </div>

      <motion.div
        className="absolute bottom-36 left-6 md:left-16 xl:left-28 hidden xl:flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs font-mono"
        style={{ color: "#00B4A6", border: "1px solid rgba(0,180,166,0.2)" }}
        initial={reduceMotion ? false : { opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: reduceMotion ? 0 : 0.55, duration: reduceMotion ? 0.2 : 0.35 }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#00B4A6] animate-pulse" />
        Open to Work
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-10 xl:px-12">
        <div className="grid xl:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] 2xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.75fr)] gap-8 lg:gap-12 xl:gap-16 2xl:gap-20 items-start xl:items-center">
          {/* Left: Identity */}
          <div className="max-w-[42rem] xl:max-w-[46rem]">
            {/* Available badge */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.35 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-xs font-mono mb-8"
              style={{ color: "#00D4FF", border: "1px solid rgba(0,212,255,0.2)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#00D4FF" }}
              />
              Available for opportunities
              <MapPin size={10} />
              Kigali, Rwanda
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.45, delay: reduceMotion ? 0 : 0.05 }}
              className="font-extrabold text-[clamp(2.05rem,7.3vw,3.75rem)] xl:text-[clamp(3.55rem,4.8vw,4.35rem)] text-white mb-3 md:mb-4 leading-[1.05] xl:leading-[1.03] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-syne), sans-serif" }}
            >
              Mutarambirwa
              <br />
              <span className="text-gradient">Joseph</span>
            </motion.h1>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.35, delay: reduceMotion ? 0 : 0.12 }}
              className="flex items-center gap-4 mb-6 md:hidden"
            >
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-[#00D4FF]/30 shadow-[0_0_24px_rgba(0,212,255,0.2)]">
                <Image
                  src="/passport%20photo.jpeg"
                  alt="Mutarambirwa Joseph"
                  fill
                  className="object-cover"
                  sizes="80px"
                  priority
                />
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[220px]">
                Software & Hardware Engineer focused on production-grade systems.
              </p>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.35, delay: reduceMotion ? 0 : 0.14 }}
              className="hidden md:flex xl:hidden items-center gap-4 mb-6 glass rounded-2xl p-2 border border-white/[0.02] shadow-[0_0_24px_rgba(0,212,255,0.1)]"
            >
              <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#00D4FF]/25 shrink-0">
                <Image
                  src="/passport%20photo.jpeg"
                  alt="Mutarambirwa Joseph"
                  fill
                  className="object-cover"
                  sizes="60px"
                  priority
                />
              </div>
              <div>
                <p className="text-xs font-mono text-[#00D4FF] uppercase tracking-widest mb-1">Profile</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Computer Engineering student building software, network, and hardware solutions end-to-end.
                </p>
              </div>
            </motion.div>

            {/* Role rotator */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduceMotion ? 0 : 0.15, duration: reduceMotion ? 0.2 : 0.3 }}
              className="h-8 mb-4 md:mb-5"
            >
              <RoleRotator roles={roles} />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.2, duration: reduceMotion ? 0.2 : 0.35 }}
              className="text-slate-400 text-[0.98rem] md:text-[1.05rem] max-w-xl mb-6 leading-relaxed"
            >
              Bridging software and hardware —{" "}
              <span className="text-slate-300">
                from enterprise networks to AI-powered mobile ecosystems.
              </span>{" "}
              Computer Engineering student at the University of Rwanda.
            </motion.p>

            {/* Tech badges */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.25, duration: reduceMotion ? 0.2 : 0.35 }}
              className="flex flex-wrap gap-2 mb-7 md:mb-8"
            >
              {techBadges.map((badge) => (
                <span
                  key={badge.label}
                  className="text-xs px-2.5 py-1 rounded-md font-mono transition-all duration-200 hover:scale-105"
                  style={{
                    background: `${badge.color}12`,
                    color: badge.color,
                    border: `1px solid ${badge.color}25`,
                  }}
                >
                  {badge.label}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduceMotion ? 0 : 0.32, duration: reduceMotion ? 0.2 : 0.35 }}
              className="flex flex-wrap items-center gap-2.5 md:gap-3 mb-8 md:mb-10"
            >
              <a
                href="#projects"
                className="group flex items-center gap-2 px-5 py-2.5 font-semibold text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_20px_rgba(0,212,255,0.4)]"
                style={{ background: "#00D4FF", color: "#050A0F" }}
              >
                View Projects
                <motion.span
                  animate={reduceMotion ? { x: 0 } : { x: [0, 3, 0] }}
                  transition={reduceMotion ? { duration: 0.2 } : { repeat: Infinity, duration: 2.2 }}
                >
                  →
                </motion.span>
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 px-5 py-2.5 glass text-white text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <Mail size={14} />
                Contact
              </a>
              <a
                href="https://github.com/MUTARAMBIRWAJo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 glass text-white text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
              >
                <Github size={14} />
                GitHub
              </a>
              <a
                href="/Mutarambirwa_Joseph_CV.pdf"
                download
                className="flex items-center gap-2 px-5 py-2.5 glass text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5"
                style={{ border: "1px solid rgba(0,212,255,0.2)", color: "#00D4FF" }}
              >
                <Download size={14} />
                Resume
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduceMotion ? 0 : 0.4, duration: reduceMotion ? 0.2 : 0.35 }}
              className="flex items-center gap-6 md:gap-8 flex-wrap"
            >
              {[
                { value: "8+", label: "Projects Deployed" },
                { value: "3", label: "CCNA Certs" },
                { value: "4+", label: "Years Building" },
                { value: "8", label: "Tech Stacks" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span
                    className="font-bold text-2xl text-white"
                    style={{ fontFamily: "var(--font-syne), sans-serif" }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Terminal */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.45, delay: reduceMotion ? 0 : 0.25 }}
            className="hidden xl:block w-[292px] 2xl:w-[320px] justify-self-end"
          >
            <div className="mb-2.5 flex justify-end">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 0.32, duration: reduceMotion ? 0.2 : 0.32 }}
                className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs font-mono"
                style={{ color: "#00D4FF", border: "1px solid rgba(0,212,255,0.2)" }}
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                CCNA Certified
              </motion.div>
            </div>

            <div className="glass rounded-2xl p-1.5 border border-white/[0.08] mb-3 mx-auto">
              <div className="relative aspect-[2/1] rounded-lg overflow-hidden border border-white/[0.08] bg-white/90">
                <Image
                  src="/passport%20photo.jpeg"
                  alt="Mutarambirwa Joseph"
                  fill
                  className="object-contain"
                  sizes="(min-width: 1536px) 320px, (min-width: 1280px) 292px, 100vw"
                  priority
                />
              </div>
            </div>

            <TerminalWindow />

            {/* Below terminal: quick info */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { label: "University", value: "University of Rwanda" },
                { label: "Degree", value: "B.Eng Computer Engineering" },
                { label: "Graduation", value: "May 2026 (Expected)" },
                { label: "Status", value: "● Open to Work" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass rounded-xl px-3 py-2.5 border border-white/[0.05]"
                >
                  <p className="text-xs text-slate-600 font-mono mb-0.5">{item.label}</p>
                  <p
                    className="text-xs text-slate-300 font-medium"
                    style={item.label === "Status" ? { color: "#39FF14" } : {}}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduceMotion ? 0 : 0.7, duration: reduceMotion ? 0.2 : 0.35 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-xs font-mono text-slate-600 tracking-widest uppercase">scroll</span>
        <motion.div
          animate={reduceMotion ? { y: 0 } : { y: [0, 4, 0] }}
          transition={reduceMotion ? { duration: 0.2 } : { repeat: Infinity, duration: 2.2 }}
        >
          <ArrowDown size={14} className="text-slate-600" />
        </motion.div>
      </motion.div>
    </section>
  );
}
