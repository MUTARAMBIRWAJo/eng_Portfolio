"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, Code2 } from "lucide-react";
import type { GitHubRepo } from "@/app/api/github/route";

function RepoCard({ repo, index }: { repo: GitHubRepo; index: number }) {
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className="glass rounded-xl p-4 border border-white/[0.06] hover:border-[#00D4FF]/20 transition-all duration-300 hover:-translate-y-0.5 group block"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <Github size={14} className="text-slate-500 group-hover:text-[#00D4FF] transition-colors" />
          <span className="text-sm font-semibold text-white group-hover:text-[#00D4FF] transition-colors truncate max-w-[140px]" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
            {repo.name}
          </span>
        </div>
      </div>
      {repo.description && (
        <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{repo.description}</p>
      )}
      <div className="flex items-center gap-3 text-xs text-slate-600">
        {repo.language && (
          <span className="flex items-center gap-1">
            <Code2 size={11} />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Star size={11} />
          {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1">
          <GitFork size={11} />
          {repo.forks_count}
        </span>
      </div>
    </motion.a>
  );
}

function SkeletonCard() {
  return (
    <div className="glass rounded-xl p-4 border border-white/[0.06] animate-pulse">
      <div className="h-4 bg-white/[0.06] rounded w-3/4 mb-3" />
      <div className="h-3 bg-white/[0.04] rounded w-full mb-1" />
      <div className="h-3 bg-white/[0.04] rounded w-2/3 mb-3" />
      <div className="flex gap-3">
        <div className="h-3 bg-white/[0.04] rounded w-12" />
        <div className="h-3 bg-white/[0.04] rounded w-8" />
      </div>
    </div>
  );
}

export default function GitHubActivity() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/github")
      .then((r) => r.json())
      .then((data) => {
        setRepos(data.repos || []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (error || (!loading && repos.length === 0)) return null;

  return (
    <section className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Github size={20} className="text-[#00D4FF]" />
            <h3 className="text-xl font-bold text-white" style={{ fontFamily: "var(--font-syne), sans-serif" }}>
              Live GitHub Activity
            </h3>
          </div>
          <a
            href="https://github.com/MUTARAMBIRWAJo"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-slate-500 hover:text-[#00D4FF] transition-colors"
          >
            View All →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
            : repos.map((repo, i) => <RepoCard key={repo.id} repo={repo} index={i} />)}
        </div>
      </div>
    </section>
  );
}
