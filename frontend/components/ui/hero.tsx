import React, { useRef, useEffect } from "react";

interface HeroProps {
  onOpenDashboard?: () => void;
}

export default function Hero({ onOpenDashboard }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    // Viewport-aware playback control: pause when off-screen to free CPU/GPU resources
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleScrollToPipeline = () => {
    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} id="product" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden -mt-24 pt-24">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{ transform: "translate3d(0, 0, 0)", willChange: "transform" }}
          className="w-full h-full object-cover opacity-70 blur-[4px] scale-[1.03]"
        >
          <source src="https://res.cloudinary.com/whupilj3/video/upload/v1788457569/hero-video.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
        {/* Dark Overlay for readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        {/* Gradient overlays for smooth blending */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto space-y-8 mt-12">
        
        {/* Pre-headline */}
        <div className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm text-gray-300 font-mono tracking-widest uppercase mb-4 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
          NLP-Powered Resume Intelligence
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
          Stop matching keywords.<br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400"> Start understanding careers.</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
          Your resume is more than a list of words. Analyze your experience, understand job requirements, discover skill gaps, and see how well your profile actually aligns with a role.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <button 
            onClick={onOpenDashboard}
            className="px-8 py-4 bg-white text-black rounded-full font-medium text-lg hover:scale-105 hover:shadow-[0_0_30px_10px_rgba(255,255,255,0.3)] transition-all duration-300 cursor-pointer"
          >
            Open Dashboard &rarr;
          </button>
          <button 
            onClick={handleScrollToPipeline}
            className="px-8 py-4 bg-white/10 text-white rounded-full font-medium text-lg border border-white/20 hover:bg-white/20 backdrop-blur-md transition-all duration-300 cursor-pointer"
          >
            See How It Works &darr;
          </button>
        </div>

        {/* Trust Line / Micro Text */}
        <div className="pt-12 text-sm text-gray-400 font-mono tracking-widest uppercase flex items-center justify-center gap-3 opacity-80">
          <span>Resume Analysis</span>
          <span className="w-1 h-1 rounded-full bg-gray-500"></span>
          <span>Semantic Matching</span>
          <span className="w-1 h-1 rounded-full bg-gray-500"></span>
          <span>Skill Gap Detection</span>
        </div>
        
      </div>
    </section>
  );
}
