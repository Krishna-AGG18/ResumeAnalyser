"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  Lock, 
  Mail, 
  User, 
  ShieldCheck, 
  Sparkles, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Briefcase,
  AlertCircle,
  Loader2
} from "lucide-react";
import { useAuth } from "../../context/authContext";

export default function AuthModal() {
  const { 
    isAuthModalOpen, 
    authModalMode, 
    closeAuthModal, 
    login, 
    register, 
    loginAsDemoCandidate, 
    loginAsDemoRecruiter 
  } = useAuth();

  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"candidate" | "recruiter">("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync mode with context when modal opens
  useEffect(() => {
    setMode(authModalMode);
    setErrorMessage(null);
  }, [authModalMode, isAuthModalOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isAuthModalOpen) {
        closeAuthModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      if (mode === "signin") {
        await login(email, password);
      } else {
        if (!name.trim()) {
          throw new Error("Please enter your name.");
        }
        await register(name.trim(), email, password, role);
      }
      closeAuthModal();
    } catch (err: any) {
      setErrorMessage(err?.message || "Authentication failed. Please check credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoClick = async (demoFn: () => Promise<void>) => {
    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      await demoFn();
      closeAuthModal();
    } catch (err: any) {
      setErrorMessage(err?.message || "Failed to log in with demo account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div 
        className="w-full max-w-md bg-black border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden font-mono flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="px-6 py-4 border-b border-zinc-800/80 flex items-center justify-between bg-zinc-950">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span id="auth-modal-title" className="text-sm font-semibold text-white tracking-wide">
              {mode === "signin" ? "Account Sign In" : "Create Account"}
            </span>
            <span className="text-zinc-600">·</span>
            <span className="text-[11px] text-zinc-400">Neon Auth</span>
          </div>

          <button
            type="button"
            onClick={closeAuthModal}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tab Switcher */}
        <div className="grid grid-cols-2 p-1.5 bg-zinc-950 border-b border-zinc-900 text-xs font-mono">
          <button
            type="button"
            onClick={() => {
              setMode("signin");
              setErrorMessage(null);
            }}
            className={`py-2 rounded-lg font-medium transition-all cursor-pointer ${
              mode === "signin"
                ? "bg-zinc-800 text-white shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setErrorMessage(null);
            }}
            className={`py-2 rounded-lg font-medium transition-all cursor-pointer ${
              mode === "register"
                ? "bg-zinc-800 text-white shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          {/* Quick Demo Logins Strip */}
          <div className="p-3 bg-zinc-950 border border-zinc-800/80 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-[11px] text-zinc-400">
              <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-white" />
                1-Click Instant Demo Login
              </span>
              <span className="text-[10px] text-zinc-500">No typing needed</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleDemoClick(loginAsDemoCandidate)}
                className="px-3 py-2 rounded-lg border border-zinc-800 bg-black hover:border-zinc-500 text-zinc-200 hover:text-white transition-all text-left flex items-center justify-between cursor-pointer disabled:opacity-50"
              >
                <div>
                  <div className="font-semibold text-white">Alex Morgan</div>
                  <div className="text-[10px] text-zinc-500">Candidate Role</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleDemoClick(loginAsDemoRecruiter)}
                className="px-3 py-2 rounded-lg border border-zinc-800 bg-black hover:border-zinc-500 text-zinc-200 hover:text-white transition-all text-left flex items-center justify-between cursor-pointer disabled:opacity-50"
              >
                <div>
                  <div className="font-semibold text-white">Sarah Connor</div>
                  <div className="text-[10px] text-zinc-500">Recruiter Role</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
              </button>
            </div>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
              <div className="flex-1">{errorMessage}</div>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === "register" && (
              <div>
                <label className="block text-xs text-zinc-400 mb-1 font-medium">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-black border border-zinc-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs text-zinc-400 mb-1 font-medium">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-black border border-zinc-800 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-zinc-400 mb-1 font-medium">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === "register" ? "At least 6 characters" : "••••••••"}
                  className="w-full bg-black border border-zinc-800 rounded-xl pl-9 pr-10 py-2.5 text-xs text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <div>
                <label className="block text-xs text-zinc-400 mb-1 font-medium">Account Role</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setRole("candidate")}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      role === "candidate"
                        ? "bg-white text-black font-semibold border-white"
                        : "bg-black text-zinc-400 border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span>Candidate</span>
                    </div>
                    <div className={`text-[10px] mt-0.5 ${role === "candidate" ? "text-zinc-800" : "text-zinc-600"}`}>
                      Optimize resume & fit
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("recruiter")}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      role === "recruiter"
                        ? "bg-white text-black font-semibold border-white"
                        : "bg-black text-zinc-400 border-zinc-800 hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Recruiter</span>
                    </div>
                    <div className={`text-[10px] mt-0.5 ${role === "recruiter" ? "text-zinc-800" : "text-zinc-600"}`}>
                      Rank candidates & jobs
                    </div>
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-white text-black font-semibold text-xs hover:bg-zinc-200 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 mt-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-black" />
                  <span>Processing...</span>
                </>
              ) : (
                <span>{mode === "signin" ? "Sign In to Console" : "Create Account & Sign In"}</span>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-zinc-900 bg-zinc-950 text-center text-[11px] text-zinc-500 flex items-center justify-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
          <span>Sessions secured via JWT & Neon PostgreSQL Row-Level Isolation</span>
        </div>
      </div>
    </div>
  );
}

