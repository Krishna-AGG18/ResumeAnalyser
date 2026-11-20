"use client";

import React, { useRef } from "react";
import { 
  X, 
  Printer, 
  Download, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Database, 
  Sliders, 
  Zap,
  ShieldCheck,
  FileText
} from "lucide-react";
import { AnalysisResponse, ExecutiveCritiqueResponse } from "@/services/api";

interface AuditReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: AnalysisResponse;
  critique: ExecutiveCritiqueResponse | null;
  targetRole?: string;
  candidateName?: string;
}

export default function AuditReportModal({
  isOpen,
  onClose,
  analysis,
  critique,
  targetRole = "Target Role Benchmark",
  candidateName = "Candidate Profile"
}: AuditReportModalProps) {
  const printContainerRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const getTier = (score: number) => {
    if (score >= 80) return { label: "Exceptional Match", color: "bg-black text-white" };
    if (score >= 65) return { label: "Competitive Fit", color: "bg-zinc-800 text-white" };
    if (score >= 50) return { label: "Moderate Alignment", color: "bg-zinc-600 text-white" };
    return { label: "Substantial Gap", color: "bg-zinc-500 text-white" };
  };

  const tier = getTier(analysis.overall_score);
  const reportDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
      {/* Print-specific style injection to isolate modal content during browser print / Save as PDF */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #ats-printable-report, #ats-printable-report * {
            visibility: visible !important;
          }
          #ats-printable-report {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 20mm !important;
            background: white !important;
            color: black !important;
            box-shadow: none !important;
            border: none !important;
          }
          .no-print {
            display: none !important;
          }
          .print-border-black {
            border-color: #000000 !important;
          }
          .print-bg-white {
            background-color: #ffffff !important;
            color: #000000 !important;
          }
        }
      `}</style>

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Action Header (Hidden in Print) */}
        <div className="no-print p-4 sm:px-6 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-black border border-zinc-800 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
                ATS Audit Report — Print & PDF Export
              </h3>
              <p className="text-[11px] font-mono text-zinc-400">
                Vector 5-Signal Scorecard · Ready for PDF Export via Browser Print
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 cursor-pointer shadow-md"
              title="Open print dialog to save as vector PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              title="Close Report Modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document Canvas */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 dark-scrollbar bg-black text-white">
          <div 
            id="ats-printable-report" 
            ref={printContainerRef}
            className="w-full max-w-3xl mx-auto space-y-8 print-bg-white"
          >
            {/* Document Letterhead */}
            <div className="border-b-2 border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 print:border-black">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-semibold mb-1 print:text-zinc-600">
                  Official ATS Evaluation Document
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-mono uppercase print:text-black">
                  Resume Analyser
                </h1>
                <p className="text-xs font-mono text-zinc-400 print:text-zinc-600 mt-1">
                  5-Signal Neural Alignment & Qualitative Recruiter Critique
                </p>
              </div>

              <div className="text-right font-mono text-xs text-zinc-400 print:text-zinc-700 space-y-0.5">
                <div><span className="font-semibold text-zinc-300 print:text-black">Audit ID:</span> {analysis.analysisId}</div>
                <div><span className="font-semibold text-zinc-300 print:text-black">Date:</span> {reportDate}</div>
                <div><span className="font-semibold text-zinc-300 print:text-black">Model:</span> Semantic Vector Engine + Executive AI</div>
              </div>
            </div>

            {/* Target Role & Candidate Info */}
            <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 print:bg-white print:border-zinc-300">
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 print:text-zinc-600">Target Role</div>
                <div className="text-base font-bold font-mono text-white print:text-black">{targetRole}</div>
              </div>
              <div className="sm:text-right">
                <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 print:text-zinc-600">Candidate Document</div>
                <div className="text-sm font-mono text-zinc-200 print:text-black">{candidateName}</div>
              </div>
            </div>

            {/* Overall Score Banner */}
            <div className="p-6 rounded-2xl border-2 border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-6 print:bg-white print:border-black">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 print:text-zinc-600 mb-1">
                  ATS Overall Compatibility Score
                </div>
                <div className="flex items-baseline gap-4">
                  <span className="text-5xl sm:text-6xl font-bold font-mono text-white print:text-black">
                    {analysis.overall_score}%
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-mono uppercase font-bold ${tier.color} print:border print:border-black print:text-black print:bg-zinc-100`}>
                    {tier.label}
                  </span>
                </div>
              </div>

              <div className="text-xs font-mono text-zinc-300 print:text-zinc-800 max-w-xs leading-relaxed">
                Calculated across 5 deterministic weights: Skill Density (35%), Semantic Embedding (25%), Experience (15%), Keyword Overlap (15%), and Education (10%).
              </div>
            </div>

            {/* 5-Signal Breakdown Grid */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 print:text-black font-semibold flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5" />
                5-Signal Component Breakdown
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300">
                  <div className="text-[10px] font-mono text-zinc-400 print:text-zinc-600">Skills (35%)</div>
                  <div className="text-xl font-bold font-mono text-white print:text-black mt-1">
                    {Math.round(analysis.component_scores.skill_match * 100)}%
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300">
                  <div className="text-[10px] font-mono text-zinc-400 print:text-zinc-600">Vector (25%)</div>
                  <div className="text-xl font-bold font-mono text-white print:text-black mt-1">
                    {Math.round(analysis.component_scores.semantic_similarity * 100)}%
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300">
                  <div className="text-[10px] font-mono text-zinc-400 print:text-zinc-600">Experience (15%)</div>
                  <div className="text-xl font-bold font-mono text-white print:text-black mt-1">
                    {Math.round(analysis.component_scores.experience_match * 100)}%
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300">
                  <div className="text-[10px] font-mono text-zinc-400 print:text-zinc-600">Keywords (15%)</div>
                  <div className="text-xl font-bold font-mono text-white print:text-black mt-1">
                    {Math.round(analysis.component_scores.keyword_coverage * 100)}%
                  </div>
                </div>

                <div className="p-3 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300 col-span-2 sm:col-span-1">
                  <div className="text-[10px] font-mono text-zinc-400 print:text-zinc-600">Education (10%)</div>
                  <div className="text-xl font-bold font-mono text-white print:text-black mt-1">
                    {Math.round(analysis.component_scores.education_match * 100)}%
                  </div>
                </div>
              </div>
            </div>

            {/* Skill Matrix: Matched vs Gaps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Matched Skills */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300 space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-white print:text-black font-semibold flex items-center gap-1.5 pb-2 border-b border-zinc-800 print:border-zinc-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-white print:text-black" />
                  Verified Matched Skills ({analysis.matched_skills.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.matched_skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-900 border border-zinc-700 text-zinc-200 print:bg-zinc-100 print:border-zinc-300 print:text-black"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300 space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-300 print:text-black font-semibold flex items-center gap-1.5 pb-2 border-b border-zinc-800 print:border-zinc-200">
                  <AlertTriangle className="w-3.5 h-3.5 text-zinc-400 print:text-black" />
                  Critical Skill Gaps ({analysis.missing_skills.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysis.missing_skills.length > 0 ? (
                    analysis.missing_skills.map((skill) => (
                      <span 
                        key={skill} 
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-black border border-zinc-800 text-zinc-400 print:bg-zinc-100 print:border-zinc-400 print:text-black font-medium"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs font-mono text-white print:text-black">No missing skills detected.</span>
                  )}
                </div>
              </div>
            </div>

            {/* Actionable Recommendations */}
            <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-white print:text-black font-semibold flex items-center gap-2 pb-2 border-b border-zinc-800 print:border-zinc-200">
                <ShieldCheck className="w-4 h-4 text-white print:text-black" />
                Prioritized Actionable Improvements
              </div>
              <div className="space-y-2">
                {analysis.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs font-mono text-zinc-300 print:text-zinc-800 leading-relaxed">
                    <span className="px-1.5 py-0.2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 print:bg-zinc-200 print:text-black shrink-0 font-bold">
                      0{i + 1}
                    </span>
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Autonomous Recruiter Critique (if generated) */}
            {critique && (
              <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950 print:bg-white print:border-zinc-300 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800 print:border-zinc-200">
                  <div className="text-xs font-mono uppercase tracking-wider text-white print:text-black font-semibold flex items-center gap-2">
                    <Zap className="w-4 h-4 fill-white text-white print:fill-black print:text-black" />
                    Executive AI Recruiter Verdict
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-white text-black print:border print:border-black">
                    {critique.verdict}
                  </span>
                </div>

                <p className="text-xs font-mono text-zinc-200 print:text-zinc-800 leading-relaxed italic">
                  "{critique.verdict_summary}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-white print:text-black font-semibold">
                      Key Strengths
                    </div>
                    {critique.top_strengths.map((s, idx) => (
                      <div key={idx} className="text-xs font-mono text-zinc-300 print:text-zinc-800 flex items-start gap-1.5">
                        <span className="mt-1 w-1 h-1 rounded-full bg-white print:bg-black shrink-0" />
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 print:text-black font-semibold">
                      Critical Vulnerabilities
                    </div>
                    {critique.critical_vulnerabilities.map((v, idx) => (
                      <div key={idx} className="text-xs font-mono text-zinc-400 print:text-zinc-800 flex items-start gap-1.5">
                        <span className="mt-1 w-1 h-1 rounded-full bg-zinc-500 print:bg-black shrink-0" />
                        <span>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {critique.interview_questions.length > 0 && (
                  <div className="pt-3 border-t border-zinc-800 print:border-zinc-200 space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-white print:text-black font-semibold">
                      Targeted Technical Interview Questions
                    </div>
                    {critique.interview_questions.slice(0, 3).map((q, idx) => (
                      <div key={idx} className="text-xs font-mono text-zinc-300 print:text-zinc-800 bg-black p-2.5 rounded-lg border border-zinc-800 print:bg-zinc-50 print:border-zinc-300">
                        <div className="font-semibold text-white print:text-black">Q{idx + 1}: {q.question}</div>
                        <div className="text-[11px] text-zinc-400 print:text-zinc-600 mt-1">Rationale: {q.rationale}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Document Footer */}
            <div className="pt-6 border-t border-zinc-800 print:border-black flex justify-between items-center text-[10px] font-mono text-zinc-500 print:text-zinc-600">
              <div>Generated by Resume Analyser · 5-Signal Neural Engine</div>
              <div>Confidential Candidate Audit Report</div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
