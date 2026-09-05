"use client";

import { motion } from "framer-motion";
import PixelBlast from "@/components/ui/PixelBlast";

export default function CompatibilitySection() {
  const signals = [
    {
      id: "semantic",
      label: "Semantic Match",
      score: "0.90 (90%)",
      weight: "25%",
      contribution: "22.5%",
      color: "from-indigo-500 to-purple-500",
      borderColor: "border-indigo-500/40",
      bgColor: "bg-indigo-950/60",
      glowColor: "rgba(99, 102, 241, 0.3)",
      dotColor: "bg-indigo-400",
    },
    {
      id: "skill",
      label: "Skill Match",
      score: "88%",
      weight: "35%",
      contribution: "30.8%",
      color: "from-cyan-500 to-blue-500",
      borderColor: "border-cyan-500/40",
      bgColor: "bg-cyan-950/60",
      glowColor: "rgba(6, 182, 212, 0.3)",
      dotColor: "bg-cyan-400",
    },
    {
      id: "experience",
      label: "Experience Match",
      score: "79%",
      weight: "15%",
      contribution: "11.9%",
      color: "from-amber-500 to-orange-500",
      borderColor: "border-amber-500/40",
      bgColor: "bg-amber-950/60",
      glowColor: "rgba(245, 158, 11, 0.3)",
      dotColor: "bg-amber-400",
    },
    {
      id: "keywords",
      label: "Keyword Coverage",
      score: "81%",
      weight: "15%",
      contribution: "12.2%",
      color: "from-emerald-500 to-teal-500",
      borderColor: "border-emerald-500/40",
      bgColor: "bg-emerald-950/60",
      glowColor: "rgba(16, 185, 129, 0.3)",
      dotColor: "bg-emerald-400",
    },
    {
      id: "education",
      label: "Education Match",
      score: "92%",
      weight: "10%",
      contribution: "7.7%",
      color: "from-rose-500 to-pink-500",
      borderColor: "border-rose-500/40",
      bgColor: "bg-rose-950/60",
      glowColor: "rgba(244, 63, 94, 0.3)",
      dotColor: "bg-rose-400",
    },
  ];

  return (
    <section className="relative w-full border-t border-white/[.08] bg-[#030305] text-white min-h-screen py-20 flex flex-col items-center justify-between overflow-hidden">
      
      {/* Full Section PixelBlast Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 w-full h-full opacity-60">
        <PixelBlast variant="circle" pixelSize={5} color="#818cf8" />
        <div className="absolute inset-0 backdrop-blur-[4px] bg-[#030305]/60" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col justify-between items-center my-auto">
        
        {/* 1. Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center shrink-0 z-10"
        >
          <p className="font-mono text-[10px] md:text-xs uppercase tracking-[.22em] text-indigo-400 font-medium border-l border-indigo-500/50 pl-3 inline-block mb-3">
            Compatibility Model
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-white">
            A score is useful. <span className="text-gray-400 font-normal">Knowing why is better.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-relaxed text-gray-400 font-light">
            Meaningful hiring decisions require clear rationale. We break down matching confidence into five transparent, weighted signals.
          </p>
        </motion.div>

        {/* 2. Orbital 5-Signal Convergence Space */}
        <div className="relative w-full max-w-5xl h-[480px] sm:h-[520px] flex items-center justify-center my-8 z-10">
          
          {/* SVG Radial Ray Lines Overlay */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none hidden md:block z-10"
            viewBox="0 0 1000 520"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="raySemantic" x1="0%" y1="0%" x2="50%" y2="50%">
                <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#c084fc" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="raySkill" x1="100%" y1="0%" x2="50%" y2="50%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="rayExp" x1="100%" y1="100%" x2="50%" y2="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="rayKeywords" x1="0%" y1="100%" x2="50%" y2="50%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="rayEdu" x1="0%" y1="20%" x2="50%" y2="50%">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ec4899" stopOpacity="1" />
              </linearGradient>
              <filter id="rayGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Ray 1: Top Node (Semantic Match 0.90) -> Center */}
            <motion.path
              d="M 500 55 L 500 260"
              fill="none"
              stroke="url(#raySemantic)"
              strokeWidth="2"
              strokeDasharray="4 4"
              filter="url(#rayGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.4 }}
            />

            {/* Ray 2: Top-Right (Skill Match) -> Center */}
            <motion.path
              d="M 780 120 L 500 260"
              fill="none"
              stroke="url(#raySkill)"
              strokeWidth="2"
              strokeDasharray="4 4"
              filter="url(#rayGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.6 }}
            />

            {/* Ray 3: Bottom-Right (Experience Match) -> Center */}
            <motion.path
              d="M 780 400 L 500 260"
              fill="none"
              stroke="url(#rayExp)"
              strokeWidth="2"
              strokeDasharray="4 4"
              filter="url(#rayGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 0.8 }}
            />

            {/* Ray 4: Bottom-Left (Keyword Coverage) -> Center */}
            <motion.path
              d="M 220 400 L 500 260"
              fill="none"
              stroke="url(#rayKeywords)"
              strokeWidth="2"
              strokeDasharray="4 4"
              filter="url(#rayGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 1.0 }}
            />

            {/* Ray 5: Top-Left (Education Match) -> Center */}
            <motion.path
              d="M 220 120 L 500 260"
              fill="none"
              stroke="url(#rayEdu)"
              strokeWidth="2"
              strokeDasharray="4 4"
              filter="url(#rayGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1, delay: 1.2 }}
            />
          </svg>

          {/* Central Compatibility Hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
            className="absolute z-30 flex flex-col items-center justify-center w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-indigo-500/30 bg-black/80 backdrop-blur-2xl shadow-[0_0_80px_rgba(99,102,241,0.25)] text-center p-6"
          >
            {/* Outer Orbit Rings */}
            <div className="absolute inset-[-12px] rounded-full border border-white/10 animate-[spin_20s_linear_infinite] pointer-events-none border-dashed" />
            <div className="absolute inset-[-24px] rounded-full border border-indigo-500/20 pointer-events-none" />

            <span className="font-mono text-[9px] uppercase tracking-[.3em] text-indigo-300 font-semibold mb-1">
              Compatibility
            </span>

            <span className="text-5xl sm:text-6xl font-light tracking-tight text-white font-sans drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">
              85.1%
            </span>

            <span className="mt-2 font-mono text-[9px] uppercase tracking-wider text-white/40">
              Composite Signal Score
            </span>
          </motion.div>

          {/* Node 1: Top Center — Semantic Match 0.90 */}
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 z-20"
          >
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-indigo-500/50 bg-indigo-950/80 backdrop-blur-xl shadow-[0_0_25px_rgba(99,102,241,0.35)]">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-wider text-indigo-100 font-semibold">
                Semantic Match
              </span>
              <span className="font-mono text-xs font-bold text-white bg-indigo-500/30 px-2 py-0.5 rounded-full border border-indigo-400/40">
                0.90
              </span>
            </div>
          </motion.div>

          {/* Node 2: Top Right — Skill Match (35%) */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: -15 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute top-16 right-2 sm:right-12 z-20"
          >
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-500/40 bg-cyan-950/80 backdrop-blur-xl shadow-[0_0_25px_rgba(6,182,212,0.3)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-cyan-100 font-semibold">
                Skill Match
              </span>
              <span className="font-mono text-xs font-bold text-white bg-cyan-500/30 px-2 py-0.5 rounded-full border border-cyan-400/40">
                88%
              </span>
            </div>
          </motion.div>

          {/* Node 3: Bottom Right — Experience Match (15%) */}
          <motion.div
            initial={{ opacity: 0, x: 30, y: 15 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="absolute bottom-12 right-2 sm:right-12 z-20"
          >
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-amber-500/40 bg-amber-950/80 backdrop-blur-xl shadow-[0_0_25px_rgba(245,158,11,0.3)]">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-amber-100 font-semibold">
                Experience
              </span>
              <span className="font-mono text-xs font-bold text-white bg-amber-500/30 px-2 py-0.5 rounded-full border border-amber-400/40">
                79%
              </span>
            </div>
          </motion.div>

          {/* Node 4: Bottom Left — Keyword Coverage (15%) */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: 15 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="absolute bottom-12 left-2 sm:left-12 z-20"
          >
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/40 bg-emerald-950/80 backdrop-blur-xl shadow-[0_0_25px_rgba(16,185,129,0.3)]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-100 font-semibold">
                Keywords
              </span>
              <span className="font-mono text-xs font-bold text-white bg-emerald-500/30 px-2 py-0.5 rounded-full border border-emerald-400/40">
                81%
              </span>
            </div>
          </motion.div>

          {/* Node 5: Top Left — Education Match (10%) */}
          <motion.div
            initial={{ opacity: 0, x: -30, y: -15 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="absolute top-16 left-2 sm:left-12 z-20"
          >
            <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-rose-500/40 bg-rose-950/80 backdrop-blur-xl shadow-[0_0_25px_rgba(244,63,94,0.3)]">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="font-mono text-xs uppercase tracking-wider text-rose-100 font-semibold">
                Education
              </span>
              <span className="font-mono text-xs font-bold text-white bg-rose-500/30 px-2 py-0.5 rounded-full border border-rose-400/40">
                92%
              </span>
            </div>
          </motion.div>

        </div>

        {/* 3. Transparent Explainability Breakdown ("Not a black-box score") */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
          className="w-full max-w-4xl mt-4 rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-6 sm:p-8 shadow-2xl z-20"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-white/10 gap-2">
            <div>
              <h3 className="text-lg font-light text-white tracking-tight">Not a black-box score.</h3>
              <p className="text-xs text-gray-400 mt-0.5">Weighted signal contribution model</p>
            </div>
            <div className="font-mono text-xs text-indigo-400/90 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full font-medium">
              Weighted Signal Breakdown
            </div>
          </div>

          {/* Micro Signal Breakdown Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 mt-6">
            {signals.map((sig) => (
              <div
                key={sig.id}
                className="flex flex-col gap-1.5 p-3 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
                  <span>{sig.label}</span>
                  <span className="text-white/30">{sig.weight}</span>
                </div>
                <div className="text-base font-light text-white font-mono flex items-baseline justify-between mt-1">
                  <span>{sig.score}</span>
                  <span className="text-[10px] text-indigo-300 font-mono">+ {sig.contribution}</span>
                </div>
                {/* Micro Progress Bar */}
                <div className="w-full h-1 rounded-full bg-white/10 overflow-hidden mt-1">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${sig.color}`}
                    style={{ width: sig.score.includes("%") ? sig.score : "90%" }}
                  />
                </div>
              </div>
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
