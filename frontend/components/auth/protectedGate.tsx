"use client";

import React from "react";
import { 
  Lock, 
  LogIn, 
  UserPlus, 
  Sparkles, 
  ArrowRight, 
  Home, 
  Database, 
  ShieldCheck, 
  Sliders, 
  Cpu, 
  Award 
} from "lucide-react";
import { useAuth } from "../../context/authContext";

interface ProtectedGateProps {
  onBackToLanding: () => void;
}

export default function ProtectedGate({ onBackToLanding }: ProtectedGateProps) {
  const { 
    openSignInModal, 
    openRegisterModal, 
    loginAsDemoCandidate, 
    loginAsDemoRecruiter,
    isLoading 
  } = useAuth();

  return (
    <div className="w-full min-h-screen bg-black text-white flex flex-col font-mono selection:bg-zinc-800 selection:text-white">
      {/* Top Header Bar */}
      <header className="h-16 border-b border-zinc-800/80 px-4 sm:px-8 flex items-center justify-between bg-zinc-950 shrink-0">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-50"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-bold tracking-tight text-white font-sans">
              Resume Intelligence
            </span>
            <span className="text-[10px] tracking-wider px-2 py-0.5 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 font-semibold uppercase">
              Console
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 text-zinc-200 flex items-center gap-2 shadow-inner">
              <Database className="w-3.5 h-3.5 text-white" />
              <span className="hidden sm:inline">Neon DB:</span>
              <span className="font-semibold text-white">Online</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onBackToLanding}
            className="px-3.5 py-1.5 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-white hover:text-black hover:border-white transition-all text-xs font-medium flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Landing Page</span>
            <span className="sm:hidden">Exit</span>
          </button>
        </div>
      </header>

      {/* Main Lock / Gate Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-lg bg-zinc-950 border border-zinc-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          {/* Subtle Top Accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

          {/* Gate Header Badge */}
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-inner">
              <Lock className="w-6 h-6 text-white stroke-[2]" />
            </div>
            <span className="px-2.5 py-1 rounded-full border border-zinc-800 bg-black text-[11px] text-zinc-400 font-medium">
              Access Restricted
            </span>
          </div>

          {/* Heading & Copy */}
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
              Authentication Required
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-sans">
              The Resume Intelligence Console is restricted to authenticated users. Sign in with your candidate or recruiter account to access neural vector scoring, multi-job ranking, and AI optimization.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={openSignInModal}
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
            >
              <LogIn className="w-4 h-4 text-black" />
              <span>Sign In</span>
            </button>

            <button
              type="button"
              onClick={openRegisterModal}
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-zinc-400 hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
            >
              <UserPlus className="w-4 h-4 text-zinc-300" />
              <span>Create Account</span>
            </button>
          </div>

          {/* 1-Click Instant Demo Credentials Strip */}
          <div className="p-4 bg-black border border-zinc-800/80 rounded-2xl space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 text-zinc-300 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-white" />
                1-Click Instant Demo Access
              </span>
              <span className="text-[10px] text-zinc-500">No typing needed</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                disabled={isLoading}
                onClick={loginAsDemoCandidate}
                className="px-3.5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-zinc-500 text-zinc-200 hover:text-white transition-all text-left flex items-center justify-between cursor-pointer disabled:opacity-50 group"
              >
                <div>
                  <div className="font-semibold text-white">Alex Morgan</div>
                  <div className="text-[10px] text-zinc-500">Candidate Role</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={loginAsDemoRecruiter}
                className="px-3.5 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-zinc-500 text-zinc-200 hover:text-white transition-all text-left flex items-center justify-between cursor-pointer disabled:opacity-50 group"
              >
                <div>
                  <div className="font-semibold text-white">Sarah Connor</div>
                  <div className="text-[10px] text-zinc-500">Recruiter Role</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Feature Highlights Strip */}
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-900 text-center">
            <div className="p-2">
              <Sliders className="w-3.5 h-3.5 text-zinc-400 mx-auto mb-1" />
              <div className="text-[10px] text-zinc-400">5-Signal Pipeline</div>
            </div>
            <div className="p-2">
              <Cpu className="w-3.5 h-3.5 text-zinc-400 mx-auto mb-1" />
              <div className="text-[10px] text-zinc-400">NVIDIA Nemotron</div>
            </div>
            <div className="p-2">
              <Award className="w-3.5 h-3.5 text-zinc-400 mx-auto mb-1" />
              <div className="text-[10px] text-zinc-400">Multi-Job Ranker</div>
            </div>
          </div>

          {/* Security Footer */}
          <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
            <span>Secured via Neon Auth & JWT Row-Level Isolation</span>
          </div>
        </div>
      </main>
    </div>
  );
}

