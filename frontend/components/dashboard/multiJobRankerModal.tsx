"use client";

import React from "react";
import { 
  X, 
  Award, 
  ArrowRight, 
  Sliders, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles,
  Briefcase,
  Layers,
  Database
} from "lucide-react";
import { JobRankItem } from "@/services/api";

interface MultiJobRankerModalProps {
  isOpen: boolean;
  onClose: () => void;
  rankings: JobRankItem[];
  isLoading: boolean;
  onSelectJob: (job: JobRankItem) => void;
}

export default function MultiJobRankerModal({
  isOpen,
  onClose,
  rankings,
  isLoading,
  onSelectJob
}: MultiJobRankerModalProps) {
  if (!isOpen) return null;

  const topJob = rankings[0];

  const getRankBadge = (index: number) => {
    if (index === 0) return { label: "1ST MATCH", style: "bg-white text-black font-extrabold" };
    if (index === 1) return { label: "2ND MATCH", style: "bg-zinc-800 text-white font-bold" };
    if (index === 2) return { label: "3RD MATCH", style: "bg-zinc-900 border border-zinc-700 text-zinc-300" };
    return { label: `#${index + 1}`, style: "bg-black border border-zinc-800 text-zinc-500" };
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-4 sm:px-6 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-black border border-zinc-800 flex items-center justify-center">
              <Award className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                Multi-Job Fit Leaderboard & Alignment
              </h3>
              <p className="text-[11px] font-mono text-zinc-400">
                Candidate Resume Scanned Against All Saved & Benchmark Roles Simultaneously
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

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[82vh] dark-scrollbar">
          
          {isLoading ? (
            <div className="py-20 text-center space-y-4">
              <div className="w-10 h-10 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
              <div className="text-sm font-mono text-white">
                Computing 5-Signal vector alignment across all benchmark roles...
              </div>
              <div className="text-xs font-mono text-zinc-500">
                Matching embeddings against cloud database and benchmark catalog
              </div>
            </div>
          ) : rankings.length > 0 ? (
            <>
              {/* Top Ranked Role Hero Card */}
              {topJob && (
                <div className="p-5 sm:p-6 rounded-2xl border-2 border-zinc-700 bg-zinc-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white text-black font-extrabold flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-black" />
                        Highest Career Alignment
                      </span>
                      <span className="text-xs font-mono text-zinc-400">Top Match</span>
                    </div>

                    <h4 className="text-xl sm:text-2xl font-bold font-mono text-white">
                      {topJob.title}
                    </h4>
                    <p className="text-xs font-mono text-zinc-300">
                      {topJob.role}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl sm:text-5xl font-mono font-bold text-white">
                        {topJob.overall_score}%
                      </span>
                      <span className="text-xs font-mono text-zinc-400 uppercase">Match Score</span>
                    </div>

                    <button
                      onClick={() => {
                        onSelectJob(topJob);
                        onClose();
                      }}
                      className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md w-full sm:w-auto"
                    >
                      <span>Deep-Dive Analysis</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Complete Ranked Leaderboard List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1 border-b border-zinc-800">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold flex items-center gap-2">
                    <Sliders className="w-3.5 h-3.5 text-white" />
                    All Evaluated Roles ({rankings.length})
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    Ranked by Overall ATS Vector Compatibility
                  </span>
                </div>

                <div className="space-y-2.5">
                  {rankings.map((job, idx) => {
                    const badge = getRankBadge(idx);
                    return (
                      <div
                        key={job.jobId}
                        className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 hover:border-zinc-700 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm"
                      >
                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-2.5">
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${badge.style}`}>
                              {badge.label}
                            </span>
                            <span className="text-sm font-bold font-mono text-white truncate">
                              {job.title}
                            </span>
                          </div>

                          <div className="text-xs font-mono text-zinc-400 truncate">
                            {job.role}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-xs font-mono pt-1">
                            <span className="text-zinc-300 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                              {job.matched_skills_count} Matched
                            </span>
                            <span className="text-zinc-500">·</span>
                            <span className="text-zinc-400 flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 text-zinc-500" />
                              {job.missing_skills_count} Gaps ({job.missing_skills.slice(0, 2).join(", ")}{job.missing_skills.length > 2 ? "..." : ""})
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 shrink-0 w-full sm:w-auto justify-between sm:justify-end pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-900">
                          <div className="text-right">
                            <div className="text-2xl font-bold font-mono text-white">
                              {job.overall_score}%
                            </div>
                            <div className="w-24 h-1.5 bg-zinc-800 rounded-full mt-1 overflow-hidden">
                              <div 
                                className="h-full bg-white rounded-full transition-all" 
                                style={{ width: `${Math.min(100, job.overall_score)}%` }} 
                              />
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              onSelectJob(job);
                              onClose();
                            }}
                            className="px-3.5 py-2 rounded-lg border border-zinc-800 bg-black text-xs font-mono text-zinc-300 hover:text-white hover:border-white transition-colors flex items-center gap-1 cursor-pointer"
                            title="Set this role as target job in Tab 1"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : (
            <div className="py-16 text-center space-y-2 border border-zinc-800 rounded-2xl bg-zinc-950 font-mono text-xs text-zinc-400">
              <div>No benchmark roles found to evaluate.</div>
              <div className="text-zinc-500">Add or save custom roles in the Target Job panel first.</div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
