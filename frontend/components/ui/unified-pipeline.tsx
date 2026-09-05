"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import PixelBlast from "./PixelBlast";

// Helper for Typography Blocks
const SectionText = ({ 
  title, 
  headline, 
  description, 
  opacity,
  isActive
}: { 
  title: string; 
  headline: React.ReactNode; 
  description: React.ReactNode; 
  opacity: MotionValue<number>;
  isActive: boolean;
}) => (
  <motion.div 
    style={{ opacity }} 
    className={`absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24 ${isActive ? 'pointer-events-auto' : 'pointer-events-none'}`}
  >
    <p className="text-xs font-mono tracking-[0.2em] uppercase text-gray-500 mb-8 border-l border-black pl-4">
      {title}
    </p>
    <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.05] tracking-tight mb-8 text-black">
      {headline}
    </h2>
    <div className="space-y-4 text-lg md:text-xl text-gray-600 font-light max-w-lg leading-relaxed">
      {description}
    </div>
  </motion.div>
);

// Helper for Pipeline Nodes
const Node = ({ 
  label, 
  y, 
  x = "50%", 
  width = "auto",
  className = "" 
}: {
  label: React.ReactNode; 
  y: number; 
  x?: string; 
  delay?: number;
  width?: string;
  className?: string;
}) => (
  <div 
    className={`absolute left-[${x}] -translate-x-1/2 flex items-center justify-center px-6 py-4 bg-[#0a0a0a] text-white rounded-2xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.2)] font-mono text-sm tracking-widest uppercase z-10 ${className}`}
    style={{ top: y, left: x, width }}
  >
    {label}
  </div>
);

export default function UnifiedPipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Opacities for Left Side Typography (5 sections)
  const op1 = useTransform(scrollYProgress, [0, 0.10, 0.16, 0.20], [1, 1, 0, 0]); // Understand
  const op2 = useTransform(scrollYProgress, [0.14, 0.20, 0.36, 0.40], [0, 1, 1, 0]); // Match
  const op3 = useTransform(scrollYProgress, [0.34, 0.40, 0.56, 0.60], [0, 1, 1, 0]); // Score
  const op4 = useTransform(scrollYProgress, [0.54, 0.60, 0.76, 0.80], [0, 1, 1, 0]); // Gap
  const op5 = useTransform(scrollYProgress, [0.74, 0.80, 1, 1], [0, 1, 1, 1]); // Recommend

  // Camera Pan for Right Side Canvas (shifted up by 500)
  const cameraY = useTransform(scrollYProgress, [0, 1], [0, -2650]);

  // Line Draw Animations based on Scroll
  const line1 = useTransform(scrollYProgress, [0, 0.10], [0, 1]); // Understand
  const line2 = useTransform(scrollYProgress, [0.20, 0.30], [0, 1]); // Match
  const line3 = useTransform(scrollYProgress, [0.40, 0.50], [0, 1]); // Score
  const line4 = useTransform(scrollYProgress, [0.60, 0.70], [0, 1]); // Gap
  const line5 = useTransform(scrollYProgress, [0.80, 0.90], [0, 1]); // Recommend

  return (
    <section ref={containerRef} className="relative h-[500vh] bg-[#fdfcfb] w-full selection:bg-black selection:text-white">
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side: Dynamic Typography */}
        <div className="w-full md:w-[40%] h-full relative z-20 border-r border-black/10 bg-[#fdfcfb]">

          <SectionText 
            title="Understand"
            headline="Words become meaning."
            description={<p>We map extracted text into a semantic space. We know that &quot;Backend Development&quot; and &quot;Server-side Engineering&quot; mean the same thing. Different words, related meaning.</p>}
            opacity={op1}
            isActive={true}
          />

          <SectionText 
            title="Match"
            headline={<>Now we compare<br/>what you have with<br/>what the role needs.</>}
            description={<p>The job description enters the pipeline. We compare your semantic footprint against the specific demands of the role across skills, context, and experience level.</p>}
            opacity={op2}
            isActive={false}
          />

          <SectionText 
            title="Explainable Score"
            headline={<>A score is useful.<br/>Knowing why is better.</>}
            description={<p>Our matching engine doesn&apos;t just output a black-box number. We break down your compatibility by Skill Match, Semantic Similarity, Keyword Coverage, and Experience Depth.</p>}
            opacity={op3}
            isActive={false}
          />

          <SectionText 
            title="Skill Gap"
            headline={<>The match tells you where you stand.<br/>The gaps tell you what to do next.</>}
            description={<p>We explicitly categorize your profile into Matched Skills, Missing Skills, and Related Skills, so you know exactly where you fall short of the job description.</p>}
            opacity={op4}
            isActive={false}
          />

          <SectionText 
            title="Recommend"
            headline="Turn analysis into action."
            description={<p>Finally, we output actionable recommendations. We tell you exactly which keywords to optimize, which skills to learn, and how to strengthen your experience to land the interview.</p>}
            opacity={op5}
            isActive={false}
          />

        </div>

        {/* Right Side: Continuous Pipeline Canvas */}
        <div className="w-full md:w-[60%] h-full relative bg-[#0a0a0a] overflow-hidden">
          {/* PixelBlast Background */}
          <div className="absolute inset-0 z-0">
            <PixelBlast
              variant="circle"
              pixelSize={4}
              color="#3f075c"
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

          {/* The Scrolling Canvas */}
          <motion.div 
            style={{ y: cameraY }}
            className="absolute top-0 left-0 w-full h-[3450px]"
          >
            {/* Master SVG for Connecting Lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" overflow="visible">
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#fff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              {/* Default structural lines (light gray) */}
              <line x1="50%" y1="200" x2="50%" y2="3250" stroke="#fff" strokeWidth="1" strokeOpacity="0.1" strokeDasharray="4 4" />
              
              {/* Animated active lines (Y values shifted -500) */}
              <motion.path d="M 50% 250 L 50% 400" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line1 }} />
              
              {/* Fork from JD */}
              <motion.path d="M 50% 450 L 50% 650" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line2 }} />
              <motion.path d="M 80% 550 L 80% 650 L 50% 650" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" style={{ pathLength: line2 }} />
              <motion.path d="M 50% 650 L 50% 800" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line2 }} />
              <motion.path d="M 50% 850 L 50% 1000" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line2 }} />

              <motion.path d="M 50% 1050 L 50% 1300" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line3 }} />
              <motion.path d="M 50% 1350 L 50% 1700" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line3 }} />

              <motion.path d="M 50% 1750 L 50% 2000" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line4 }} />
              
              {/* Skill Gap Forks */}
              <motion.path d="M 50% 2050 L 50% 2150 L 20% 2150 L 20% 2200" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" style={{ pathLength: line4 }} />
              <motion.path d="M 50% 2050 L 50% 2200" stroke="rgba(255,255,255,0.5)" strokeWidth="2" style={{ pathLength: line4 }} />
              <motion.path d="M 50% 2050 L 50% 2150 L 80% 2150 L 80% 2200" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" style={{ pathLength: line4 }} />

              <motion.path d="M 20% 2250 L 20% 2400 L 50% 2400 L 50% 2600" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" style={{ pathLength: line5 }} />
              <motion.path d="M 50% 2250 L 50% 2600" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" style={{ pathLength: line5 }} />
              <motion.path d="M 80% 2250 L 80% 2400 L 50% 2400 L 50% 2600" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" style={{ pathLength: line5 }} />
              
              <motion.path d="M 50% 2650 L 50% 2800" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" style={{ pathLength: line5 }} />
            </svg>

            {/* Nodes (Y values shifted -500) */}

            {/* Section 06: Understand */}
            <Node label="SKILLS + ENTITIES" y={200} />
            <Node label="SEMANTIC REPRESENTATION" y={400} className="!bg-[#1a1a1a] border-gray-700" />
            <div className="absolute top-[550px] left-[50%] -translate-x-1/2 flex items-center justify-center gap-12 z-10 w-full max-w-lg">
               <div className="text-center">
                 <div className="w-16 h-16 rounded-full border border-gray-300 bg-white/50 backdrop-blur shadow-sm mx-auto flex items-center justify-center font-mono text-[10px] mb-2">Backend</div>
               </div>
               <div className="h-px w-16 bg-gray-300"></div>
               <div className="text-center">
                 <div className="w-20 h-20 rounded-full border-2 border-[#111] bg-white shadow-md mx-auto flex items-center justify-center font-mono text-xs font-bold mb-2">MEANING</div>
               </div>
               <div className="h-px w-16 bg-gray-300"></div>
               <div className="text-center">
                 <div className="w-16 h-16 rounded-full border border-gray-300 bg-white/50 backdrop-blur shadow-sm mx-auto flex items-center justify-center font-mono text-[10px] mb-2 text-center">Server<br/>Side</div>
               </div>
            </div>

            {/* Section 07: Match */}
            <Node label="JOB DESCRIPTION" y={500} x="80%" className="!bg-white !text-black" />
            <Node label="NLP ENGINE" y={800} className="!bg-[#1a1a1a] border-gray-700" />
            <Node label="MATCHING ENGINE" y={1000} className="!bg-[#1a1a1a] border-gray-700" />

            {/* Section 08: Score */}
            <Node label="COMPATIBILITY SCORE" y={1300} />
            <div className="absolute top-[1450px] left-[50%] -translate-x-1/2 flex flex-col gap-3 w-64 z-10">
               <div className="flex justify-between items-center bg-white p-3 border border-gray-200 rounded-lg shadow-sm"><span className="font-mono text-xs text-gray-500">Skill Match</span><span className="font-bold text-sm">35%</span></div>
               <div className="flex justify-between items-center bg-white p-3 border border-gray-200 rounded-lg shadow-sm"><span className="font-mono text-xs text-gray-500">Semantic Sim</span><span className="font-bold text-sm">25%</span></div>
               <div className="flex justify-between items-center bg-white p-3 border border-gray-200 rounded-lg shadow-sm"><span className="font-mono text-xs text-gray-500">Experience</span><span className="font-bold text-sm">15%</span></div>
               <div className="flex justify-between items-center bg-white p-3 border border-gray-200 rounded-lg shadow-sm"><span className="font-mono text-xs text-gray-500">Keyword Cov</span><span className="font-bold text-sm">15%</span></div>
            </div>
            
            <div className="absolute top-[1750px] left-[50%] -translate-x-1/2 z-10 text-center">
              <div className="text-[120px] font-black tracking-tighter leading-none drop-shadow-2xl text-black">
                85.1<span className="text-6xl text-gray-400">%</span>
              </div>
            </div>

            {/* Section 09: Skill Gap */}
            <Node label="SKILL GAP" y={2000} />
            <Node label="MATCHED" y={2200} x="20%" className="!bg-white !text-black border-green-200" />
            <Node label="MISSING" y={2200} x="80%" className="!bg-white !text-black border-red-200" />
            <Node label="RELATED" y={2200} x="50%" className="!bg-white !text-black border-blue-200" />

            <div className="absolute top-[2270px] left-[20%] -translate-x-1/2 text-center w-32 z-10"><span className="block font-mono text-[10px] text-gray-500 bg-white border border-gray-200 p-1 mb-1 rounded shadow-sm">Node.js</span><span className="block font-mono text-[10px] text-gray-500 bg-white border border-gray-200 p-1 rounded shadow-sm">MongoDB</span></div>
            <div className="absolute top-[2270px] left-[80%] -translate-x-1/2 text-center w-32 z-10"><span className="block font-mono text-[10px] text-gray-500 bg-white border border-gray-200 p-1 mb-1 rounded shadow-sm">Docker</span><span className="block font-mono text-[10px] text-gray-500 bg-white border border-gray-200 p-1 rounded shadow-sm">AWS</span></div>
            <div className="absolute top-[2270px] left-[50%] -translate-x-1/2 text-center w-32 z-10"><span className="block font-mono text-[10px] text-gray-500 bg-white border border-gray-200 p-1 mb-1 rounded shadow-sm">REST APIs</span></div>

            {/* Section 10: Recommend */}
            <Node label="RECOMMENDATION ENGINE" y={2600} className="!bg-[#1a1a1a] border-gray-700" />
            
            <div className="absolute top-[2800px] left-[50%] -translate-x-1/2 w-full max-w-sm flex flex-col gap-4 z-10">
               <button className="w-full py-4 bg-black text-white font-mono text-sm tracking-widest uppercase rounded-xl hover:bg-gray-800 transition-colors shadow-lg">Improve Resume</button>
               <button className="w-full py-4 bg-white text-black border border-gray-300 font-mono text-sm tracking-widest uppercase rounded-xl hover:bg-gray-50 transition-colors shadow-sm">Learn Docker</button>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
