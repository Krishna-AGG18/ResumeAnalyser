"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { 
  X, 
  Printer, 
  Download, 
  FileText, 
  Check, 
  Code,
  Sparkles,
  Copy,
  BookOpen,
  LayoutTemplate
} from "lucide-react";
import { 
  parseResumeText, 
  generateLatexSource, 
  renderTemplateHtml, 
  printResumeViaIframe,
  ResumeDocument 
} from "../../utils/resumeTypesetter";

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
  const [template, setTemplate] = useState<'ivy-league' | 'executive' | 'minimalist'>('ivy-league');
  const [activeView, setActiveView] = useState<'preview' | 'latex' | 'raw'>('preview');
  const [copiedLatex, setCopiedLatex] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [iframeHeight, setIframeHeight] = useState<number>(850);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Parse resume structure whenever resumeText changes
  const parsedDoc: ResumeDocument = useMemo(() => {
    return parseResumeText(resumeText);
  }, [resumeText]);

  // Generate LaTeX source code
  const latexSource = useMemo(() => {
    return generateLatexSource(parsedDoc);
  }, [parsedDoc]);

  // Render standalone HTML for the selected template
  const standaloneHtml = useMemo(() => {
    return renderTemplateHtml(parsedDoc, template);
  }, [parsedDoc, template]);

  // Automatically resize iframe to fit typeset content with zero internal scrollbars
  const updateIframeHeight = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        const doc = iframeRef.current.contentWindow.document;
        if (doc && doc.body) {
          const scrollH = Math.max(
            doc.body.scrollHeight,
            doc.documentElement.scrollHeight,
            doc.body.offsetHeight
          );
          if (scrollH > 100) {
            setIframeHeight(scrollH + 16);
          }
        }
      } catch {
        // Fallback for sandboxed context
      }
    }
  };

  useEffect(() => {
    updateIframeHeight();
    const timer = setTimeout(updateIframeHeight, 150);
    return () => clearTimeout(timer);
  }, [standaloneHtml, template, activeView]);

  if (!isOpen) return null;

  const handlePrint = () => {
    setIsPrinting(true);
    printResumeViaIframe(standaloneHtml);
    setTimeout(() => setIsPrinting(false), 1200);
  };

  const handleCopyLatex = () => {
    navigator.clipboard.writeText(latexSource);
    setCopiedLatex(true);
    setTimeout(() => setCopiedLatex(false), 2000);
  };

  const handleDownloadLatex = () => {
    const filename = `${(parsedDoc.name || 'resume').replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}_ats.tex`;
    const blob = new Blob([latexSource], { type: "text/x-tex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-sm overflow-hidden">
      {/* Modal Card */}
      <div className="relative w-full max-w-5xl h-[92vh] max-h-[920px] flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto">
        
        {/* Top Control Bar */}
        <div className="p-3.5 sm:px-6 bg-zinc-900 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-black border border-zinc-800 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                ATS Document Engine & Typesetter
              </h3>
              <p className="text-[11px] font-mono text-zinc-400">
                Pristine Vector Typesetting · Isolated Print Engine · LaTeX Source
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="export-modal-download-tex-btn"
              type="button"
              onClick={handleDownloadLatex}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Download standard Overleaf / TeXLive LaTeX source (.tex)"
            >
              <Code className="w-3.5 h-3.5" />
              <span>.TEX</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Download plain text .txt version"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.TXT</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMd}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              title="Download Markdown .md version"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.MD</span>
            </button>

            <button
              id="export-modal-print-btn"
              type="button"
              onClick={handlePrint}
              disabled={isPrinting}
              className="px-4 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
              title="Print directly or save clean ATS PDF via isolated print engine"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isPrinting ? "Opening Print..." : "Print / Save PDF"}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Secondary Bar: Template Picker + View Switcher */}
        <div className="px-4 sm:px-6 py-2.5 bg-zinc-950 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono shrink-0 z-10">
          {/* Template Selectors */}
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 text-[11px] uppercase tracking-wider flex items-center gap-1">
              <LayoutTemplate className="w-3.5 h-3.5 text-zinc-400" />
              ATS Template:
            </span>
            <div className="inline-flex rounded-lg border border-zinc-800 bg-black p-0.5">
              <button
                type="button"
                onClick={() => setTemplate('ivy-league')}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                  template === 'ivy-league'
                    ? 'bg-zinc-800 text-white font-bold shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Ivy League Academic / Tech ATS style with Computer Modern serif typography and horizontal dividers"
              >
                Ivy League (LaTeX)
              </button>
              <button
                type="button"
                onClick={() => setTemplate('executive')}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                  template === 'executive'
                    ? 'bg-zinc-800 text-white font-bold shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Modern Silicon Valley Executive style with crisp Sans-Serif typography"
              >
                Executive Modern
              </button>
              <button
                type="button"
                onClick={() => setTemplate('minimalist')}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                  template === 'minimalist'
                    ? 'bg-zinc-800 text-white font-bold shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Pure minimal single-column standard for 100% legacy ATS machine parsability"
              >
                Standard ATS
              </button>
            </div>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveView('preview')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1 ${
                activeView === 'preview'
                  ? 'bg-zinc-800 text-white font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              Document Preview
            </button>
            <button
              type="button"
              onClick={() => setActiveView('latex')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1 ${
                activeView === 'latex'
                  ? 'bg-zinc-800 text-white font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Code className="w-3 h-3" />
              LaTeX Code (.tex)
            </button>
            <button
              type="button"
              onClick={() => setActiveView('raw')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1 ${
                activeView === 'raw'
                  ? 'bg-zinc-800 text-white font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <FileText className="w-3 h-3" />
              Raw Text
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-8 dark-scrollbar bg-zinc-900/60 flex justify-center items-start">
          
          {/* View 1: Document Preview (Typeset ATS Paper Sheet) */}
          {activeView === 'preview' && (
            <div className="w-full max-w-3xl bg-white text-zinc-900 rounded-xl shadow-2xl border border-zinc-300/80 overflow-hidden my-2 sm:my-4 shrink-0 transition-all">
              <iframe
                ref={iframeRef}
                title="Resume Typeset Sheet"
                srcDoc={standaloneHtml}
                onLoad={updateIframeHeight}
                className="w-full border-none block"
                style={{ width: '100%', height: `${iframeHeight}px`, overflow: 'hidden' }}
                scrolling="no"
              />
            </div>
          )}

          {/* View 2: LaTeX Code Source */}
          {activeView === 'latex' && (
            <div className="w-full max-w-4xl bg-black border border-zinc-800 rounded-xl overflow-hidden flex flex-col my-2">
              <div className="px-4 py-2.5 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between">
                <span className="text-xs font-mono text-zinc-300 flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-white" />
                  latex_resume.tex (Overleaf & TeXLive Compatible)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLatex}
                    className="px-2.5 py-1 rounded border border-zinc-700 bg-black text-[11px] font-mono text-zinc-300 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {copiedLatex ? (
                      <>
                        <Check className="w-3 h-3 text-white" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy LaTeX
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadLatex}
                    className="px-2.5 py-1 rounded bg-white text-black text-[11px] font-mono font-bold hover:bg-zinc-200 flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    Download .TEX
                  </button>
                </div>
              </div>
              <pre className="p-4 sm:p-6 text-xs font-mono text-zinc-200 overflow-x-auto whitespace-pre leading-relaxed select-all">
                {latexSource}
              </pre>
            </div>
          )}

          {/* View 3: Raw Text */}
          {activeView === 'raw' && (
            <div className="w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-xl p-6 my-2">
              <pre className="text-xs sm:text-sm font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed select-all">
                {resumeText}
              </pre>
            </div>
          )}

        </div>

        {/* Bottom Status Bar */}
        <div className="px-6 py-2.5 bg-zinc-900 border-t border-zinc-800 flex flex-wrap items-center justify-between text-[11px] font-mono text-zinc-400 shrink-0 relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>Candidate: <strong className="text-white">{parsedDoc.name}</strong></span>
            <span>·</span>
            <span>Target Role: <strong className="text-zinc-300">{targetRole}</strong></span>
          </div>
          <div className="text-zinc-400">
            Isolated iframe printing enabled (Zero page clipping, no background leakage)
          </div>
        </div>

      </div>
    </div>
  );
}
