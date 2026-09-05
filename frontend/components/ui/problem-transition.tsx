"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Concept({ label, x, y, opacity }: { label: string; x: MotionValue<number>; y: MotionValue<number>; opacity: MotionValue<number> }) {
  return <motion.span style={{ x, y, opacity }} className="absolute rounded-full border border-black/15 bg-[#fdfdfd] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-black shadow-[0_8px_24px_rgba(0,0,0,.06)]">{label}</motion.span>;
}

export default function ProblemTransition() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const extractOpacity = useTransform(scrollYProgress, [0.18, 0.34], [0, 1]);
  const highlightOpacity = useTransform(scrollYProgress, [0.1, 0.28], [0.3, 1]);
  const lineOpacity = useTransform(scrollYProgress, [0.42, 0.62], [0, 1]);
  const resolutionOpacity = useTransform(scrollYProgress, [0.72, 0.86], [0, 1]);
  const resumeX = useTransform(scrollYProgress, [0.45, 0.8], [0, 30]);
  const resumeY = useTransform(scrollYProgress, [0.45, 0.8], [0, 25]);
  const jdX = useTransform(scrollYProgress, [0.45, 0.8], [0, -30]);
  const jdY = useTransform(scrollYProgress, [0.45, 0.8], [0, -25]);
  const clusterScale = useTransform(scrollYProgress, [0.58, 0.82], [0.7, 1]);

  return <section ref={sectionRef} className="relative h-[460vh] w-full bg-[#fdfdfd] text-black selection:bg-black selection:text-white">
    <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden md:flex-row">
      <div className="relative z-10 flex h-1/2 w-full flex-col justify-between border-b border-gray-100 p-8 md:h-full md:w-[43%] md:border-b-0 md:border-r md:p-16 lg:p-24">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .8 }}>
          <p className="mb-8 border-l border-black pl-4 font-mono text-xs uppercase tracking-[.2em] text-gray-400 md:mb-10">The Problem</p>
          <h2 className="max-w-xl text-5xl font-medium leading-[1.02] tracking-[-.06em] md:text-[4.2vw]">Keywords don&apos;t tell<br />the whole story.</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: .35 }}>
          <div className="mb-8 max-w-md space-y-4 text-base font-light leading-relaxed text-gray-500 md:mb-16 md:space-y-6 md:text-xl"><p>Two resumes can describe the same experience differently.</p><p>Two job descriptions can ask for the same capability using different words.</p><p className="font-normal text-black">Finding a match shouldn&apos;t depend on whether the words are identical.</p></div>
          <div className="flex flex-col gap-3 font-mono text-[10px] font-medium tracking-[.2em]"><span className="text-gray-400">WORDS ARE THE INPUT.</span><span>MEANING IS THE MATCH.</span></div>
        </motion.div>
      </div>

      <div className="relative flex h-1/2 w-full items-center justify-center overflow-hidden bg-[#fdfdfd] md:h-full md:w-[57%]">
        <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(circle_at_center,rgba(0,0,0,.08)_1px,transparent_1px)] [background-size:28px_28px]" />
        <div className="relative h-full w-full max-w-3xl">
          <motion.div style={{ x: resumeX, y: resumeY }} className="document-card absolute left-[7%] top-[12%] z-10 w-[min(310px,42vw)] border border-black/10 bg-white p-5 shadow-[0_18px_50px_rgba(0,0,0,.07)] md:p-7"><p className="mb-5 font-mono text-[9px] uppercase tracking-[.2em] text-gray-400">Resume</p><div className="mb-5 h-px w-12 bg-black/20" /><p className="font-serif text-lg leading-relaxed text-gray-800 md:text-2xl">&quot;Developed <motion.span style={{ opacity: highlightOpacity }} className="font-medium">backend</motion.span> <motion.span style={{ opacity: highlightOpacity }} className="font-medium">APIs</motion.span> using <motion.span style={{ opacity: highlightOpacity }} className="font-medium">Node.js</motion.span>.&quot;</p><div className="mt-8 space-y-2 opacity-20"><div className="h-1 w-4/5 bg-black" /><div className="h-1 w-3/5 bg-black" /><div className="h-1 w-2/3 bg-black" /></div></motion.div>
          <motion.div style={{ x: jdX, y: jdY }} className="document-card absolute bottom-[12%] right-[6%] z-10 w-[min(330px,44vw)] border border-black/10 bg-white p-5 shadow-[0_18px_50px_rgba(0,0,0,.07)] md:p-7"><p className="mb-5 text-right font-mono text-[9px] uppercase tracking-[.2em] text-gray-400">Job Description</p><div className="mb-5 ml-auto h-px w-12 bg-black/20" /><p className="font-serif text-lg leading-relaxed text-gray-800 md:text-2xl">&quot;Experience with <motion.span style={{ opacity: highlightOpacity }} className="font-medium">server-side</motion.span> <motion.span style={{ opacity: highlightOpacity }} className="font-medium">development</motion.span> using <motion.span style={{ opacity: highlightOpacity }} className="font-medium">Node.js</motion.span>.&quot;</p><div className="mt-8 space-y-2 opacity-20"><div className="ml-auto h-1 w-4/5 bg-black" /><div className="ml-auto h-1 w-3/5 bg-black" /><div className="ml-auto h-1 w-2/3 bg-black" /></div></motion.div>

          <motion.div style={{ opacity: extractOpacity, scale: clusterScale }} className="absolute inset-0 z-20 pointer-events-none"><Concept label="backend" x={useTransform(scrollYProgress, [.32, .62], [0, 70])} y={useTransform(scrollYProgress, [.32, .62], [0, 65])} opacity={extractOpacity} /><Concept label="APIs" x={useTransform(scrollYProgress, [.32, .62], [0, 42])} y={useTransform(scrollYProgress, [.32, .62], [0, 105])} opacity={extractOpacity} /><Concept label="Node.js" x={useTransform(scrollYProgress, [.32, .62], [0, -12])} y={useTransform(scrollYProgress, [.32, .62], [0, 145])} opacity={extractOpacity} /><Concept label="server-side" x={useTransform(scrollYProgress, [.32, .62], [0, -75])} y={useTransform(scrollYProgress, [.32, .62], [0, -78])} opacity={extractOpacity} /><Concept label="development" x={useTransform(scrollYProgress, [.32, .62], [0, -45])} y={useTransform(scrollYProgress, [.32, .62], [0, -32])} opacity={extractOpacity} /><Concept label="Node.js" x={useTransform(scrollYProgress, [.32, .62], [0, -105])} y={useTransform(scrollYProgress, [.32, .62], [0, -125])} opacity={extractOpacity} /></motion.div>
          <motion.svg style={{ opacity: lineOpacity }} className="pointer-events-none absolute inset-0 z-10 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="43" y1="42" x2="52" y2="52" stroke="#858585" strokeWidth=".12" /><line x1="58" y1="48" x2="52" y2="52" stroke="#858585" strokeWidth=".12" /><line x1="48" y1="60" x2="52" y2="52" stroke="#858585" strokeWidth=".12" /><circle cx="52" cy="52" r="1" fill="#111" /><circle cx="52" cy="52" r="5" fill="none" stroke="#aaa" strokeWidth=".12" strokeDasharray=".7 .7" /></motion.svg>
          <motion.div style={{ opacity: resolutionOpacity }} className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 border-l border-black/20 bg-[#fdfdfd]/90 py-2 pl-5 pr-4"><p className="mb-2 font-mono text-[9px] tracking-[.17em] text-gray-400">DIFFERENT WORDS.<br />SAME MEANING.</p><h3 className="font-serif text-2xl leading-none md:text-3xl">Semantic<br />Match</h3><p className="mt-2 font-mono text-xs text-gray-500">0.90</p></motion.div>
        </div>
      </div>
    </div>
  </section>;
}
