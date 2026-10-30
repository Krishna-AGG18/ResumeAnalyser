"use client";

import React from "react";
import { 
  X, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  Sliders, 
  Sparkles, 
  FileCode,
  ShieldCheck,
  AlertTriangle
} from "lucide-react";
import { AnalysisResponse } from "@/services/api";

interface AbComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  baseline: AnalysisResponse;
  optimized: AnalysisResponse;
  onApplyOptimizedToDraft?: () => void;
}

export default function AbComparisonModal({
  isOpen,
  onClose,
  baseline,
  optimized,
  onApplyOptimizedToDraft
}: AbComparisonModalProps) {
  if (!isOpen) return null;

  const scoreDelta = optimized.overall_score - baseline.overall_score;
  const isPositive = scoreDelta > 0;

  // Calculate resolved skill gaps (skills missing in baseline, but matched or resolved in optimized)
  const resolvedSkills = baseline.missing_skills.filter(
    (skill) => !optimized.missing_skills.includes(skill)
  );

  const signals = [
    {
      name: "Skill Match (35%)",
      before: Math.round(baseline.component_scores.skill_match * 100),
      after: Math.round(optimized.component_scores.skill_match * 100),
    },
    {
      name: "Semantic Vector (25%)",
      before: Math.round(baseline.component_scores.semantic_similarity * 100),
      after: Math.round(optimized.component_scores.semantic_similarity * 100),
    },
    {
      name: "Experience (15%)",
      before: Math.round(baseline.component_scores.experience_match * 100),
      after: Math.round(optimized.component_scores.experience_match * 100),
    },
    {
      name: "Keyword Overlap (15%)",
      before: Math.round(baseline.component_scores.keyword_coverage * 100),
      after: Math.round(optimized.component_scores.keyword_coverage * 100),
    },
    {
      name: "Education (10%)",
      before: Math.round(baseline.component_scores.education_match * 100),
      after: Math.round(optimized.component_scores.education_match * 100),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-4 sm:px-6 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-black border border-zinc-800 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                A/B Performance Benchmark
              </h3>
              <p className="text-[11px] font-mono text-zinc-400">
                Baseline Candidate vs Optimized Resume Draft Comparison
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[82vh] dark-scrollbar">
          
          {/* Top Comparison Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl border border-zinc-800 bg-black items-center text-center sm:text-left">
            {/* Baseline */}
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                Baseline Resume
              </div>
              <div className="text-4xl font-bold font-mono text-zinc-400">
                {baseline.overall_score}%
              </div>
              <div className="text-xs font-mono text-zinc-500">
                {baseline.missing_skills.length} Critical Gaps
              </div>
            </div>

            {/* Delta Indicator */}
            <div className="flex flex-col items-center justify-center py-2 sm:py-0 border-y sm:border-y-0 sm:border-x border-zinc-800">
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 mb-1">
                Net Delta
              </span>
              <div className="flex items-center gap-1.5">
                <span className={`text-2xl font-bold font-mono px-3 py-1 rounded-full ${
                  isPositive ? "bg-white text-black font-extrabold" : "bg-zinc-800 text-zinc-300"
                }`}>
                  {isPositive ? `+${scoreDelta}%` : `${scoreDelta}%`}
                </span>
              </div>
              <span className="text-[10px] font-mono text-zinc-400 mt-1">
                {isPositive ? "Substantial ATS Gain" : "No change detected"}
              </span>
            </div>

            {/* Optimized Draft */}
            <div className="space-y-1 sm:text-right">
              <div className="text-[10px] font-mono uppercase tracking-wider text-white font-semibold flex items-center justify-center sm:justify-end gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-white" />
                Optimized Draft
              </div>
              <div className="text-4xl font-bold font-mono text-white">
                {optimized.overall_score}%
              </div>
              <div className="text-xs font-mono text-zinc-300">
                {optimized.missing_skills.length} Remaining Gaps
              </div>
            </div>
          </div>

          {/* Resolved Skill Gaps Section */}
          <div className="p-4 sm:p-5 rounded-xl border border-zinc-800 bg-zinc-950 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-white" />
                Closed Skill Gaps ({resolvedSkills.length})
              </span>
              <span className="text-[10px] font-mono text-zinc-400">
                Eliminated via Google XYZ Optimization
              </span>
            </div>

            {resolvedSkills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {resolvedSkills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-mono text-white flex items-center gap-1.5 font-medium shadow-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    {skill} <span className="text-zinc-400 text-[10px]">Resolved</span>
                  </span>
                ))}
              </div>
            ) : (
              <div className="text-xs font-mono text-zinc-400 italic">
                No skill gaps resolved yet. Use Resume Optimizer to inject target skills like {baseline.missing_skills.slice(0, 3).join(", ")}.
              </div>
            )}
          </div>

          {/* 5-Signal Delta Breakdown Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-white" />
                Component Signal Deltas
              </span>
              <span className="text-[10px] font-mono text-zinc-500">
                Baseline → Optimized
              </span>
            </div>

            <div className="space-y-2">
              {signals.map((sig, i) => {
                const delta = sig.after - sig.before;
                return (
                  <div key={i} className="p-3 rounded-xl border border-zinc-800 bg-black flex items-center justify-between text-xs font-mono">
                    <span className="text-zinc-300 font-medium">{sig.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-zinc-500">{sig.before}%</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-600" />
                      <span className="text-white font-bold">{sig.after}%</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        delta > 0 
                          ? "bg-white text-black" 
                          : delta < 0 
                          ? "bg-zinc-800 text-zinc-400" 
                          : "bg-zinc-900 text-zinc-500"
                      }`}>
                        {delta > 0 ? `+${delta}%` : `${delta}%`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="text-[11px] font-mono text-zinc-400 text-center sm:text-left">
              Changes applied via Google XYZ formula in Tab 3 Resume Optimizer.
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-zinc-800 bg-black text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer"
              >
                Close
              </button>

              {onApplyOptimizedToDraft && (
                <button
                  onClick={() => {
                    onApplyOptimizedToDraft();
                    onClose();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <FileCode className="w-3.5 h-3.5" />
                  Keep as Active Resume
                </button>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
