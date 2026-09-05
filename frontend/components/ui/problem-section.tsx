"use client";

import { motion } from "framer-motion";
import { FileText, Layers, GitMerge, ShieldAlert } from "lucide-react"; // Using lucide-react for icons
import Silk from "./Silk";

export default function ProblemSection() {
  const cards = [
    {
      num: "01",
      title: "Different wording, same meaning.",
      desc: "The same skills and experiences can be expressed in many ways, making keyword matching unreliable.",
      icon: <FileText className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
    },
    {
      num: "02",
      title: "Context gets lost.",
      desc: "Keywords don't capture the context, intent or depth of an experience. A single word can't tell the full story.",
      icon: <Layers className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
    },
    {
      num: "03",
      title: "Related skills are missed.",
      desc: "Similar skills and tools are often referred to with different terms, causing relevant candidates to be overlooked.",
      icon: <GitMerge className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
    },
    {
      num: "04",
      title: "Good candidates get filtered out.",
      desc: "Relying on exact keywords leads to false negatives, missing potentially great talent.",
      icon: <ShieldAlert className="w-8 h-8 text-gray-400" strokeWidth={1.5} />
    }
  ];

  return (
    <section id="research" className="relative w-full min-h-screen bg-black text-white py-24 md:py-32 flex items-center overflow-hidden">
      
      {/* Silk WebGL Background to match the section above */}
      <div className="absolute inset-0 z-0">
        <Silk speed={4} scale={0.95} color="#1a1729ff" noiseIntensity={1.8} rotation={0} />
      </div>
      
      {/* Gradient overlays to blend it smoothly with the sections above and below */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black via-transparent to-black pointer-events-none"></div>
      <div className="absolute inset-0 z-[1] bg-radial-gradient from-transparent via-black/40 to-black pointer-events-none"></div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-16 lg:gap-24 relative z-10">
        
        {/* Left Side: Typography */}
        <div className="w-full lg:w-[40%] flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-gray-500 mb-8 border-l border-white/20 pl-4">
              The Problem
            </p>
            
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-medium leading-[1.05] tracking-tight mb-8">
              Keywords don&apos;t<br/>tell the whole<br/>story.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="space-y-4 text-lg text-gray-400 font-light mb-12 leading-relaxed">
              <p>Two resumes can describe the same experience differently.</p>
              <p>Two job descriptions can ask for the same capability using different words.</p>
              <p className="text-white font-medium">Finding a match shouldn&apos;t depend on whether the words are identical.</p>
            </div>
            
            <div className="w-12 h-px bg-white/20 mb-8"></div>

            <div className="font-mono text-sm tracking-[0.1em] font-medium flex flex-col gap-2">
              <span className="text-gray-400">WORDS ARE THE INPUT.</span>
              <span className="text-white">MEANING IS THE MATCH.</span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Cards Grid */}
        <div className="w-full lg:w-[60%] grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-white/[0.02] border border-white/[0.05] p-8 rounded-2xl transition-all duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:bg-white/[0.08] hover:border-white/[0.15] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex flex-col group cursor-default"
            >
              <div className="flex justify-between items-start mb-12">
                <span className="text-xs font-mono text-gray-500 transition-colors duration-500 group-hover:text-gray-300">{card.num}</span>
                <span className="text-gray-600 rotate-45 transform text-sm transition-colors duration-500 group-hover:text-white group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↑</span>
              </div>
              
              <div className="mb-8 transition-transform duration-500 group-hover:scale-110 origin-left">
                {card.icon}
              </div>

              <h3 className="text-xl font-medium text-white mb-4 pr-4">
                {card.title}
              </h3>
              
              <p className="text-sm text-gray-400 leading-relaxed font-light mt-auto">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
