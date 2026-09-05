"use client";

import { motion } from "framer-motion";
import Silk from "@/components/ui/Silk";

export default function SkillGapSection() {
  const haveSkills = [
    { name: "Node.js", tag: "Backend Runtime", match: "98%" },
    { name: "Express", font: "mono", tag: "Web Framework", match: "94%" },
    { name: "MongoDB", tag: "NoSQL DB", match: "91%" },
    { name: "REST APIs", tag: "Architecture", match: "96%" },
  ];

  const missingSkills = [
    { name: "Docker", tag: "Containerization", priority: "High Gap" },
    { name: "AWS", tag: "Cloud Infrastructure", priority: "Required" },
    { name: "Kubernetes", tag: "Orchestration", priority: "Recommended" },
  ];

  const relatedSkills = [
    { name: "GraphQL", tag: "API Protocol", similarity: "84% Overlap" },
    { name: "Microservices", tag: "System Design", similarity: "79% Overlap" },
  ];

  return (
    <section id="skill-gap" className="relative w-full border-t border-white/[.08] bg-[#030305] text-white min-h-screen py-20 flex flex-col items-center justify-between overflow-hidden">
      
      {/* Full Section Emerald Silk Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 w-full h-full opacity-70">
        <Silk speed={3.2} scale={0.95} color="#042f2eff" noiseIntensity={1.5} rotation={0} />
        <div className="absolute inset-0 backdrop-blur-[6px] bg-[#030305]/60" />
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
            Skill Gap Detection
          </p>
          <h2 className="mt-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-white">
            Know what you have. <span className="text-gray-400 font-normal">See what&apos;s missing.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm md:text-base leading-relaxed text-gray-400 font-light">
            A compatibility score tells you where you stand. We break the match down to show the skills you already have, the ones you&apos;re missing, and the ones that are only weakly represented.
          </p>
        </motion.div>

        {/* 2. Central Transition Pill (Dissolving from Section 06's 85.1%) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="my-6 inline-flex items-center gap-3 px-4 py-2 rounded-full border border-indigo-500/30 bg-black/60 backdrop-blur-xl shadow-[0_0_30px_rgba(99,102,241,0.2)] z-20"
        >
          <span className="font-mono text-xs text-white/60">
            COMPATIBILITY <span className="text-indigo-400 font-semibold">85.1%</span>
          </span>
          <span className="w-1 h-1 rounded-full bg-white/30" />
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" /> Skill Analysis
          </span>
        </motion.div>

        {/* 3. Three Spatial Classification Zones */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full max-w-6xl my-6 z-20">
          
          {/* Zone 1: YOU HAVE (Verified Matched Skills) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="rounded-2xl border border-emerald-500/20 bg-emerald-950/20 backdrop-blur-xl p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(16,185,129,0.1)] hover:border-emerald-500/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20 mb-4">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300 font-semibold">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-[10px]">✓</span>
                  Matched Skills
                </span>
              </div>

              {/* Skill Particles */}
              <div className="flex flex-wrap gap-2.5">
                {haveSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.4, delay: 0.8 + idx * 0.1 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border border-emerald-500/30 bg-emerald-950/60 text-xs font-sans text-emerald-100 hover:scale-105 transition-transform cursor-pointer shadow-md"
                  >
                    <span className="text-emerald-400 font-bold text-xs">✓</span>
                    <span className="font-medium">{skill.name}</span>
                    <span className="font-mono text-[9px] text-emerald-300/60 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                      {skill.match}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-emerald-500/10 font-mono text-[10px] text-emerald-400/50 flex items-center justify-between">
              <span>Core tech stack aligned</span>
              <span>Core Match</span>
            </div>
          </motion.div>

          {/* Zone 2: MISSING (Critical Skill Gaps) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="rounded-2xl border border-rose-500/20 bg-rose-950/20 backdrop-blur-xl p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(244,63,94,0.1)] hover:border-rose-500/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-rose-500/20 mb-4">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-rose-300 font-semibold">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-rose-500/20 border border-rose-500/40 text-rose-400 text-[10px]">+</span>
                  Missing Skills
                </span>
              </div>

              {/* Skill Particles */}
              <div className="flex flex-wrap gap-2.5">
                {missingSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.4, delay: 1.0 + idx * 0.1 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border border-rose-500/30 bg-rose-950/60 text-xs font-sans text-rose-100 hover:scale-105 transition-transform cursor-pointer shadow-md"
                  >
                    <span className="text-rose-400 font-bold text-xs">+</span>
                    <span className="font-medium">{skill.name}</span>
                    <span className="font-mono text-[9px] text-rose-300/70 bg-rose-500/10 px-1.5 py-0.5 rounded">
                      {skill.priority}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-rose-500/10 font-mono text-[10px] text-rose-400/50 flex items-center justify-between">
              <span>Target for resume optimization</span>
              <span>Gap Analysis</span>
            </div>
          </motion.div>

          {/* Zone 3: RELATED (Implicit & Secondary Match) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 1.0 }}
            className="rounded-2xl border border-indigo-500/20 bg-indigo-950/20 backdrop-blur-xl p-6 flex flex-col justify-between shadow-[0_0_40px_rgba(99,102,241,0.1)] hover:border-indigo-500/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-indigo-500/20 mb-4">
                <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-indigo-300 font-semibold">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 text-[10px]">◌</span>
                  Related Skills
                </span>
              </div>

              {/* Skill Particles */}
              <div className="flex flex-wrap gap-2.5">
                {relatedSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.4, delay: 1.2 + idx * 0.1 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border border-indigo-500/30 bg-indigo-950/60 text-xs font-sans text-indigo-100 hover:scale-105 transition-transform cursor-pointer shadow-md"
                  >
                    <span className="text-indigo-400 font-bold text-xs">◌</span>
                    <span className="font-medium">{skill.name}</span>
                    <span className="font-mono text-[9px] text-indigo-300/70 bg-indigo-500/10 px-1.5 py-0.5 rounded">
                      {skill.similarity}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-3 border-t border-indigo-500/10 font-mono text-[10px] text-indigo-400/50 flex items-center justify-between">
              <span>Inferred from contextual experience</span>
              <span>Semantic Affinity</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
