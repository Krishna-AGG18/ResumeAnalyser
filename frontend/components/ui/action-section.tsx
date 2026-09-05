"use client";

import { motion } from "framer-motion";
import MoltenMetal from "@/components/ui/MoltenMetal";

export default function ActionSection() {
  const capabilities = [
    {
      num: "01",
      title: "Weak Bullet Rectification",
      desc: "Replaces passive phrasing like 'Worked on' with decisive action verbs ('Architected', 'Optimized', 'Deployed').",
      color: "text-indigo-400",
      borderColor: "border-indigo-500/20",
    },
    {
      num: "02",
      title: "Measurable Impact Prompts",
      desc: "Highlights opportunities to add percentages, throughput, and scale without inventing unsupported facts.",
      color: "text-emerald-400",
      borderColor: "border-emerald-500/20",
    },
    {
      num: "03",
      title: "Project Scope Depth",
      desc: "Transforms vague project mentions into clear architectural accomplishments and tech stack references.",
      color: "text-cyan-400",
      borderColor: "border-cyan-500/20",
    },
    {
      num: "04",
      title: "Contextual Keywords",
      desc: "Ensures missing role-specific keywords are naturally integrated into relevant experience bullet points.",
      color: "text-purple-400",
      borderColor: "border-purple-500/20",
    },
  ];

  return (
    <section className="relative w-full border-t border-white/[.08] bg-[#030305] text-white min-h-screen py-20 flex flex-col items-center justify-between overflow-hidden">
      
      {/* Full Section MoltenMetal Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 w-full h-full opacity-60">
        <MoltenMetal
          color1="#021a12"
          color2="#10b981"
          color3="#a7f3d0"
          speed={0.3}
          scale={3.5}
          detail={2.5}
          glow={1.4}
          colorMode="frost"
          grain={true}
          grainIntensity={0.04}
          opacity={0.8}
        />
        <div className="absolute inset-0 backdrop-blur-[6px] bg-[#030305]/65" />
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
          <p className="font-mono text-[10px] md:text-xs uppercase tracking-[.22em] text-emerald-400 font-medium border-l border-emerald-500/50 pl-3 inline-block mb-3">
            Resume Intelligence
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-white">
            Don&apos;t just find the gaps. <span className="text-gray-400 font-normal">Fix the story.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-relaxed text-gray-400 font-light">
            Turn your analysis into actionable improvements. Identify weak bullet points, missing technologies, poorly described projects, and places where your experience could be communicated more effectively.
          </p>
        </motion.div>

        {/* 2. Interactive Document Transformation Card */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="w-full max-w-4xl my-8 rounded-2xl border border-white/10 bg-black/70 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_0_60px_rgba(0,0,0,0.8)] z-20"
        >
          {/* Document Header Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 text-xs font-mono text-white/50 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 text-white/60 font-mono text-xs">Experience Section</span>
            </div>
            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-mono">
              Document Optimization
            </span>
          </div>

          {/* Document Excerpt Title */}
          <div className="mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-400 font-semibold block mb-1">
              EXPERIENCE EXCERPT
            </span>
            <h4 className="text-sm font-sans font-medium text-white/80">
              Backend Developer — <span className="text-white/40">2024</span>
            </h4>
          </div>

          {/* AI Detection Annotation */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-amber-500/30 bg-amber-950/40 text-amber-200 text-xs font-mono mb-6 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-semibold uppercase tracking-wider text-[10px] text-amber-300">
              Impact Insight:
            </span>
            <span className="text-white/70 font-sans text-xs">
              Phrasing is passive (&quot;Developed&quot;) and lacks measurable impact metrics.
            </span>
          </motion.div>

          {/* Before vs After Diff Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* BEFORE Box */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="p-5 rounded-xl border border-red-500/20 bg-red-950/20 text-red-200/80 font-mono text-xs flex flex-col justify-between min-h-[120px]"
            >
              <div>
                <span className="text-[10px] font-sans uppercase tracking-wider text-red-400 font-bold block mb-2">
                  Original Statement
                </span>
                <p className="text-xs leading-relaxed font-sans text-white/70">
                  &quot;<span className="line-through decoration-red-400/80 text-white/50">Developed backend APIs</span> using Node.js and Express.&quot;
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-red-500/10 text-[9px] font-mono text-red-400/60">
                Passive phrasing · Missing results
              </div>
            </motion.div>

            {/* AFTER Box */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="p-5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 text-emerald-100 font-mono text-xs flex flex-col justify-between min-h-[120px] shadow-[0_0_30px_rgba(16,185,129,0.15)]"
            >
              <div>
                <span className="text-[10px] font-sans uppercase tracking-wider text-emerald-400 font-bold block mb-2">
                  Refined Statement
                </span>
                <p className="text-xs leading-relaxed font-sans text-white/90">
                  &quot;<span className="text-emerald-300 font-medium bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-400/40">Built and optimized REST APIs</span> using Node.js and Express, <span className="text-emerald-300 font-medium bg-emerald-500/20 px-1.5 py-0.5 rounded border border-emerald-400/40">improving application response time by 32%</span>.&quot;
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-emerald-500/20 text-[9px] font-mono text-emerald-400/80 flex items-center justify-between">
                <span>Active verbs · Quantified result</span>
                <span className="font-bold">Improved Impact</span>
              </div>
            </motion.div>

          </div>

          {/* Factual Integrity Disclaimer Note */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-white/40">
            <span className="text-indigo-400">ℹ Note:</span>
            <span>Quantified impact suggestions enhance structure based on supported experience—never invented facts.</span>
          </div>

        </motion.div>

        {/* 3. Four Actionable Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl my-4 z-20">
          {capabilities.map((cap, idx) => (
            <motion.div
              key={cap.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6, delay: 1.1 + idx * 0.1 }}
              className={`p-5 rounded-2xl border ${cap.borderColor} bg-white/[0.02] backdrop-blur-xl hover:bg-white/[0.04] transition-colors flex flex-col justify-between`}
            >
              <div>
                <span className={`font-mono text-xs font-bold ${cap.color} block mb-1`}>
                  {cap.num}
                </span>
                <h4 className="text-sm font-light text-white tracking-tight mb-2">
                  {cap.title}
                </h4>
                <p className="text-xs text-white/50 leading-relaxed font-sans">
                  {cap.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
