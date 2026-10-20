"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  FileText, 
  Upload, 
  Check, 
  Plus, 
  Sparkles, 
  RefreshCw, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Sliders, 
  Layers, 
  Cpu, 
  Database, 
  History, 
  Home, 
  Menu, 
  X,
  ChevronRight,
  TrendingUp,
  FileCode,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Trash2,
  Save,
  FolderPlus
} from "lucide-react";
import { 
  ApiService, 
  SAMPLE_RESUME_TEXT, 
  SAMPLE_JOBS, 
  AnalysisResponse, 
  ParsedResumeData,
  JobDescriptionItem
} from "@/services/api";

interface DashboardProps {
  onBackToLanding?: () => void;
}

export default function Dashboard({ onBackToLanding }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"analyzer" | "history" | "builder" | "system">("analyzer");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Resume & Job state
  const [resumeText, setResumeText] = useState(SAMPLE_RESUME_TEXT);
  const [selectedJobId, setSelectedJobId] = useState(SAMPLE_JOBS[0].id);
  const [jobDescription, setJobDescription] = useState(SAMPLE_JOBS[0].text);
  const [jobList, setJobList] = useState<JobDescriptionItem[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [isSavingCustomJob, setIsSavingCustomJob] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [customJobTitle, setCustomJobTitle] = useState("");
  const [customJobRole, setCustomJobRole] = useState("");

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [parsedData, setParsedData] = useState<ParsedResumeData | null>(null);

  // Neon DB state
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [recentAudits, setRecentAudits] = useState<AnalysisResponse[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [showSections, setShowSections] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Check health, load audits & jobs from Neon DB on mount
  useEffect(() => {
    let isMounted = true;
    ApiService.checkHealth().then((status) => {
      if (isMounted) setBackendOnline(status);
    });
    loadRecentAudits();
    loadJobDescriptions();
    return () => {
      isMounted = false;
    };
  }, []);

  const loadJobDescriptions = async () => {
    setIsLoadingJobs(true);
    try {
      const jobs = await ApiService.getJobDescriptions();
      setJobList(jobs);
      if (jobs.length > 0) {
        setSelectedJobId(jobs[0].id);
        setJobDescription(jobs[0].raw_text);
      }
    } catch {
      // fallback
    } finally {
      setIsLoadingJobs(false);
    }
  };

  const loadRecentAudits = async () => {
    setIsLoadingHistory(true);
    try {
      const audits = await ApiService.getRecentAnalyses();
      setRecentAudits(audits);
    } catch {
      // Graceful fallback
    } finally {
      setIsLoadingHistory(false);
    }
  };

  const handleJobPresetChange = (presetId: string) => {
    setSelectedJobId(presetId);
    const job = jobList.find((j) => j.id === presetId);
    if (job) {
      setJobDescription(job.raw_text);
    }
  };

  const handleSaveCustomJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customJobTitle.trim() || !jobDescription.trim()) {
      alert("Please enter a job title and provide job description text.");
      return;
    }

    setIsSavingCustomJob(true);
    try {
      const created = await ApiService.createJobDescription({
        title: customJobTitle.trim(),
        role: customJobRole.trim() || "Custom Role · Neon DB",
        raw_text: jobDescription.trim(),
      });
      setJobList((prev) => [...prev, created]);
      setSelectedJobId(created.id);
      setShowSaveModal(false);
      setCustomJobTitle("");
      setCustomJobRole("");
    } catch (err: any) {
      alert(`Could not save job to Neon DB: ${err?.message || "Error"}`);
    } finally {
      setIsSavingCustomJob(false);
    }
  };

  const handleDeleteCustomJob = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to remove this job description from Neon DB?")) return;
    const success = await ApiService.deleteJobDescription(id);
    if (success) {
      setJobList((prev) => prev.filter((j) => j.id !== id));
      if (selectedJobId === id) {
        const remaining = jobList.filter((j) => j.id !== id);
        if (remaining.length > 0) {
          setSelectedJobId(remaining[0].id);
          setJobDescription(remaining[0].raw_text);
        } else {
          setSelectedJobId("custom");
          setJobDescription("");
        }
      }
    }
  };

  const handleRestoreDefaultJobs = async () => {
    try {
      const restored = await ApiService.restoreDefaultJobs();
      if (restored.length > 0) {
        setJobList(restored);
        setSelectedJobId(restored[0].id);
        setJobDescription(restored[0].raw_text);
      }
    } catch (err: any) {
      alert(`Could not restore default jobs: ${err?.message || "Error"}`);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const data = await ApiService.uploadResume(file);
      setParsedData(data);
      if (data.raw_text) {
        setResumeText(data.raw_text);
      }
    } catch (err: any) {
      alert(`Upload error: ${err?.message || "Could not process file"}`);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const runAnalysis = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      alert("Please ensure both resume text and job description are provided.");
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await ApiService.matchResumeAndJob(resumeText, jobDescription);
      setAnalysisResult(result);
      // Reload recent audits to reflect the new Neon DB record
      loadRecentAudits();
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: any) {
      alert(`Analysis failed: ${err?.message || "An unexpected error occurred"}`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleInjectSkill = (skill: string) => {
    if (resumeText.toLowerCase().includes(skill.toLowerCase())) return;
    let updated = resumeText;
    if (updated.includes("SKILLS")) {
      updated = updated.replace(/SKILLS\s*\n([^\n]+)/i, `SKILLS\n$1, ${skill}`);
    } else {
      updated = `${updated}\n\nSKILLS\nAdded Skill: ${skill}`;
    }
    setResumeText(updated);
  };

  const getScoreTier = (score: number) => {
    if (score >= 80) return { label: "High Alignment", sub: "Candidate strongly matches technical prerequisites." };
    if (score >= 65) return { label: "Moderate Alignment", sub: "Good baseline with specific addressable skill gaps." };
    return { label: "Significant Skill Gap", sub: "Requires key core competencies or terminology updates." };
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black">
      
      {/* Top Header Bar */}
      <header className="w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className="md:hidden text-zinc-400 hover:text-white p-1"
          >
            {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Resume Intelligence <span className="font-mono text-xs px-2 py-0.5 rounded border border-zinc-700 bg-zinc-900 text-zinc-400">Dashboard</span>
            </h1>
          </div>
        </div>

        {/* Cloud Status Badges & Back Button */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 flex items-center gap-1.5">
              <Database className="w-3 h-3 text-white" />
              {backendOnline === true ? "Neon DB: Connected" : backendOnline === false ? "Local NLP Fallback" : "Connecting..."}
            </span>
          </div>

          {onBackToLanding && (
            <button
              onClick={onBackToLanding}
              className="px-3.5 py-1.5 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-white hover:text-black hover:border-white transition-all text-xs font-mono flex items-center gap-1.5"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Landing Page</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <div className="flex-1 flex flex-col md:flex-row w-full max-w-7xl mx-auto">
        
        {/* Sidebar Navigation */}
        <aside className={`
          w-full md:w-64 border-b md:border-b-0 md:border-r border-zinc-800 bg-zinc-950 p-4 shrink-0
          ${isMobileNavOpen ? "block" : "hidden md:block"}
        `}>
          <div className="space-y-1">
            <button
              onClick={() => { setActiveTab("analyzer"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "analyzer"
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Sliders className="w-4 h-4" />
                Live Analyzer
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => { setActiveTab("history"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "history"
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <History className="w-4 h-4" />
                Neon DB Audits ({recentAudits.length})
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => { setActiveTab("builder"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "builder"
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <FileCode className="w-4 h-4" />
                Resume Optimizer
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => { setActiveTab("system"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-mono uppercase tracking-wider transition-colors ${
                activeTab === "system"
                  ? "bg-white text-black font-semibold"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Cpu className="w-4 h-4" />
                System & Models
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>

          {/* Quick Metrics Card in Sidebar */}
          <div className="mt-8 p-4 rounded-xl border border-zinc-800 bg-black text-xs font-mono text-zinc-400 space-y-2">
            <div className="text-white font-semibold flex items-center gap-1.5 pb-2 border-b border-zinc-800">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              NLP Engine Formula
            </div>
            <div className="text-[11px] leading-relaxed text-zinc-400">
              Score = 0.35S + 0.25M + 0.15E + 0.15K + 0.10D
            </div>
            <div className="text-[10px] text-zinc-500 pt-1">
              Deterministic 5-component weighted vector scoring.
            </div>
          </div>
        </aside>

        {/* Content View Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          
          {/* TAB 1: LIVE ANALYZER WORKBENCH */}
          {activeTab === "analyzer" && (
            <div className="space-y-8">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-800">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Live Match & Scoring Engine
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400 font-light">
                    Upload candidate resume or test with Krishna&apos;s verified profile. Compute real-time vector alignment.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setResumeText(SAMPLE_RESUME_TEXT);
                    if (jobList.length > 0) {
                      setSelectedJobId(jobList[0].id);
                      setJobDescription(jobList[0].raw_text);
                    } else {
                      setSelectedJobId(SAMPLE_JOBS[0].id);
                      setJobDescription(SAMPLE_JOBS[0].text);
                    }
                  }}
                  className="px-3.5 py-2 text-xs font-mono uppercase tracking-wider rounded-lg border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800 transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset to Sample
                </button>
              </div>

              {/* 2-Column Inputs Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Resume Input Panel */}
                <div className="border border-zinc-800 rounded-xl bg-zinc-950 flex flex-col overflow-hidden">
                  <div className="p-3 bg-zinc-900/60 border-b border-zinc-800 flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5" />
                      Candidate Resume Text
                    </span>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-2.5 py-1 text-xs font-mono rounded bg-white text-black font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3 h-3" />
                      Upload PDF / DOCX
                    </button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  {isUploading && (
                    <div className="p-3 bg-zinc-900 border-b border-zinc-800 flex items-center gap-2 text-xs font-mono text-zinc-300">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                      Parsing file with Python microservice (PyMuPDF)...
                    </div>
                  )}

                  <div className="p-3 flex-1 flex flex-col">
                    <textarea
                      value={resumeText}
                      onChange={(e) => setResumeText(e.target.value)}
                      placeholder="Paste resume text or upload document..."
                      className="w-full flex-1 min-h-[300px] bg-black border border-zinc-800 rounded-lg p-3 text-xs sm:text-sm font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white resize-y leading-relaxed"
                    />
                    <div className="flex justify-between mt-2 pt-2 border-t border-zinc-900 text-[11px] font-mono text-zinc-500">
                      <span>{resumeText.split(/\s+/).filter(Boolean).length} Words</span>
                      <span>{resumeText.length} Chars</span>
                    </div>
                  </div>
                </div>

                {/* Target Job Panel */}
                <div className="border border-zinc-800 rounded-xl bg-zinc-950 flex flex-col overflow-hidden">
                  <div className="p-3 bg-zinc-900/60 border-b border-zinc-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                        <Sliders className="w-3.5 h-3.5" />
                        Target Job Description
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                          <Database className="w-2.5 h-2.5 text-white" />
                          Neon DB ({jobList.length})
                        </span>
                        {jobList.length < 4 && (
                          <button
                            onClick={handleRestoreDefaultJobs}
                            className="px-2 py-0.5 rounded text-[10px] font-mono border border-zinc-800 bg-black text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                            title="Restore default benchmark roles"
                          >
                            Restore Defaults
                          </button>
                        )}
                        <button
                          onClick={() => setShowSaveModal(true)}
                          className="px-2 py-0.5 rounded text-[10px] font-mono border border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-white hover:text-black hover:border-white transition-colors flex items-center gap-1 cursor-pointer"
                          title="Save current text as new JD in Neon DB"
                        >
                          <Plus className="w-2.5 h-2.5" />
                          Save JD
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 max-h-[140px] overflow-y-auto pr-1">
                      {jobList.length > 0 ? (
                        jobList.map((job) => (
                          <div
                            key={job.id}
                            onClick={() => handleJobPresetChange(job.id)}
                            className={`text-left p-2 rounded-lg border text-xs transition-colors flex flex-col justify-between cursor-pointer relative group ${
                              selectedJobId === job.id
                                ? "border-white bg-white text-black font-semibold"
                                : "border-zinc-800 bg-black text-zinc-400 hover:border-zinc-600"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-1">
                              <span className="truncate flex-1 font-medium">{job.title}</span>
                              <button
                                onClick={(e) => handleDeleteCustomJob(e, job.id)}
                                className={`p-1 rounded transition-colors ${
                                  selectedJobId === job.id 
                                    ? "text-zinc-600 hover:text-red-600 hover:bg-zinc-200" 
                                    : "text-zinc-500 hover:text-red-400 hover:bg-zinc-900"
                                }`}
                                title={`Delete "${job.title}" from Neon DB`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                            <span className={`text-[10px] font-mono truncate mt-0.5 ${selectedJobId === job.id ? "text-zinc-700" : "text-zinc-500"}`}>
                              {job.role}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="col-span-2 p-3 text-center text-xs font-mono text-zinc-500 border border-dashed border-zinc-800 rounded-lg">
                          No job descriptions found in Neon DB.
                          <button
                            onClick={handleRestoreDefaultJobs}
                            className="ml-2 text-white underline hover:text-zinc-300 cursor-pointer"
                          >
                            Restore Default Benchmarks
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-3 flex-1 flex flex-col">
                    <textarea
                      value={jobDescription}
                      onChange={(e) => {
                        setJobDescription(e.target.value);
                        setSelectedJobId("custom");
                      }}
                      placeholder="Paste job description requirements..."
                      className="w-full flex-1 min-h-[260px] bg-black border border-zinc-800 rounded-lg p-3 text-xs sm:text-sm font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white resize-y leading-relaxed"
                    />
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-zinc-900 text-[11px] font-mono text-zinc-500">
                      <span>{jobDescription.split(/\s+/).filter(Boolean).length} Words · {jobDescription.length} Chars</span>
                      <div className="flex items-center gap-3">
                        {selectedJobId !== "custom" && (
                          <button
                            onClick={(e) => handleDeleteCustomJob(e, selectedJobId)}
                            className="text-[10px] text-zinc-500 hover:text-red-400 flex items-center gap-1 cursor-pointer transition-colors"
                            title="Delete currently selected JD from Neon DB"
                          >
                            <Trash2 className="w-2.5 h-2.5" />
                            Delete Selected JD
                          </button>
                        )}
                        {selectedJobId === "custom" && jobDescription.trim().length > 20 && (
                          <button
                            onClick={() => setShowSaveModal(true)}
                            className="text-[10px] text-white hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Save className="w-2.5 h-2.5" />
                            Save as new JD in DB
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Trigger */}
              <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs font-mono text-zinc-400">
                  Runs SBERT neural embedding & saves result to <span className="text-white font-semibold">Neon DB</span>.
                </div>

                <button
                  onClick={runAnalysis}
                  disabled={isAnalyzing}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-black" />
                      Computing Vector Math...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-black" />
                      Analyze & Compute Score
                      <ArrowRight className="w-4 h-4 text-black" />
                    </>
                  )}
                </button>
              </div>

              {/* Live Results Display */}
              {analysisResult && (
                <div ref={resultsRef} className="pt-8 border-t border-zinc-800 space-y-6">
                  
                  {/* Score Card */}
                  <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 block mb-1">
                        Compatibility Score
                      </span>
                      <div className="flex items-baseline gap-3">
                        <span className="text-6xl sm:text-7xl font-bold font-mono tracking-tight text-white">
                          {analysisResult.overall_score}%
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider font-semibold bg-white text-black">
                          {getScoreTier(analysisResult.overall_score).label}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-zinc-400 max-w-xl font-light">
                        {getScoreTier(analysisResult.overall_score).sub}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl border border-zinc-800 bg-black text-xs font-mono text-zinc-300 min-w-[240px] space-y-1.5">
                      <div className="flex justify-between border-b border-zinc-800 pb-1">
                        <span className="text-zinc-500">Record ID:</span>
                        <span className="text-white truncate max-w-[120px]">{analysisResult.analysisId}</span>
                      </div>
                      <div className="flex justify-between border-b border-zinc-800 pb-1">
                        <span className="text-zinc-500">Persisted:</span>
                        <span className="text-white">Neon PostgreSQL</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Embeddings:</span>
                        <span className="text-white">384-dim SBERT</span>
                      </div>
                    </div>
                  </div>

                  {/* 5 Component Signal Cards */}
                  <div>
                    <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-400 mb-3">
                      5-Signal Explainable Breakdown
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                      
                      <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950">
                        <div className="flex justify-between text-xs font-mono text-zinc-400 mb-1">
                          <span>Skill Match</span>
                          <span>35%</span>
                        </div>
                        <div className="text-2xl font-bold text-white font-mono">
                          {Math.round(analysisResult.component_scores.skill_match * 100)}%
                        </div>
                        <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2.5 overflow-hidden">
                          <div className="h-full bg-white rounded-full" style={{ width: `${analysisResult.component_scores.skill_match * 100}%` }} />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950">
                        <div className="flex justify-between text-xs font-mono text-zinc-400 mb-1">
                          <span>Semantic Sim</span>
                          <span>25%</span>
                        </div>
                        <div className="text-2xl font-bold text-white font-mono">
                          {Math.round(analysisResult.component_scores.semantic_similarity * 100)}%
                        </div>
                        <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2.5 overflow-hidden">
                          <div className="h-full bg-white rounded-full" style={{ width: `${analysisResult.component_scores.semantic_similarity * 100}%` }} />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950">
                        <div className="flex justify-between text-xs font-mono text-zinc-400 mb-1">
                          <span>Experience</span>
                          <span>15%</span>
                        </div>
                        <div className="text-2xl font-bold text-white font-mono">
                          {Math.round(analysisResult.component_scores.experience_match * 100)}%
                        </div>
                        <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2.5 overflow-hidden">
                          <div className="h-full bg-zinc-400 rounded-full" style={{ width: `${analysisResult.component_scores.experience_match * 100}%` }} />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950">
                        <div className="flex justify-between text-xs font-mono text-zinc-400 mb-1">
                          <span>Keywords</span>
                          <span>15%</span>
                        </div>
                        <div className="text-2xl font-bold text-white font-mono">
                          {Math.round(analysisResult.component_scores.keyword_coverage * 100)}%
                        </div>
                        <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2.5 overflow-hidden">
                          <div className="h-full bg-zinc-400 rounded-full" style={{ width: `${analysisResult.component_scores.keyword_coverage * 100}%` }} />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950">
                        <div className="flex justify-between text-xs font-mono text-zinc-400 mb-1">
                          <span>Education</span>
                          <span>10%</span>
                        </div>
                        <div className="text-2xl font-bold text-white font-mono">
                          {Math.round(analysisResult.component_scores.education_match * 100)}%
                        </div>
                        <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-2.5 overflow-hidden">
                          <div className="h-full bg-zinc-400 rounded-full" style={{ width: `${analysisResult.component_scores.education_match * 100}%` }} />
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* 3-Zone Skill Matrix */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Matched */}
                    <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950">
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
                        <span className="text-xs font-mono uppercase text-white font-semibold flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5" />
                          Matched ({analysisResult.matched_skills.length})
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.matched_skills.map((s) => (
                          <span key={s} className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-700 text-xs font-mono text-white flex items-center gap-1">
                            <Check className="w-3 h-3 text-white" />
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing */}
                    <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950">
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
                        <span className="text-xs font-mono uppercase text-white font-semibold flex items-center gap-1.5">
                          <Plus className="w-3.5 h-3.5" />
                          Missing ({analysisResult.missing_skills.length})
                        </span>
                        <span className="text-[10px] font-mono text-zinc-500">Click to add</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.missing_skills.length > 0 ? (
                          analysisResult.missing_skills.map((s) => (
                            <button
                              key={s}
                              onClick={() => handleInjectSkill(s)}
                              title="Click to insert into resume"
                              className="px-2.5 py-1 rounded bg-black border border-zinc-800 hover:border-white text-xs font-mono text-zinc-300 hover:text-white transition-colors flex items-center gap-1"
                            >
                              <Plus className="w-3 h-3 text-zinc-500" />
                              {s}
                            </button>
                          ))
                        ) : (
                          <span className="text-xs text-white font-mono">✓ No gaps detected!</span>
                        )}
                      </div>
                    </div>

                    {/* Related */}
                    <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950">
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
                        <span className="text-xs font-mono uppercase text-white font-semibold flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5" />
                          Related Affinities
                        </span>
                      </div>
                      <div className="space-y-2">
                        {analysisResult.related_skills.length > 0 ? (
                          analysisResult.related_skills.map((r, i) => (
                            <div key={i} className="p-2 rounded bg-black border border-zinc-800 text-xs font-mono flex justify-between items-center">
                              <span className="truncate text-zinc-400">{r.required_skill} ↔ {r.evidence_found}</span>
                              <span className="text-[10px] text-white px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-700">
                                {Math.round(r.similarity_score * 100)}%
                              </span>
                            </div>
                          ))
                        ) : (
                          <span className="text-xs text-zinc-500 italic">No indirect affinities needed.</span>
                        )}
                      </div>
                    </div>

                  </div>

                  {/* Recommendations */}
                  <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950">
                    <h4 className="text-xs font-mono uppercase text-white font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                      Actionable Recommendations ({analysisResult.recommendations.length})
                    </h4>
                    <div className="space-y-2">
                      {analysisResult.recommendations.map((rec, i) => (
                        <div key={i} className="p-3 rounded-lg border border-zinc-800 bg-black text-xs sm:text-sm font-light text-zinc-300 flex items-start gap-2.5">
                          <span className="font-mono text-xs text-zinc-500 mt-0.5">0{i + 1}</span>
                          <span className="leading-relaxed">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: NEON DB AUDIT HISTORY */}
          {activeTab === "history" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                    <Database className="w-6 h-6 text-white" />
                    Neon DB Audit Logs
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400 font-light">
                    Real-time match analyses persisted directly in cloud PostgreSQL database.
                  </p>
                </div>

                <button
                  onClick={loadRecentAudits}
                  disabled={isLoadingHistory}
                  className="px-4 py-2 rounded-lg border border-zinc-700 bg-zinc-900 text-xs font-mono uppercase tracking-wider text-white hover:bg-zinc-800 transition-colors flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingHistory ? "animate-spin" : ""}`} />
                  Refresh Neon DB
                </button>
              </div>

              {recentAudits.length > 0 ? (
                <div className="border border-zinc-800 rounded-xl bg-zinc-950 overflow-hidden divide-y divide-zinc-800">
                  {recentAudits.map((audit) => (
                    <div key={audit.analysisId} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-900/40 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg font-bold font-mono text-white">
                            {audit.overall_score}%
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                            {getScoreTier(audit.overall_score).label}
                          </span>
                        </div>
                        <div className="font-mono text-xs text-zinc-500">
                          ID: <span className="text-zinc-400">{audit.analysisId}</span> · {audit.created_at ? new Date(audit.created_at).toLocaleString() : "Just now"}
                        </div>
                        <div className="text-xs text-zinc-400 font-mono">
                          Matched: {audit.matched_skills?.length || 0} skills | Missing: {audit.missing_skills?.length || 0} skills
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setAnalysisResult(audit);
                          setActiveTab("analyzer");
                        }}
                        className="px-4 py-2 rounded-lg bg-white text-black text-xs font-mono font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-1.5 self-start sm:self-center"
                      >
                        Inspect Report <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center border border-zinc-800 rounded-xl bg-zinc-950 text-zinc-500 font-mono text-xs">
                  {isLoadingHistory ? "Querying Neon DB records..." : "No recent audits found in database. Run a match in the Live Analyzer tab."}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: RESUME OPTIMIZER & BUILDER */}
          {activeTab === "builder" && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-zinc-800">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                  <FileCode className="w-6 h-6 text-white" />
                  Resume Refinement Sandbox
                </h2>
                <p className="mt-1 text-sm text-zinc-400 font-light">
                  Fine-tune bullet points and inject missing role keywords before re-submitting to the matching engine.
                </p>
              </div>

              {/* Before vs After Impact Transformer */}
              <div className="p-6 rounded-xl border border-zinc-800 bg-zinc-950 space-y-4">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block">
                  AI Bullet Point Transformation Standard
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border border-zinc-800 bg-black">
                    <span className="text-[11px] font-mono text-zinc-500 block mb-1">Before (Passive)</span>
                    <p className="text-xs font-mono text-zinc-400 line-through">
                      &quot;Developed backend APIs using Node.js and Express.&quot;
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-zinc-700 bg-zinc-900/60">
                    <span className="text-[11px] font-mono text-white font-semibold block mb-1">After (Quantified)</span>
                    <p className="text-xs font-mono text-white">
                      &quot;Built and optimized REST APIs using Node.js and Express, improving response time by 32%.&quot;
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Editor */}
              <div className="p-6 rounded-xl border border-zinc-800 bg-zinc-950">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-white font-semibold">
                    Live Working Draft
                  </span>
                  <button
                    onClick={() => setActiveTab("analyzer")}
                    className="px-3 py-1 rounded bg-white text-black text-xs font-mono font-semibold hover:bg-zinc-200 transition-colors"
                  >
                    Send to Analyzer →
                  </button>
                </div>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="w-full min-h-[350px] bg-black border border-zinc-800 rounded-lg p-3 text-xs font-mono text-zinc-200 focus:outline-none focus:border-white leading-relaxed resize-y"
                />
              </div>
            </div>
          )}

          {/* TAB 4: SYSTEM METRICS & ARCHITECTURE */}
          {activeTab === "system" && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-zinc-800">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
                  <Cpu className="w-6 h-6 text-white" />
                  System Metrics & Pipeline Details
                </h2>
                <p className="mt-1 text-sm text-zinc-400 font-light">
                  Active infrastructure nodes, database connection, and SBERT model specifications.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950 space-y-3 font-mono text-xs">
                  <div className="text-white font-semibold pb-2 border-b border-zinc-800 flex items-center gap-2">
                    <Database className="w-4 h-4 text-white" />
                    Neon Cloud PostgreSQL
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Region:</span>
                    <span className="text-white">AWS us-east-2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Connection:</span>
                    <span className="text-white">Serverless Driver (@neondatabase)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Tables:</span>
                    <span className="text-white">resumes, job_descriptions, analyses</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Status:</span>
                    <span className="text-white font-semibold">Active & Synced</span>
                  </div>
                </div>

                <div className="p-5 rounded-xl border border-zinc-800 bg-zinc-950 space-y-3 font-mono text-xs">
                  <div className="text-white font-semibold pb-2 border-b border-zinc-800 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-white" />
                    Python NLP Microservice
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Engine:</span>
                    <span className="text-white">FastAPI + PyMuPDF</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Embeddings:</span>
                    <span className="text-white">SBERT (all-MiniLM-L6-v2)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Dimensions:</span>
                    <span className="text-white">384-dimensional dense vectors</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Fallback:</span>
                    <span className="text-white">Deterministic Cosine Similarity</span>
                  </div>
                </div>

              </div>
            </div>
          )}

        </main>
      </div>

      {/* Save Custom JD Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-white" />
                <h3 className="text-sm font-mono uppercase tracking-wider font-semibold text-white">
                  Save JD to Neon Database
                </h3>
              </div>
              <button
                onClick={() => setShowSaveModal(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomJob} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={customJobTitle}
                  onChange={(e) => setCustomJobTitle(e.target.value)}
                  placeholder="e.g. Senior Backend Engineer (Node / Go)"
                  className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-xs sm:text-sm font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Role Subtitle / Focus (Optional)
                </label>
                <input
                  type="text"
                  value={customJobRole}
                  onChange={(e) => setCustomJobRole(e.target.value)}
                  placeholder="e.g. Distributed Systems · Cloud Alignment"
                  className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-xs sm:text-sm font-mono text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                  Job Description Text Preview
                </label>
                <div className="max-h-32 overflow-y-auto p-3 bg-black border border-zinc-900 rounded-lg text-xs font-mono text-zinc-400 whitespace-pre-wrap leading-relaxed">
                  {jobDescription.trim() || "[No text currently in editor]"}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowSaveModal(false)}
                  className="px-4 py-2 rounded-lg border border-zinc-800 text-xs font-mono text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingCustomJob || !customJobTitle.trim() || !jobDescription.trim()}
                  className="px-5 py-2 rounded-lg bg-white text-black text-xs font-mono font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSavingCustomJob ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                      Saving to Neon DB...
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5 text-black" />
                      Save to Neon DB
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
