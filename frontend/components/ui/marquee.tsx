export default function Marquee() {
  const items = [
    "Document Parsing",
    "Text Extraction",
    "Text Preprocessing",
    "Section Detection",
    "Linguistic Processing",
    "Skill Extraction",
    "Information Extraction",
    "Keyword Extraction",
    "Sentence Embeddings",
    "Semantic Similarity",
    "Skill Matching",
    "Gap Detection",
    "Scoring Engine",
    "Explainable Recommendations"
  ];

  return (
    <div className="w-full overflow-hidden bg-transparent py-8 relative flex">
      {/* Gradient masks for smooth fading at the edges */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

      {/* Marquee Track */}
      <div className="flex w-max animate-marquee">
        <div className="flex shrink-0 items-center gap-16 px-8">
          {items.map((item, index) => (
            <div key={`set1-${index}`} className="flex items-center justify-center shrink-0">
              <span className="text-gray-500 font-mono uppercase tracking-widest text-sm whitespace-nowrap opacity-60 hover:opacity-100 hover:text-white transition-opacity duration-300 cursor-default">
                {item}
              </span>
            </div>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-16 px-8">
          {items.map((item, index) => (
            <div key={`set2-${index}`} className="flex items-center justify-center shrink-0">
              <span className="text-gray-500 font-mono uppercase tracking-widest text-sm whitespace-nowrap opacity-60 hover:opacity-100 hover:text-white transition-opacity duration-300 cursor-default">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
