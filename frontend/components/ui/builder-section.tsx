"use client";

import { motion } from "framer-motion";
import PixelBlast from "@/components/ui/PixelBlast";

interface BuilderSectionProps {
  onOpenDashboard?: () => void;
}

export default function BuilderSection({ onOpenDashboard }: BuilderSectionProps) {
  const skillsList = [
    "JavaScript", "Node.js", "React", "Express",
    "MongoDB", "TypeScript", "Python", "Docker", "REST APIs"
  ];

  return (
    <section id="builder" className="relative w-full border-t border-white/[.08] bg-[#030305] text-white min-h-screen py-20 flex flex-col items-center justify-between overflow-hidden">
      
      {/* Full Section PixelBlast Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 w-full h-full opacity-60">
        <PixelBlast variant="diamond" pixelSize={6} color="#6366f1" speed={0.4} />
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
          <p className="font-mono text-[10px] md:text-xs uppercase tracking-[.22em] text-cyan-400 font-medium border-l border-cyan-500/50 pl-3 inline-block mb-3">
            Resume Builder
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-white">
            From analysis <span className="text-gray-400 font-normal">to a better resume.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-relaxed text-gray-400 font-light">
            Build, structure, and refine your resume in the same place where you analyze it.
          </p>
        </motion.div>

        {/* 2. Interactive Document Editor Coming Alive */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-4xl my-8 rounded-2xl border border-white/15 bg-black/80 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_0_80px_rgba(0,0,0,0.8)] z-20 relative"
        >
          {/* Top Document Status & Stage Indicator */}
          <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-xs text-white/70">Interactive Document Canvas</span>
            </div>
            <span className="font-mono text-[10px] text-indigo-300 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
              Live Refinement Active
            </span>
          </div>

          {/* Document Header (Stage 1 Entry) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-8 text-center sm:text-left border-b border-white/5 pb-6"
          >
            <h3 className="text-2xl font-light tracking-tight text-white uppercase font-sans">
              ALEX R. DEV
            </h3>
            <p className="font-mono text-xs text-indigo-400/80 mt-1">
              Senior Full Stack & Systems Engineer · alex@dev-portfolio.io
            </p>
          </motion.div>

          {/* Section 1: Experience (Stage 2 & Section 08 Integration) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 font-semibold">
                Experience
              </span>
              <span className="font-mono text-[9px] text-emerald-400/80 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                2024 — Present
              </span>
            </div>

            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02] relative">
              <div className="flex justify-between items-baseline mb-2">
                <h4 className="text-sm font-medium text-white">Backend Developer</h4>
                <span className="font-mono text-xs text-white/40">TechCorp Solutions</span>
              </div>

              {/* Enhanced Bullet Point (Section 08 Physical Insertion) */}
              <div className="text-xs font-sans text-white/80 leading-relaxed pl-3 border-l-2 border-indigo-500/60 my-2">
                &quot;Built and optimized REST APIs using Node.js and Express, improving application response time by 32%.&quot;
              </div>

              {/* Floating AI Recommendation Badge from Section 08 */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-950/60 text-[10px] font-mono text-emerald-300"
              >
                <span className="text-emerald-400 font-bold">✓ Applied Insight:</span>
                <span>Quantified +32% latency reduction metric integrated</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Section 2: Projects & Education (Stage 3 Slide-in) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
          >
            {/* Projects */}
            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 font-semibold block mb-2">
                Projects
              </span>
              <h5 className="text-xs font-medium text-white">Distributed Microservices Engine</h5>
              <p className="text-[11px] text-white/50 mt-1 leading-relaxed">
                High-throughput async event processing pipeline handling 10k req/sec.
              </p>
            </div>

            {/* Education */}
            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/40 font-semibold block mb-2">
                Education
              </span>
              <h5 className="text-xs font-medium text-white">B.S. Computer Science</h5>
              <p className="text-[11px] text-white/50 mt-1 leading-relaxed">
                State University · Graduated Magna Cum Laude (GPA 3.9)
              </p>
            </div>
          </motion.div>

          {/* Section 3: Skills (Stage 4 Population) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mb-8"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-white/40 font-semibold block mb-3">
              Skills & Technologies
            </span>
            <div className="flex flex-wrap gap-2">
              {skillsList.map((skill, idx) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: false }}
                  transition={{ duration: 0.3, delay: 1.1 + idx * 0.05 }}
                  className="font-mono text-xs px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-200"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Stage 6: Export Action Bar (Ready to Export) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 1.4 }}
            className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono text-xs uppercase tracking-wider text-emerald-300 font-semibold">
                Ready to Export
              </span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button 
                onClick={onOpenDashboard}
                className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 font-mono text-xs text-white transition-colors cursor-pointer"
              >
                Open Dashboard
              </button>
              <button 
                onClick={onOpenDashboard}
                className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 font-mono text-xs font-medium text-white shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:opacity-90 transition-opacity cursor-pointer"
              >
                Analyze Now →
              </button>
            </div>
          </motion.div>

        </motion.div>

        {/* 3. Final Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-center mt-4 shrink-0 z-10 flex flex-col items-center"
        >
          <h3 className="text-xl sm:text-2xl font-light tracking-tight text-white">
            Your resume, <span className="text-indigo-400 font-normal">built with intelligence.</span>
          </h3>
          {onOpenDashboard && (
            <button
              onClick={onOpenDashboard}
              className="mt-6 px-8 py-3.5 bg-white text-black rounded-full font-medium text-sm sm:text-base hover:scale-105 hover:shadow-[0_0_30px_10px_rgba(255,255,255,0.25)] transition-all duration-300 cursor-pointer flex items-center gap-2"
            >
              Open Dashboard &rarr;
            </button>
          )}
        </motion.div>

      </div>
    </section>
  );
}
