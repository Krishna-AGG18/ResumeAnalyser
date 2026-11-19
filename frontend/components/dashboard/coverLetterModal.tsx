"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { 
  X, 
  Printer, 
  Download, 
  FileText, 
  Check, 
  Sparkles, 
  Copy, 
  BookOpen, 
  RefreshCw,
  Sliders,
  Send,
  Zap,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Layers
} from "lucide-react";
import { ApiService, CoverLetterResponse } from "../../services/api";
import { printResumeViaIframe } from "../../utils/resumeTypesetter";

interface CoverLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeText: string;
  jobDescription: string;
  targetRole?: string;
  candidateName?: string;
  matchedSkills?: string[];
  missingSkills?: string[];
}

export default function CoverLetterModal({
  isOpen,
  onClose,
  resumeText,
  jobDescription,
  targetRole = "Software Engineer",
  candidateName = "Candidate Profile",
  matchedSkills = [],
  missingSkills = [],
}: CoverLetterModalProps) {
  const [tone, setTone] = useState<'executive' | 'technical' | 'passionate'>('executive');
  const [activeView, setActiveView] = useState<'preview' | 'breakdown' | 'raw'>('preview');
  const [isGenerating, setIsGenerating] = useState(false);
  const [letterData, setLetterData] = useState<CoverLetterResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  // Generate cover letter on open if not already generated
  useEffect(() => {
    if (isOpen && !letterData && resumeText.trim() && jobDescription.trim()) {
      handleGenerate(tone);
    }
  }, [isOpen]);

  const handleGenerate = async (selectedTone: 'executive' | 'technical' | 'passionate' = tone) => {
    setIsGenerating(true);
    try {
      const res = await ApiService.generateCoverLetter(
        resumeText,
        jobDescription,
        targetRole,
        matchedSkills,
        missingSkills,
        candidateName,
        selectedTone
      );
      setLetterData(res);
    } catch (err: any) {
      console.error("Failed to generate cover letter:", err);
      alert(`Cover Letter notice: ${err?.message || "Generation error"}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleToneChange = (newTone: 'executive' | 'technical' | 'passionate') => {
    setTone(newTone);
    handleGenerate(newTone);
  };

  const fullText = letterData?.full_letter_text || "";

  const handleCopy = () => {
    if (!fullText) return;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    if (!fullText) return;
    const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cover_letter_${(letterData?.company_name || 'application').replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadMd = () => {
    if (!fullText) return;
    const blob = new Blob([fullText], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cover_letter_${(letterData?.company_name || 'application').replace(/[^a-zA-Z0-9]/g, '_').toLowerCase()}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    if (!letterData) return;
    setIsPrinting(true);

    const printHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Cover Letter - ${letterData.candidate_name}</title>
  <style>
    @page {
      size: letter;
      margin: 20mm 22mm 20mm 22mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      background: #ffffff;
      color: #111827;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.6;
      padding: 0;
      -webkit-font-smoothing: antialiased;
    }
    .header {
      border-bottom: 2px solid #18181b;
      padding-bottom: 14px;
      margin-bottom: 24px;
    }
    .header h1 {
      font-size: 20pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #000;
      margin-bottom: 4px;
    }
    .header p {
      font-size: 10pt;
      color: #4b5563;
    }
    .recipient-block {
      margin-bottom: 24px;
      font-size: 10.5pt;
      color: #374151;
      line-height: 1.4;
    }
    .salutation {
      font-weight: 600;
      margin-bottom: 16px;
      color: #000;
    }
    .paragraph {
      margin-bottom: 16px;
      text-align: justify;
      color: #1f2937;
    }
    .sign-off {
      margin-top: 28px;
    }
    .signature-name {
      font-weight: 700;
      margin-top: 4px;
      color: #000;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${letterData.candidate_name}</h1>
    <p>${targetRole} Candidate Application</p>
  </div>

  <div class="recipient-block">
    <p><strong>${letterData.recipient_title}</strong></p>
    <p>${letterData.company_name}</p>
    <p>${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
  </div>

  <div class="salutation">${letterData.salutation}</div>

  <p class="paragraph">${letterData.hook_paragraph}</p>
  <p class="paragraph">${letterData.alignment_paragraph}</p>
  <p class="paragraph">${letterData.gap_bridge_paragraph}</p>
  <p class="paragraph">${letterData.closing_paragraph}</p>

  <div class="sign-off">
    <p>Sincerely,</p>
    <p class="signature-name">${letterData.candidate_name}</p>
  </div>
</body>
</html>`;

    printResumeViaIframe(printHtml);
    setTimeout(() => setIsPrinting(false), 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-sm overflow-hidden">
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl h-[92vh] max-h-[920px] flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden my-auto select-none">
        
        {/* Top Control Bar */}
        <div className="p-3.5 sm:px-6 bg-zinc-900 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-black border border-zinc-800 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                AI Tailored Cover Letter
              </h3>
              <p className="text-[11px] font-mono text-zinc-400">
                Bespoke 1-Page Narrative · Proactive Gap Bridging · NVIDIA Nemotron 3.5
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="cover-letter-copy-btn"
              type="button"
              onClick={handleCopy}
              disabled={isGenerating || !letterData}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-40"
              title="Copy complete cover letter text to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              disabled={isGenerating || !letterData}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-40"
              title="Download plain text .txt version"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.TXT</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadMd}
              disabled={isGenerating || !letterData}
              className="px-3 py-1.5 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 text-xs font-mono transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-40"
              title="Download Markdown .md version"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.MD</span>
            </button>

            <button
              id="cover-letter-print-btn"
              type="button"
              onClick={handlePrint}
              disabled={isPrinting || isGenerating || !letterData}
              className="px-4 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-40"
              title="Print directly or save clean ATS PDF via isolated print engine"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{isPrinting ? "Opening Print..." : "Print / PDF"}</span>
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

        {/* Secondary Toolbar: Tone Selector + View Modes */}
        <div className="px-4 sm:px-6 py-2.5 bg-zinc-950 border-b border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono shrink-0 z-10">
          
          {/* Tone Selector */}
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 text-[11px] uppercase tracking-wider flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5 text-zinc-400" />
              Narrative Tone:
            </span>
            <div className="inline-flex rounded-lg border border-zinc-800 bg-black p-0.5">
              <button
                type="button"
                onClick={() => handleToneChange('executive')}
                disabled={isGenerating}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                  tone === 'executive'
                    ? 'bg-zinc-800 text-white font-bold shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Strategic, authoritative tone emphasizing high-scale impact and engineering leadership"
              >
                Executive
              </button>
              <button
                type="button"
                onClick={() => handleToneChange('technical')}
                disabled={isGenerating}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                  tone === 'technical'
                    ? 'bg-zinc-800 text-white font-bold shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Deep technical focus highlighting architecture, systems performance, and concrete metrics"
              >
                Technical
              </button>
              <button
                type="button"
                onClick={() => handleToneChange('passionate')}
                disabled={isGenerating}
                className={`px-3 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                  tone === 'passionate'
                    ? 'bg-zinc-800 text-white font-bold shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
                title="Mission-driven, high-energy tone aligning personal philosophy with company values"
              >
                Passionate
              </button>
            </div>

            <button
              id="cover-letter-regenerate-btn"
              type="button"
              onClick={() => handleGenerate(tone)}
              disabled={isGenerating}
              className="ml-2 px-2.5 py-1 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-zinc-600 text-[11px] font-mono transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-40"
              title="Regenerate cover letter with fresh angle"
            >
              <RefreshCw className={`w-3 h-3 ${isGenerating ? "animate-spin text-white" : ""}`} />
              <span>{isGenerating ? "Generating..." : "Regenerate"}</span>
            </button>
          </div>

          {/* View Modes */}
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
              Document View
            </button>
            <button
              type="button"
              onClick={() => setActiveView('breakdown')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer flex items-center gap-1 ${
                activeView === 'breakdown'
                  ? 'bg-zinc-800 text-white font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Layers className="w-3 h-3" />
              Strategy Breakdown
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
          
          {/* Loading State */}
          {isGenerating && (
            <div className="w-full max-w-2xl p-12 text-center space-y-4 my-auto">
              <div className="inline-flex p-3 rounded-2xl bg-zinc-900 border border-zinc-800 animate-pulse">
                <Sparkles className="w-8 h-8 text-white animate-spin" />
              </div>
              <h4 className="text-base font-mono font-bold text-white uppercase tracking-wider">
                Crafting Bespoke Cover Letter with Nemotron 3.5...
              </h4>
              <p className="text-xs font-mono text-zinc-400 max-w-md mx-auto leading-relaxed">
                Analyzing candidate achievements against target job requirements, bridging {missingSkills.length} unaddressed gap areas, and structuring a tailored executive narrative.
              </p>
            </div>
          )}

          {/* View 1: Typeset Letterhead Paper Document */}
          {!isGenerating && letterData && activeView === 'preview' && (
            <div className="w-full max-w-3xl my-2 sm:my-4 space-y-4">
              
              {/* Standout Key Hooks Ribbon */}
              {letterData.key_hooks_used && letterData.key_hooks_used.length > 0 && (
                <div className="p-3.5 rounded-xl border border-zinc-800 bg-black text-xs font-mono text-zinc-300 space-y-1.5 shadow-sm">
                  <div className="flex items-center gap-2 text-white font-bold uppercase tracking-wider text-[11px]">
                    <Zap className="w-3.5 h-3.5 text-white fill-white" />
                    <span>Strategic Narrative Highlights Built Into This Letter:</span>
                  </div>
                  <ul className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px]">
                    {letterData.key_hooks_used.map((hook, i) => (
                      <li key={i} className="p-2 rounded-lg border border-zinc-800/80 bg-zinc-950 text-zinc-300 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                        <span>{hook}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Physical Typeset Document Paper Sheet */}
              <div className="w-full bg-white text-zinc-950 rounded-xl shadow-2xl border border-zinc-300/80 p-8 sm:p-14 font-sans leading-relaxed">
                {/* Header Letterhead */}
                <div className="border-b-2 border-zinc-900 pb-5 mb-7">
                  <h1 className="text-2xl font-bold uppercase tracking-wider text-black">
                    {letterData.candidate_name}
                  </h1>
                  <p className="text-xs font-mono text-zinc-600 mt-1">
                    {targetRole} Candidate Application
                  </p>
                </div>

                {/* Recipient & Date */}
                <div className="text-xs font-mono text-zinc-600 mb-6 space-y-0.5">
                  <p className="font-bold text-zinc-900">{letterData.recipient_title}</p>
                  <p>{letterData.company_name}</p>
                  <p className="text-zinc-500">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                </div>

                {/* Salutation */}
                <div className="text-sm font-semibold text-black mb-4">
                  {letterData.salutation}
                </div>

                {/* Letter Body Paragraphs */}
                <div className="space-y-4 text-[13px] text-zinc-800 leading-relaxed text-justify">
                  <p>{letterData.hook_paragraph}</p>
                  <p>{letterData.alignment_paragraph}</p>
                  <p>{letterData.gap_bridge_paragraph}</p>
                  <p>{letterData.closing_paragraph}</p>
                </div>

                {/* Sign-off */}
                <div className="mt-8 pt-4 text-xs font-mono text-zinc-700">
                  <p>Sincerely,</p>
                  <p className="font-bold text-sm text-black mt-2 font-sans">{letterData.candidate_name}</p>
                </div>
              </div>
            </div>
          )}

          {/* View 2: Strategy Breakdown View */}
          {!isGenerating && letterData && activeView === 'breakdown' && (
            <div className="w-full max-w-3xl my-2 sm:my-4 space-y-4">
              
              {/* Card 1: Opening Hook */}
              <div className="p-5 rounded-xl border border-zinc-800 bg-black space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-zinc-900 border border-zinc-700 flex items-center justify-center text-[10px]">1</span>
                    Opening Hook & Technical Philosophy
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    High Conversion
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
                  {letterData.hook_paragraph}
                </p>
              </div>

              {/* Card 2: Value Alignment */}
              <div className="p-5 rounded-xl border border-zinc-800 bg-black space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-zinc-900 border border-zinc-700 flex items-center justify-center text-[10px]">2</span>
                    Quantified Value Alignment
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    Matches: {matchedSkills.slice(0, 3).join(', ') || 'Core Skills'}
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
                  {letterData.alignment_paragraph}
                </p>
              </div>

              {/* Card 3: Gap Bridge */}
              <div className="p-5 rounded-xl border border-zinc-800 bg-black space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-zinc-900 border border-zinc-700 flex items-center justify-center text-[10px]">3</span>
                    Strategic Gap Bridge
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-700">
                    Bridges: {missingSkills.slice(0, 3).join(', ') || 'Adjacent Tech'}
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
                  {letterData.gap_bridge_paragraph}
                </p>
              </div>

              {/* Card 4: Closing */}
              <div className="p-5 rounded-xl border border-zinc-800 bg-black space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                    <span className="w-5 h-5 rounded-md bg-zinc-900 border border-zinc-700 flex items-center justify-center text-[10px]">4</span>
                    Executive Closing & Call to Action
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    Professional
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-300 leading-relaxed bg-zinc-950 p-3.5 rounded-lg border border-zinc-800/80">
                  {letterData.closing_paragraph}
                </p>
              </div>
            </div>
          )}

          {/* View 3: Raw Text */}
          {!isGenerating && letterData && activeView === 'raw' && (
            <div className="w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-xl p-6 my-2 sm:my-4">
              <pre className="text-xs sm:text-sm font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed select-all">
                {fullText}
              </pre>
            </div>
          )}

        </div>

        {/* Bottom Status Bar */}
        <div className="px-6 py-2.5 bg-zinc-900 border-t border-zinc-800 flex flex-wrap items-center justify-between text-[11px] font-mono text-zinc-400 shrink-0 relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>Target Role: <strong className="text-white">{targetRole}</strong></span>
            <span>·</span>
            <span>Company: <strong className="text-zinc-300">{letterData?.company_name || 'Hiring Team'}</strong></span>
            <span>·</span>
            <span>Tone: <strong className="text-white capitalize">{tone}</strong></span>
          </div>
          <div className="text-zinc-400 hidden sm:inline-block">
            NVIDIA Nemotron 3.5 AI Engine · Zero Template Cliché
          </div>
        </div>

      </div>
    </div>
  );
}
