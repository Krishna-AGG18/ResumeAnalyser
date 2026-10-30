"use client";

import React, { useRef } from "react";
import { 
  X, 
  Printer, 
  Download, 
  FileText, 
  Check, 
  ShieldCheck, 
  Sparkles,
  ExternalLink
} from "lucide-react";

interface ResumeExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeText: string;
  candidateName?: string;
  targetRole?: string;
}

export default function ResumeExportModal({
  isOpen,
  onClose,
  resumeText,
  candidateName = "Candidate Profile",
  targetRole = "Target Role"
}: ResumeExportModalProps) {
  const printDocRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "optimized_ats_resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadMd = () => {
    const blob = new Blob([resumeText], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "optimized_ats_resume.md";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto">
      {/* Print-specific style isolation for clean standard ATS resume printing */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #ats-printable-resume, #ats-printable-resume * {
            visibility: visible !important;
          }
          #ats-printable-resume {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 15mm !important;
            background: white !important;
            color: #111827 !important;
            box-shadow: none !important;
            border: none !important;
            font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
            line-height: 1.4 !important;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Top Control Bar (Hidden in Print) */}
        <div className="no-print p-4 sm:px-6 bg-zinc-900 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-black border border-zinc-800 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                ATS Resume Document Preview
              </h3>
              <p className="text-[11px] font-mono text-zinc-400">
                Single-Column Standard ATS Format · 100% Machine Parsable
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadTxt}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Download plain text .txt version"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.TXT</span>
            </button>

            <button
              onClick={handleDownloadMd}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Download Markdown .md version"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.MD</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-4 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
              title="Print or Save as ATS PDF via Browser Print"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Document Canvas (Clean Single Column ATS Sheet) */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 dark-scrollbar bg-zinc-900/50 flex justify-center">
          <div 
            id="ats-printable-resume" 
            ref={printDocRef}
            className="w-full max-w-2xl bg-white text-zinc-900 p-8 sm:p-12 rounded-xl shadow-lg font-sans text-xs sm:text-sm leading-relaxed border border-zinc-300"
          >
            {/* Standard Single-Column Resume Layout */}
            <div className="whitespace-pre-wrap font-sans text-zinc-900 selection:bg-zinc-200">
              {resumeText.trim() ? (
                resumeText
              ) : (
                <div className="text-zinc-400 font-mono italic text-center py-12">
                  No working draft content found. Please load or edit resume content in Tab 3.
                </div>
              )}
            </div>

            {/* ATS Verification Stamp */}
            <div className="mt-12 pt-4 border-t border-zinc-200 flex justify-between items-center text-[10px] font-mono text-zinc-500">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-zinc-700" />
                ATS-Compliant Structure · Optimized with Google XYZ Principles
              </span>
              <span>Resume Analyser Engine</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
