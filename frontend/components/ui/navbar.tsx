import { useState } from "react";
import ScrambledText from "@/components/ui/ScrambledText";

interface NavbarProps {
  onOpenDashboard?: () => void;
}

export default function Navbar({ onOpenDashboard }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDashboardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onOpenDashboard) {
      onOpenDashboard();
    } else {
      window.location.href = "/dashboard";
    }
  };

  return (
    <nav className="flex items-center border mx-4 max-md:w-full max-md:justify-between border-slate-700 px-6 py-4 rounded-full text-white text-sm relative z-50">
      <a href="#" className="font-bold text-lg tracking-tight">
        Resume Intelligence
      </a>
      
      <div className="hidden md:flex items-center gap-6 ml-7">
        <a href="#product" onClick={(e) => handleScroll(e, "product")} className="hover:text-indigo-400 transition-colors">
          <ScrambledText duration={0.5} speed={0.8} scrambleChars=".:">
            Product
          </ScrambledText>
        </a>
        <a href="#how-it-works" onClick={(e) => handleScroll(e, "how-it-works")} className="hover:text-indigo-400 transition-colors">
          <ScrambledText duration={0.5} speed={0.8} scrambleChars=".:">
            How It Works
          </ScrambledText>
        </a>
        <a href="#features" onClick={(e) => handleScroll(e, "features")} className="hover:text-indigo-400 transition-colors">
          <ScrambledText duration={0.5} speed={0.8} scrambleChars=".:">
            Features
          </ScrambledText>
        </a>
        <a href="#research" onClick={(e) => handleScroll(e, "research")} className="hover:text-indigo-400 transition-colors">
          <ScrambledText duration={0.5} speed={0.8} scrambleChars=".:">
            Research
          </ScrambledText>
        </a>
      </div>

      <div className="hidden ml-auto md:flex items-center gap-4">
        <button 
          onClick={handleDashboardClick} 
          className="bg-white hover:shadow-[0px_0px_30px_14px] shadow-[0px_0px_30px_7px] hover:shadow-white/50 shadow-white/50 text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-100 transition duration-300 flex items-center gap-1 cursor-pointer"
        >
          Open Dashboard <span className="font-sans">→</span>
        </button>
      </div>

      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
        className="md:hidden text-gray-300 hover:text-white transition ml-auto"
        aria-label="Toggle Menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Mobile Menu */}
      <div 
        className={`absolute top-full mt-4 left-0 bg-black/95 backdrop-blur-md w-full border border-slate-800 rounded-2xl flex-col items-center gap-4 py-6 text-base shadow-xl ${
          isMobileMenuOpen ? "flex" : "hidden"
        }`}
      >
        <a className="hover:text-indigo-400 transition" href="#product" onClick={(e) => handleScroll(e, "product")}>
          Product
        </a>
        <a className="hover:text-indigo-400 transition" href="#how-it-works" onClick={(e) => handleScroll(e, "how-it-works")}>
          How It Works
        </a>
        <a className="hover:text-indigo-400 transition" href="#features" onClick={(e) => handleScroll(e, "features")}>
          Features
        </a>
        <a className="hover:text-indigo-400 transition" href="#research" onClick={(e) => handleScroll(e, "research")}>
          Research
        </a>
        <button 
          onClick={handleDashboardClick} 
          className="bg-white text-black px-6 py-2 rounded-full text-sm font-medium hover:bg-slate-100 transition duration-300 w-4/5 text-center mt-2 flex items-center justify-center gap-1 cursor-pointer"
        >
          Open Dashboard <span className="font-sans">→</span>
        </button>
      </div>
    </nav>
  );
}
