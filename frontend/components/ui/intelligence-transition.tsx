"use client";

import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Silk from "./Silk";

export default function IntelligenceTransition() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    // Viewport-aware playback: only decode & stream video when intersecting
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen bg-black text-white w-full py-32 flex flex-col items-center justify-center overflow-hidden">
      {/* Silk WebGL Background */}
      <div className="absolute inset-0 z-0">
        <Silk speed={4} scale={0.95} color="#171520ff" noiseIntensity={1.8} rotation={0} />
      </div>
      
      {/* Radial Gradient Overlay to blend edges */}
      <div className="absolute inset-0 z-[1] bg-radial-gradient from-transparent via-black/40 to-black pointer-events-none"></div>

      <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center px-6 relative z-10">
        
        {/* Centered Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-center mb-20 flex flex-col items-center"
        >
          <p className="text-xs md:text-sm font-mono tracking-[0.3em] uppercase text-gray-400 mb-6 flex items-center gap-4">
            <span className="w-8 h-px bg-gray-500"></span>
            From Document to Intelligence
            <span className="w-8 h-px bg-gray-500"></span>
          </p>
          
          <h2 className="text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
              A resume is more than a document.
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-10 max-w-2xl">
            It&apos;s a collection of skills, experience, education and context. We turn that unstructured information into something a machine can understand.
          </p>
          
          <div className="flex gap-8 font-mono text-sm tracking-widest font-bold text-gray-200 justify-center">
            <span className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-gray-600"></div> READ.</span>
            <span className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div> UNDERSTAND.</span>
            <span className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-white"></div> CONNECT.</span>
          </div>
        </motion.div>

        {/* Premium Video Container */}
        <motion.div 
          ref={containerRef}
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full relative flex justify-center group perspective-1000"
        >
          {/* Outer Animated Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-gray-500 via-gray-300 to-gray-500 rounded-[2rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          
          <div className="relative w-full max-w-5xl rounded-[2rem] overflow-hidden bg-black/60 p-2 backdrop-blur-md border border-white/10 shadow-2xl transform transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            
            <div className="w-full rounded-2xl overflow-hidden relative bg-[#0a0a0a]">
              {/* Top Glass Reflection */}
              <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent z-10 pointer-events-none"></div>
              
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="w-full h-full object-cover opacity-90 scale-[1.01]"
              >
                <source src="https://res.cloudinary.com/whupilj3/video/upload/v1788544983/reusme-intelligence.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
