"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="flex items-center border mx-4 max-md:w-full max-md:justify-between border-slate-700 px-6 py-4 rounded-full text-white text-sm relative z-50">
      <Link href="#" className="font-bold text-lg tracking-tight">
        Resume Intelligence
      </Link>
      
      <div className="hidden md:flex items-center gap-6 ml-7">
        <Link href="#" className="relative overflow-hidden h-6 group">
          <span className="block group-hover:-translate-y-full transition-transform duration-300">Products</span>
          <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Products</span>
        </Link>
        <Link href="#" className="relative overflow-hidden h-6 group">
          <span className="block group-hover:-translate-y-full transition-transform duration-300">Stories</span>
          <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Stories</span>
        </Link>
        <Link href="#" className="relative overflow-hidden h-6 group">
          <span className="block group-hover:-translate-y-full transition-transform duration-300">Pricing</span>
          <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Pricing</span>
        </Link>
        <Link href="#" className="relative overflow-hidden h-6 group">
          <span className="block group-hover:-translate-y-full transition-transform duration-300">Docs</span>
          <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">Docs</span>
        </Link>
      </div>

      <div className="hidden ml-auto md:flex items-center gap-4">
        <button className="border border-slate-600 hover:bg-slate-800 px-4 py-2 rounded-full text-sm font-medium transition">
          Contact
        </button>
        <button className="bg-white hover:shadow-[0px_0px_30px_14px] shadow-[0px_0px_30px_7px] hover:shadow-white/50 shadow-white/50 text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-100 transition duration-300">
          Get Started
        </button>
      </div>

      <button 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
        className="md:hidden text-gray-300 hover:text-white transition ml-auto"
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
        <Link className="hover:text-indigo-400 transition" href="#">
          Products
        </Link>
        <Link className="hover:text-indigo-400 transition" href="#">
          Customer Stories
        </Link>
        <Link className="hover:text-indigo-400 transition" href="#">
          Pricing
        </Link>
        <Link className="hover:text-indigo-400 transition" href="#">
          Docs
        </Link>
        <button className="border border-slate-600 hover:bg-slate-800 px-6 py-2 rounded-full text-sm font-medium transition w-4/5 mt-2">
          Contact
        </button>
        <button className="bg-white hover:shadow-[0px_0px_30px_14px] shadow-[0px_0px_30px_7px] hover:shadow-white/50 shadow-white/50 text-black px-6 py-2 rounded-full text-sm font-medium hover:bg-slate-100 transition duration-300 w-4/5">
          Get Started
        </button>
      </div>
    </nav>
  );
}
