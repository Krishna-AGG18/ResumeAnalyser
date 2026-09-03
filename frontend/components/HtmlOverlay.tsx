"use client";

import { Scroll } from "@react-three/drei";

export function HtmlOverlay() {
  return (
    <Scroll html style={{ width: '100%', height: '100%' }}>
      <div className="fixed inset-0 z-0 overlay-vignette" />

      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 w-full content-rail py-7 sm:py-8 flex justify-between z-50 pointer-events-none">
        <div className="nav-link font-bold tracking-widest text-[var(--brand)]">RESUME / INTELLIGENCE</div>
        <div className="nav-link tracking-widest text-[var(--brand)] hidden sm:block">EXPLORE</div>
      </nav>

      {/* Progress Indicator */}
      <div className="fixed right-[var(--content-gutter)] top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50 pointer-events-none text-[var(--text-muted)] font-mono text-xs opacity-50">
        <span>01</span>
        <span>02</span>
        <span>03</span>
        <span>04</span>
        <span>05</span>
        <span>06</span>
        <span>07</span>
        <span>08</span>
        <span>09</span>
        <span>10</span>
        <span>11</span>
        <span>12</span>
      </div>

      {/* The Scrollable Sections (Each section corresponds to a scroll 'page') */}
      
      {/* 1. Hero */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center">
        <div className="hero-copy">
        <h1 className="cinematic-text mb-4">
          UNDERSTAND<br />RESUMES.
        </h1>
        <h1 className="cinematic-text mb-12">
          MATCH<br />TALENT.
        </h1>
        <p className="font-mono text-[var(--text-muted)] max-w-lg text-xs sm:text-sm uppercase tracking-wider leading-relaxed">
          An NLP-powered system for semantic resume analysis and intelligent job matching.<br /><br />
          Initializing transformation matrix...<br />
          Scroll to extract features.
        </p>
        </div>
      </div>

      {/* 2. Parse */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center">
        <span className="font-mono text-[var(--brand)] mb-6 tracking-widest">01</span>
        <h2 className="cinematic-text mb-8">
          PARSE<br />THE<br />DOCUMENT.
        </h2>
        <div className="font-mono text-xs text-[var(--text-muted)] max-w-sm space-y-4">
          <p>{'>'} Extracting structural heuristics...</p>
          <p>{'>'} Identifying Named Entities (NER)...</p>
          <p>{'>'} Tokenizing raw text arrays...</p>
          <p>{'>'} Deconstructing PDF formatting into abstract syntax trees...</p>
        </div>
      </div>

      {/* 3. Extraction */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center items-end text-right">
        <span className="font-mono text-[var(--brand)] mb-6 tracking-widest">02</span>
        <h2 className="cinematic-text mb-8">
          EXTRACT<br />ENTITIES.
        </h2>
        <div className="font-mono text-xs text-[var(--text-muted)] max-w-sm space-y-4">
          <p>Text fragments map to structured data schemas.</p>
          <p>Model: Custom spaCy pipeline with RoBERTa fine-tuning.</p>
          <p>Labels: [SKILL], [ROLE], [ORG], [DEGREE]</p>
        </div>
      </div>

      {/* 4. Semantic Understanding */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center items-center text-center">
        <h2 className="cinematic-text mb-4">KEYWORDS<br />FIND WORDS.</h2>
        <h2 className="cinematic-text mb-12">SEMANTICS<br />FIND MEANING.</h2>
        <div className="font-mono text-xs text-[#5e667e] max-w-md space-y-2">
          <p>Mapping extracted entities into a 768-dimensional vector space.</p>
          <p>Applying Sentence-BERT embeddings for contextual similarity.</p>
          <p>Clusters forming based on latent semantic proximity.</p>
        </div>
      </div>

      <div style={{ height: '150vh' }}></div>

      {/* 6. Semantic Matching */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center items-center text-center">
        <h2 className="cinematic-text mb-8">MEANING<br />OVER<br />KEYWORDS.</h2>
        <p className="font-mono text-xs text-[var(--brand)] max-w-sm">
          Calculating cosine similarity between candidate vectors and job description requirements. Establishing bipartite graph connections.
        </p>
      </div>

      <div style={{ height: '150vh' }}></div>
      
      {/* 8. Compatible Score */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center items-center text-center pointer-events-none">
        <div className="mt-64">
           <h2 className="font-mono text-[var(--brand)] tracking-[0.2em] text-sm mt-48">COMPOSITE COMPATIBILITY INDEX</h2>
           <p className="font-mono text-xs text-[#5e667e] mt-4 max-w-md mx-auto">
             Aggregating weighted scores across 5 distinct analytical dimensions.
           </p>
        </div>
      </div>

      {/* 9. Explainability */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center items-center text-center">
        <h2 className="cinematic-text mb-8">ONE SCORE.</h2>
        <h2 className="cinematic-text text-[var(--brand)] mb-8">FIVE REASONS.</h2>
        <div className="font-mono text-xs text-[var(--text-muted)] max-w-md space-y-4">
          <p>[1] Canonical Skill Intersection</p>
          <p>[2] Contextual Semantic Proximity</p>
          <p>[3] Keyword Coverage Density</p>
          <p>[4] Experience Validation Signals</p>
          <p>[5] Educational Relevancy</p>
        </div>
      </div>

      <div style={{ height: '150vh' }}></div>
      
      {/* 12. Research */}
      <div style={{ height: '150vh' }} className="content-rail flex flex-col justify-center items-start">
        <h2 className="cinematic-text mb-8">BUILT<br />TO BE<br />MEASURED.</h2>
        <div className="font-mono text-xs text-[#5e667e] max-w-sm space-y-4">
          <p>Evaluating model performance against human baselines.</p>
          <p>Precision: 0.92 | Recall: 0.89 | F1-Score: 0.90</p>
          <p>A rigorous, academic approach to talent intelligence.</p>
        </div>
      </div>

      {/* Final & Footer */}
      <div style={{ minHeight: '100vh' }} className="content-rail flex flex-col justify-between items-center text-center pt-32 pb-8">
        <div className="flex flex-col items-center">
          <h2 className="cinematic-text mb-16 text-[var(--text-muted)]">FROM<br />RESUMES<br /><br /><span className="text-white">TO</span><br /><br />INTELLIGENCE.</h2>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-mono text-sm tracking-widest text-[var(--brand)] mb-12">
            <span>EXTRACT.</span>
            <span>UNDERSTAND.</span>
            <span>MATCH.</span>
            <span>EXPLAIN.</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 pointer-events-auto">
            <button className="px-6 py-3 border border-white font-mono text-xs tracking-widest hover:bg-white hover:text-black transition-colors cursor-pointer">
              EXPLORE THE PROJECT →
            </button>
            <button className="px-6 py-3 border border-[var(--text-muted)] text-[var(--text-muted)] font-mono text-xs tracking-widest hover:border-white hover:text-white transition-colors cursor-pointer">
              VIEW ON GITHUB →
            </button>
          </div>
        </div>

        <div className="w-full mt-32 border-t border-[#1a1f35] pt-8 flex flex-col pointer-events-none">
          <div className="flex flex-col md:flex-row justify-between gap-3 font-mono text-[10px] text-[#5e667e] tracking-widest mb-12 uppercase">
            <span>© 2026 RESUME ANALYSER - DESIGNED IN INDIA - ENGINEERED EVERYWHERE</span>
            <span>BUILD BEYOND SCREENS</span>
          </div>
          <div className="w-full overflow-hidden flex justify-center items-center">
            <h1 style={{ WebkitTextStroke: '1px #a8b2d1', color: 'transparent', fontSize: 'clamp(100px, 15vw, 300px)', lineHeight: 0.8, letterSpacing: '-0.02em', fontWeight: 900 }}>
              ANALYSER
            </h1>
            <span className="self-start font-mono text-[#a8b2d1] font-bold text-xl ml-2">TM</span>
          </div>
        </div>
      </div>
      
    </Scroll>
  );
}
