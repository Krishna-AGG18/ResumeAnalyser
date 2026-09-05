"use client";

import { motion } from "framer-motion";
import MoltenMetal from "@/components/ui/MoltenMetal";

export default function SemanticMatching() {
  return (
    <section id="features" className="relative w-full border-t border-white/[.08] bg-[#030305] text-white min-h-screen py-16 flex items-center justify-center overflow-hidden">
      
      {/* Full Section MoltenMetal Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 w-full h-full opacity-80">
        <MoltenMetal
          color1="#050112"
          color2="#1900ef"
          color3="#FFFFFF"
          speed={0.35}
          scale={4}
          detail={3}
          glow={1.6}
          coreSize={0.1}
          swirl={1}
          fold={-0.2}
          blackPoint={0.05}
          brightness={1.3}
          colorMode="molten"
          grain={true}
          grainIntensity={0.05}
          mouseInteraction={true}
          mouseStrength={0.3}
          opacity={0.8}
        />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col justify-between items-center my-auto">
        
        {/* 1. Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center shrink-0 pt-2 z-10"
        >
          <p className="font-mono text-[10px] md:text-xs uppercase tracking-[.22em] text-indigo-400 font-medium border-l border-indigo-500/50 pl-3 inline-block mb-3">
            Semantic Matching
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-white">
            Same meaning. <span className="text-gray-400 font-normal">Different words.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-relaxed text-gray-400 font-light">
            A resume doesn&apos;t have to use the exact words from a job description to be relevant.
          </p>
        </motion.div>

        {/* 2. Main Visualization Space */}
        <div className="relative z-10 w-full max-w-5xl my-6 flex flex-col items-center">
          
          {/* Top Row: Resume Card | Semantic Space | Job Description */}
          <div className="relative w-full min-h-[220px] flex items-center justify-center">
            
            {/* SVG Animated Curves Overlay (Confined strictly to top row) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none hidden md:block z-10"
              viewBox="0 0 1000 220"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#c084fc" stopOpacity="1" />
                  <stop offset="100%" stopColor="#818cf8" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="lineGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#34d399" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#38bdf8" stopOpacity="1" />
                  <stop offset="100%" stopColor="#34d399" stopOpacity="0.8" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Path 1: backend APIs <-> Backend Development <-> server-side development */}
              <motion.path
                d="M 335 75 C 400 75, 430 75, 500 75 C 570 75, 600 75, 665 75"
                fill="none"
                stroke="url(#lineGrad1)"
                strokeWidth="2.5"
                filter="url(#glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeInOut" }}
              />

              {/* Path 2: Node.js <-> Node.js Runtime <-> Node.js */}
              <motion.path
                d="M 335 145 C 400 145, 430 145, 500 145 C 570 145, 600 145, 665 145"
                fill="none"
                stroke="url(#lineGrad2)"
                strokeWidth="2.5"
                filter="url(#glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 1.2, delay: 1.1, ease: "easeInOut" }}
              />
            </svg>

            {/* Document Cards & Middle Semantic Space Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center w-full z-20">
              
              {/* Left Document: RESUME (Stage 1 Entry) */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="md:col-span-4 flex justify-center md:justify-end"
              >
                <div className="w-full max-w-sm rounded-xl border border-white/10 bg-black/60 backdrop-blur-xl p-5 shadow-2xl text-xs">
                  {/* Document Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[10px] tracking-widest text-white/40 uppercase font-mono">
                    <span className="flex items-center gap-1.5 font-medium text-white/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" /> RESUME EXCERPT
                    </span>
                  </div>
                  
                  {/* Document Section */}
                  <div className="pt-3 pb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 font-semibold">
                      Experience
                    </span>
                  </div>

                  {/* Raw Text with Animated Highlights */}
                  <div className="text-xs font-sans font-light leading-relaxed text-white/70">
                    &quot;Developed{" "}
                    <motion.span
                      initial={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}
                      whileInView={{
                        backgroundColor: "rgba(99, 102, 241, 0.35)",
                        borderColor: "rgba(129, 140, 248, 0.6)",
                        boxShadow: "0 0 15px rgba(99, 102, 241, 0.3)",
                      }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.6, delay: 0.9 }}
                      className="inline-block px-1.5 py-0.5 rounded border font-medium text-white transition-all"
                    >
                      backend APIs
                    </motion.span>{" "}
                    using{" "}
                    <motion.span
                      initial={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}
                      whileInView={{
                        backgroundColor: "rgba(16, 185, 129, 0.35)",
                        borderColor: "rgba(52, 211, 153, 0.6)",
                        boxShadow: "0 0 15px rgba(16, 185, 129, 0.3)",
                      }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.6, delay: 1.2 }}
                      className="inline-block px-1.5 py-0.5 rounded border font-medium text-white transition-all"
                    >
                      Node.js
                    </motion.span>.&quot;
                  </div>
                </div>
              </motion.div>

              {/* Central "SEMANTIC SPACE" (Stage 3 Clustering) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.8, delay: 1.4 }}
                className="md:col-span-4 flex flex-col items-center justify-center my-2 md:my-0 py-4 px-2 relative z-30"
              >
                <div className="text-center mb-3">
                  <span className="font-mono text-[9px] uppercase tracking-[.3em] text-indigo-300/70 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full backdrop-blur-sm">
                    Semantic Space
                  </span>
                </div>

                {/* Dynamic Cluster Badges */}
                <div className="flex flex-col gap-2.5 items-center w-full">
                  
                  {/* Cluster Node 1 */}
                  <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 1.6 }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/40 bg-indigo-950/80 backdrop-blur-md shadow-[0_0_20px_rgba(99,102,241,0.25)] z-20"
                  >
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-200 font-medium">
                      Backend Development
                    </span>
                    <span className="text-[10px] text-white/40 font-mono">0.94</span>
                  </motion.div>

                  {/* Cluster Node 2 */}
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 1.8 }}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/80 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.25)] z-20"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-200 font-medium">
                      Node.js Runtime
                    </span>
                    <span className="text-[10px] text-white/40 font-mono">1.00</span>
                  </motion.div>

                </div>
              </motion.div>

              {/* Right Document: JOB DESCRIPTION (Stage 1 Entry) */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="md:col-span-4 flex justify-center md:justify-start"
              >
                <div className="w-full max-w-sm rounded-xl border border-white/10 bg-black/60 backdrop-blur-xl p-5 shadow-2xl text-xs">
                  {/* Document Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[10px] tracking-widest text-white/40 uppercase font-mono">
                    <span className="flex items-center gap-1.5 font-medium text-white/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> JOB REQUIREMENT
                    </span>
                  </div>
                  
                  {/* Document Section */}
                  <div className="pt-3 pb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 font-semibold">
                      Requirements
                    </span>
                  </div>

                  {/* Raw Text with Animated Highlights */}
                  <div className="text-xs font-sans font-light leading-relaxed text-white/70">
                    &quot;Experience with{" "}
                    <motion.span
                      initial={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}
                      whileInView={{
                        backgroundColor: "rgba(99, 102, 241, 0.35)",
                        borderColor: "rgba(129, 140, 248, 0.6)",
                        boxShadow: "0 0 15px rgba(99, 102, 241, 0.3)",
                      }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.6, delay: 0.9 }}
                      className="inline-block px-1.5 py-0.5 rounded border font-medium text-white transition-all"
                    >
                      server-side development
                    </motion.span>{" "}
                    using{" "}
                    <motion.span
                      initial={{ backgroundColor: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)" }}
                      whileInView={{
                        backgroundColor: "rgba(16, 185, 129, 0.35)",
                        borderColor: "rgba(52, 211, 153, 0.6)",
                        boxShadow: "0 0 15px rgba(16, 185, 129, 0.3)",
                      }}
                      viewport={{ once: false }}
                      transition={{ duration: 0.6, delay: 1.2 }}
                      className="inline-block px-1.5 py-0.5 rounded border font-medium text-white transition-all"
                    >
                      Node.js
                    </motion.span>.&quot;
                  </div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Vertical Connecting Pulse Line down to Score Card */}
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            whileInView={{ opacity: 1, scaleY: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6, delay: 2.0 }}
            className="w-px h-8 bg-gradient-to-b from-indigo-500/60 via-purple-500/40 to-transparent my-2 origin-top"
          />

          {/* 3. Stage 4: Score Card (The Reward at the End) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 25 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.8, delay: 2.2, ease: "easeOut" }}
            className="w-full max-w-md text-center rounded-2xl border border-white/15 bg-black/80 p-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl z-30"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
              <span className="font-mono text-[9px] uppercase tracking-[.25em] text-indigo-300 font-medium">
                Semantic Match
              </span>
            </div>

            <div className="mt-1 text-6xl font-light tracking-tight text-white flex items-center justify-center gap-1">
              <span>0.90</span>
            </div>

            <p className="mt-3 font-mono text-[9px] uppercase tracking-[.2em] text-white/40">
              Different words · Same meaning
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
