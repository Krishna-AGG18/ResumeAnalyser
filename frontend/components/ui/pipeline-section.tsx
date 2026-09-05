"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import PixelBlast from "@/components/ui/PixelBlast";

type NodeProps = { label: string; detail?: string; className?: string; opacity: MotionValue<number>; scale?: MotionValue<number> };

function PipelineNode({ label, detail, className = "", opacity, scale }: NodeProps) {
  const visibleOpacity = useTransform(opacity, [0, 1], [0.32, 1]);
  // Base glassmorphism if no specific bg/border is passed
  const hasBg = className.includes("bg-");
  const hasBorder = className.includes("border-");
  const bgClass = hasBg ? "" : "bg-black/50 bg-gradient-to-br from-white/[0.05] to-transparent";
  const borderClass = hasBorder ? "" : "border-white/10";
  
  return (
    <motion.div 
      style={{ opacity: visibleOpacity, scale }} 
      className={`absolute z-10 rounded-xl border px-4 py-3 text-center shadow-[0_8px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-500 ${bgClass} ${borderClass} ${className}`}
    >
      <p className="font-mono text-[11px] font-medium uppercase tracking-[.16em] text-white">{label}</p>
      {detail && <p className="mt-2 font-mono text-[9px] uppercase tracking-[.08em] text-white/60">{detail}</p>}
    </motion.div>
  );
}

function AnimatedPath({ d, progress, pulse = false, color = "255,255,255" }: { d: string; progress: MotionValue<number>; pulse?: boolean; color?: string }) {
  const offsetDistance = useTransform(progress, [0, 1], ["0%", "100%"]);
  return (
    <>
      <motion.path d={d} fill="none" stroke={`rgba(${color},0.2)`} strokeWidth="2" strokeDasharray="5 9" pathLength={1} style={{ pathLength: progress }} />
      <motion.path d={d} fill="none" stroke={`rgba(${color},0.6)`} strokeWidth="1.5" pathLength={1} style={{ pathLength: progress }} />
      {pulse && <motion.circle r="4" fill={`rgb(${color})`} style={{ offsetPath: `path('${d}')`, offsetDistance, opacity: progress, filter: `drop-shadow(0 0 6px rgba(${color},0.8))` }} />}
    </>
  );
}

export default function PipelineSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stage1 = useTransform(scrollYProgress, [0.02, 0.16], [0, 1]);
  const stage2 = useTransform(scrollYProgress, [0.12, 0.3], [0, 1]);
  const stage3 = useTransform(scrollYProgress, [0.25, 0.46], [0, 1]);
  const stage4 = useTransform(scrollYProgress, [0.41, 0.64], [0, 1]);
  const stage5 = useTransform(scrollYProgress, [0.62, 0.92], [0, 1]);
  const finalOpacity = useTransform(scrollYProgress, [0.86, 0.96, 1], [0, 1, 1], { clamp: true });
  const finalScale = useTransform(scrollYProgress, [0.86, 0.96, 1], [0.8, 1, 1], { clamp: true });
  const conceptScale = useTransform(scrollYProgress, [0.32, 0.7], [0.95, 1]);

  return <section ref={ref} id="how-it-works" className="relative h-[400vh] w-full bg-black text-white">
    <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden lg:flex-row">
      <div className="relative z-20 flex w-full flex-col justify-center border-b border-white/10 bg-black px-7 py-10 sm:px-12 lg:w-[38%] lg:border-b-0 lg:border-r lg:px-16 xl:px-24">
        <p className="mb-6 border-l border-cyan-500 pl-4 font-mono text-[10px] uppercase tracking-[.22em] text-cyan-400">How it works</p>
        <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-medium leading-[1.05] tracking-tight mb-8">From a document<br />to <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">intelligence.</span></h2>
        <p className="max-w-md text-lg text-gray-400 font-light leading-relaxed">We turn an unstructured resume and job description into structured information that can be understood, compared, and analyzed.</p>
        <div className="mt-12 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[.16em] text-gray-500"><span className="h-px w-8 bg-gray-500" />Input → Meaning → Match</div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 py-5 sm:px-10 lg:px-12">
        <div className="absolute inset-0 z-0">
          <PixelBlast
            variant="circle"
            pixelSize={4}
            color="#111111"
            patternScale={5.5}
            patternDensity={1.45}
            pixelSizeJitter={0.1}
            enableRipples
            rippleSpeed={0.4}
            rippleThickness={0.12}
            rippleIntensityScale={1.5}
            liquid
            liquidStrength={0.12}
            liquidRadius={1.2}
            liquidWobbleSpeed={5}
            speed={0.5}
            edgeFade={0.27}
            transparent
          />
        </div>
        <div className="relative h-[min(90vh,1200px)] w-full max-w-[900px] min-w-[560px]">
          <div className="absolute left-1/2 top-[2%] -translate-x-1/2 font-mono text-[9px] uppercase tracking-[.24em] text-cyan-500/70">Input</div>
          <PipelineNode label="Your Resume" detail="document" opacity={stage1} className="left-[7%] top-[6%] w-[28%] border-cyan-500/40 bg-cyan-950/30 shadow-[0_0_20px_rgba(6,182,212,0.15)]" />
          <PipelineNode label="Job Description" detail="requirements" opacity={stage1} className="right-[7%] top-[6%] w-[31%] border-cyan-500/40 bg-cyan-950/30 shadow-[0_0_20px_rgba(6,182,212,0.15)]" />
          
          <PipelineNode label="NLP Engine" detail="parse · clean · structure" opacity={stage2} className="left-1/2 top-[18%] w-[39%] -translate-x-1/2 border-fuchsia-500/50 bg-fuchsia-950/30 shadow-[0_0_30px_rgba(217,70,239,0.2)]" />
          
          <PipelineNode label="Skills" opacity={stage3} className="left-[6%] top-[31%] w-[16%] border-emerald-500/40 bg-emerald-950/20 shadow-[0_0_20px_rgba(16,185,129,0.15)]" />
          <PipelineNode label="Entities" opacity={stage3} className="left-[25%] top-[31%] w-[16%] border-indigo-500/40 bg-indigo-950/20 shadow-[0_0_20px_rgba(99,102,241,0.15)]" />
          <PipelineNode label="Experience" opacity={stage3} className="left-[44%] top-[31%] w-[19%] border-blue-500/40 bg-blue-950/20 shadow-[0_0_20px_rgba(59,130,246,0.15)]" />
          <PipelineNode label="Education" opacity={stage3} className="right-[18%] top-[31%] w-[18%] border-amber-500/40 bg-amber-950/20 shadow-[0_0_20px_rgba(245,158,11,0.15)]" />
          <PipelineNode label="Keywords" opacity={stage3} className="right-[1%] top-[31%] w-[16%] border-rose-500/40 bg-rose-950/20 shadow-[0_0_20px_rgba(244,63,94,0.15)]" />
          
          <PipelineNode label="Semantic Engine" detail="embeddings · similarity · context" opacity={stage4} scale={conceptScale} className="left-1/2 top-[42%] w-[47%] -translate-x-1/2 border-purple-500/50 bg-purple-950/30 shadow-[0_0_40px_rgba(168,85,247,0.25)]" />
          <PipelineNode label="Matching Engine" detail="compare · classify · explain" opacity={stage5} className="left-1/2 top-[55%] w-[45%] -translate-x-1/2 border-indigo-500/50 bg-indigo-950/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]" />
          
          <PipelineNode label="Matched" opacity={stage5} className="left-[13%] top-[69%] w-[20%] border-emerald-500/40 bg-emerald-950/30 shadow-[0_0_25px_rgba(16,185,129,0.2)]" />
          <PipelineNode label="Missing" opacity={stage5} className="left-1/2 top-[69%] w-[20%] -translate-x-1/2 border-rose-500/40 bg-rose-950/30 shadow-[0_0_25px_rgba(244,63,94,0.2)]" />
          <PipelineNode label="Related" opacity={stage5} className="right-[13%] top-[69%] w-[20%] border-amber-500/40 bg-amber-950/30 shadow-[0_0_25px_rgba(245,158,11,0.2)]" />
          
          <motion.div style={{ opacity: finalOpacity, scale: finalScale }} className="absolute left-1/2 top-[93%] z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-2xl border border-violet-500/50 bg-black/60 bg-gradient-to-br from-violet-500/[0.15] to-transparent px-10 py-6 text-center shadow-[0_16px_64px_rgba(139,92,246,0.3)] backdrop-blur-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[.25em] text-violet-300">Explainable match</p>
            <p className="mt-2 text-4xl font-medium tracking-tight text-white">82<span className="text-4xl text-violet-400">%</span></p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[.16em] text-violet-400/60">Compatibility</p>
          </motion.div>

          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
            {/* Input to NLP (Cyan: 6,182,212) */}
            <AnimatedPath d="M210 120 C210 160 500 140 500 180" progress={stage1} pulse color="6,182,212" />
            <AnimatedPath d="M790 120 C790 160 500 140 500 180" progress={stage1} pulse color="6,182,212" />
            
            {/* NLP to Features (Fuchsia: 217,70,239) */}
            <AnimatedPath d="M500 240 C500 290 130 270 130 310" progress={stage2} pulse color="217,70,239" />
            <AnimatedPath d="M500 240 C500 290 310 270 310 310" progress={stage2} color="217,70,239" />
            <AnimatedPath d="M500 240 L500 310" progress={stage2} color="217,70,239" />
            <AnimatedPath d="M500 240 C500 290 690 270 690 310" progress={stage2} color="217,70,239" />
            <AnimatedPath d="M500 240 C500 290 870 270 870 310" progress={stage2} color="217,70,239" />
            
            {/* Features to Semantic Engine (Mixed Colors -> Purple: 168,85,247) */}
            <AnimatedPath d="M130 360 C130 400 500 390 500 420" progress={stage3} color="16,185,129" /> {/* Emerald */}
            <AnimatedPath d="M310 360 C310 400 500 390 500 420" progress={stage3} color="99,102,241" /> {/* Indigo */}
            <AnimatedPath d="M500 360 L500 420" progress={stage3} color="59,130,246" /> {/* Blue */}
            <AnimatedPath d="M690 360 C690 400 500 390 500 420" progress={stage3} color="245,158,11" /> {/* Amber */}
            <AnimatedPath d="M870 360 C870 400 500 390 500 420" progress={stage3} pulse color="244,63,94" /> {/* Rose */}
            
            {/* Semantic to Matching (Purple: 168,85,247) */}
            <AnimatedPath d="M500 490 L500 550" progress={stage4} pulse color="168,85,247" />
            
            {/* Matching to Results (Indigo: 99,102,241) */}
            <AnimatedPath d="M500 620 C500 660 230 650 230 690" progress={stage5} color="99,102,241" />
            <AnimatedPath d="M500 620 L500 690" progress={stage5} color="99,102,241" />
            <AnimatedPath d="M500 620 C500 660 770 650 770 690" progress={stage5} color="99,102,241" />
            
            {/* Results to Final (Emerald, Rose, Amber -> Violet: 139,92,246) */}
            <AnimatedPath d="M230 760 C230 840 500 820 500 900" progress={finalOpacity} color="16,185,129" />
            <AnimatedPath d="M500 760 L500 900" progress={finalOpacity} color="244,63,94" />
            <AnimatedPath d="M770 760 C770 840 500 820 500 900" progress={finalOpacity} color="245,158,11" />
          </svg>
        </div>
      </div>
    </div>
  </section>;
}