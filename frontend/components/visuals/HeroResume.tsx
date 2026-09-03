"use client";

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HeroResume() {
  const resumeRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const sectionLabelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!resumeRef.current || !labelsRef.current) return;

    // Initial floating animation
    const floatAnimation = gsap.to(resumeRef.current, {
      y: 'random(-15, 15)',
      x: 'random(-10, 10)',
      rotation: 'random(-2, 2)',
      duration: 'random(4, 6)',
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Floating labels animation
    const labels = labelsRef.current.querySelectorAll('.resume-label');
    labels.forEach((label, i) => {
      gsap.to(label as HTMLElement, {
        y: 'random(-8, 8)',
        x: 'random(-5, 5)',
        duration: 'random(3, 5)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2
      });
    });

    // Scroll transformation stages
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: 1
        }
      });

      // Stage 1: Resume intact (0-25%)
      // Stage 2: Text becomes highlighted (25-40%)
      tl.to('.skill-tag', {
        backgroundColor: 'rgba(59, 130, 246, 0.3)',
        color: '#3B82F6',
        duration: 0.5
      }, 0.25);

      // Stage 3: Resume sections separate (40-55%)
      tl.to('.resume-document', {
        scale: 0.9,
        rotation: 2,
        duration: 0.5
      }, 0.4);

      // Stage 4: Skills and entities detach (55-70%)
      tl.to('.resume-label', {
        scale: 1.2,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        color: 'white',
        duration: 0.5
      }, 0.55);

      // Stage 5: Nodes converge into semantic representation (70-85%)
      tl.to('.resume-label', {
        x: (i) => (i % 2 === 0 ? 50 : -50),
        y: (i) => (i < 2 ? -30 : 30),
        duration: 0.5
      }, 0.7);

      // Stage 6: Compatibility result appears (85-100%)
      tl.to('.resume-document', {
        opacity: 0.3,
        scale: 0.8,
        duration: 0.3
      }, 0.85);

      // Add compatibility score
      const scoreElement = document.createElement('div');
      scoreElement.className = 'compatibility-score absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center opacity-0';
      scoreElement.innerHTML = `
        <div class="text-4xl font-medium text-white">82%</div>
        <div class="font-mono text-xs text-gray-400">COMPATIBILITY</div>
      `;
      if (resumeRef.current) {
        resumeRef.current.appendChild(scoreElement);
        
        tl.to(scoreElement, {
          opacity: 1,
          scale: 1,
          duration: 0.5
        }, 0.9);
      }
    }

    return () => {
      floatAnimation.kill();
      gsap.killTweensOf(labels);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      {/* Main Resume Document */}
      <div 
        ref={resumeRef}
        className="resume-document absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 lg:w-96 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 sm:p-6 shadow-2xl"
      >
        {/* Resume Header */}
        <div className="border-b border-white/10 pb-4 mb-4">
          <h3 className="text-white font-semibold text-lg">SOFTWARE ENGINEER</h3>
          <p className="text-gray-400 text-sm font-mono mt-1">NLP / BACKEND / FULL-STACK</p>
        </div>

        {/* Experience Section */}
        <div className="mb-4">
          <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">Experience</div>
          <div className="text-white text-sm mb-1">Senior Backend Developer</div>
          <div className="text-gray-400 text-xs leading-relaxed">
            Built backend APIs using Node.js, Express and MongoDB. Developed distributed systems and semantic search infrastructure.
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-4">
          <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">Skills</div>
          <div className="flex flex-wrap gap-2">
            <span className="skill-tag text-xs text-white bg-white/10 px-2 py-1 rounded transition-colors duration-300">Node.js</span>
            <span className="skill-tag text-xs text-white bg-white/10 px-2 py-1 rounded transition-colors duration-300">React</span>
            <span className="skill-tag text-xs text-white bg-white/10 px-2 py-1 rounded transition-colors duration-300">MongoDB</span>
            <span className="skill-tag text-xs text-white bg-white/10 px-2 py-1 rounded transition-colors duration-300">Python</span>
            <span className="skill-tag text-xs text-white bg-white/10 px-2 py-1 rounded transition-colors duration-300">FastAPI</span>
          </div>
        </div>

        {/* Projects Section */}
        <div>
          <div className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">Projects</div>
          <div className="text-white text-sm mb-1">Resume Intelligence Engine</div>
          <div className="text-gray-400 text-xs leading-relaxed">
            NLP-powered resume analysis system using Sentence-BERT and semantic matching.
          </div>
        </div>
      </div>

      {/* Floating Intelligence Labels */}
      <div ref={labelsRef} className="absolute inset-0 pointer-events-none">
        {/* SECTION Label */}
        <div className="resume-label absolute top-[20%] left-[10%] font-mono text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-white/10 transition-all duration-300">
          SECTION
        </div>

        {/* ENTITY Label */}
        <div className="resume-label absolute top-[35%] right-[5%] font-mono text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-white/10 transition-all duration-300">
          ENTITY
        </div>

        {/* SKILL Labels */}
        <div className="resume-label absolute top-[50%] left-[5%] font-mono text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-white/10 transition-all duration-300">
          SKILL
        </div>
        <div className="resume-label absolute top-[60%] right-[10%] font-mono text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-white/10 transition-all duration-300">
          SKILL
        </div>

        {/* EXPERIENCE Label */}
        <div className="resume-label absolute bottom-[25%] left-[15%] font-mono text-xs text-gray-500 bg-black/50 px-2 py-1 rounded border border-white/10 transition-all duration-300">
          EXPERIENCE
        </div>

        {/* Animated connecting lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <line x1="20%" y1="25%" x2="35%" y2="35%" stroke="white" strokeWidth="1" />
          <line x1="80%" y1="40%" x2="65%" y2="50%" stroke="white" strokeWidth="1" />
          <line x1="15%" y1="55%" x2="30%" y2="60%" stroke="white" strokeWidth="1" />
          <line x1="85%" y1="65%" x2="70%" y2="70%" stroke="white" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
