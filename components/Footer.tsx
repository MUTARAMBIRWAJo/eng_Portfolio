"use client";

import { Github, Mail, Phone, Terminal, MapPin, Download, ArrowUp } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06]">
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.3), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #00D4FF, #00B4A6)" }}
              >
                <Terminal size={16} className="text-[#050A0F]" />
              </div>
              <div>
                <p className="text-sm font-bold text-white" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
                  Mutarambirwa Joseph
                </p>
                <p className="text-xs text-slate-600 font-mono">Software & Hardware Engineer</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
              Computer Engineering student building production-grade systems at the intersection of software, hardware, and networks.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">Navigation</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {[
                { href: "#about", label: "About" },
                { href: "#skills", label: "Skills" },
                { href: "#projects", label: "Projects" },
                { href: "#experience", label: "Experience" },
                { href: "#education", label: "Education" },
                { href: "#contact", label: "Contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs text-slate-500 hover:text-[#00D4FF] transition-colors font-mono"
                >
                  › {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">Contact</p>
            <div className="space-y-2">
              <a
                href="mailto:mutarambirwaj1@gmail.com"
                className="flex items-center gap-2 text-xs text-slate-500 hover:text-[#00D4FF] transition-colors font-mono"
              >
                <Mail size={12} />
                mutarambirwaj1@gmail.com
              </a>
              <a
                href="tel:+250780126094"
                className="flex items-center gap-2 text-xs text-slate-500 hover:text-[#00D4FF] transition-colors font-mono"
              >
                <Phone size={12} />
                +250 780 126 094
              </a>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                <MapPin size={12} />
                Kigali, Rwanda
              </div>
              <a
                href="https://github.com/MUTARAMBIRWAJo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-500 hover:text-[#00D4FF] transition-colors font-mono"
              >
                <Github size={12} />
                github.com/MUTARAMBIRWAJo
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600 font-mono">
            © {year} Mutarambirwa Joseph. Built with Next.js, TypeScript & Framer Motion.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="/Mutarambirwa_Joseph_CV.pdf"
              download
              className="flex items-center gap-1.5 text-xs font-mono transition-colors"
              style={{ color: "#00D4FF" }}
            >
              <Download size={11} />
              Download CV
            </a>
            <a
              href="#hero"
              className="flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-white transition-colors"
            >
              <ArrowUp size={11} />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
