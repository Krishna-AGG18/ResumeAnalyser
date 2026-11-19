"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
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
  FileCode, 
  ShieldCheck, 
  Trash2, 
  Save, 
  Clock, 
  ArrowLeftRight, 
  Briefcase, 
  Search, 
  GraduationCap, 
  Code2, 
  Copy, 
  AlertTriangle,
  Lightbulb,
  Zap,
  Wand2,
  MessageSquare,
  HelpCircle,
  Send,
  Printer,
  TrendingUp,
  Download,
  BarChart2,
  Award,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  ChevronDown,
  UserCheck,
  UserPlus,
  GitCompare,
  Columns,
  CheckCheck,
  ListFilter,
  FileCheck
} from "lucide-react";
import { 
  ApiService, 
  AnalysisResponse, 
  ParsedResumeData, 
  JobDescriptionItem,
  BulletOptimizationResponse,
  FullResumeOptimizationResponse,
  ExecutiveCritiqueResponse,
  JobRankItem,
  KNOWN_SKILLS
} from "@/services/api";
import { 
  replaceBulletInResume, 
  extractBulletsFromResume, 
  computeResumeDiff,
  DiffLine,
  ExtractedBullet 
} from "../../utils/resumeOptimizerUtils";
import { useAuth } from "../../context/authContext";
import FiveSignalRadarChart from "./radarChart";
import AuditReportModal from "./auditReportModal";
import AbComparisonModal from "./abComparisonModal";
import ResumeExportModal from "./resumeExportModal";
import CoverLetterModal from "./coverLetterModal";
import MultiJobRankerModal from "./multiJobRankerModal";
import SkillHighlighterView from "./skillHighlighterView";

interface DashboardProps {
  onBackToLanding?: () => void;
}

export default function Dashboard({ onBackToLanding }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"analyzer" | "history" | "builder" | "system" | "help">("analyzer");
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Resume & Job state - clean empty defaults (no hardcoded personal resume prefilled)
  const [resumeText, setResumeText] = useState("");
  const [selectedJobId, setSelectedJobId] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobList, setJobList] = useState<JobDescriptionItem[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [isSavingCustomJob, setIsSavingCustomJob] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [customJobTitle, setCustomJobTitle] = useState("");
  const [customJobRole, setCustomJobRole] = useState("");
  const [showSavedJdMenu, setShowSavedJdMenu] = useState(false);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [parsedData, setParsedData] = useState<ParsedResumeData | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // NVIDIA Nemotron AI State
  const [bulletInput, setBulletInput] = useState("Developed backend APIs using Node.js and Express.");
  const [isOptimizingBullet, setIsOptimizingBullet] = useState(false);
  const [optimizedBulletResult, setOptimizedBulletResult] = useState<BulletOptimizationResponse | null>(null);
  const [copiedBulletIdx, setCopiedBulletIdx] = useState<number | null>(null);
  const [appliedBulletIdx, setAppliedBulletIdx] = useState<number | null>(null);
  const [isGeneratingCritique, setIsGeneratingCritique] = useState(false);
  const [executiveCritique, setExecutiveCritique] = useState<ExecutiveCritiqueResponse | null>(null);

  // Full Resume AI Optimization & In-Place Replacement State
  const [isOptimizingFullResume, setIsOptimizingFullResume] = useState(false);
  const [fullOptimizationResult, setFullOptimizationResult] = useState<FullResumeOptimizationResponse | null>(null);
  const [diffViewMode, setDiffViewMode] = useState<"split" | "unified" | "improvements">("split");
  const [isBulletPickerOpen, setIsBulletPickerOpen] = useState(false);
  const [appliedBulletFeedback, setAppliedBulletFeedback] = useState<{
    lineIndex: number;
    success: boolean;
    isAppended: boolean;
  } | null>(null);

  // ATS PDF Report & A/B Benchmark State
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isAbComparisonOpen, setIsAbComparisonOpen] = useState(false);
  const [baselineAnalysis, setBaselineAnalysis] = useState<AnalysisResponse | null>(null);
  const [optimizedAnalysis, setOptimizedAnalysis] = useState<AnalysisResponse | null>(null);
  const [isBenchmarking, setIsBenchmarking] = useState(false);

  // Resume Export & Multi-Job Ranker State
  const [isExportResumeOpen, setIsExportResumeOpen] = useState(false);
  const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false);
  const [isRankerOpen, setIsRankerOpen] = useState(false);
  const [jobRankings, setJobRankings] = useState<JobRankItem[]>([]);
  const [isRankingJobs, setIsRankingJobs] = useState(false);

  // Neon DB state
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [recentAudits, setRecentAudits] = useState<AnalysisResponse[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);
  const [auditSearchQuery, setAuditSearchQuery] = useState("");
  const [auditFilterTier, setAuditFilterTier] = useState<"all" | "top" | "moderate" | "low">("all");
  const [deletingAuditId, setDeletingAuditId] = useState<string | null>(null);

  // Visual Skill Lens State
  const [isResumeLensActive, setIsResumeLensActive] = useState(false);
  const [isJdLensActive, setIsJdLensActive] = useState(false);

  // Compute active matched, missing, and candidate skills for Visual Skill Lens
  const activeResumeSkills = useMemo(() => {
    if (analysisResult?.matched_skills && analysisResult.matched_skills.length > 0) {
      return analysisResult.matched_skills;
    }
    const rLower = resumeText.toLowerCase();
    const jLower = jobDescription.toLowerCase();
    const rSkills = KNOWN_SKILLS.filter((s) => rLower.includes(s.toLowerCase()));
    if (!jLower.trim()) {
      return rSkills;
    }
    const jSkills = KNOWN_SKILLS.filter((s) => jLower.includes(s.toLowerCase()));
    const matched = jSkills.filter((s) => rSkills.includes(s));
    return matched.length > 0 ? matched : rSkills;
  }, [analysisResult, resumeText, jobDescription]);

  const activeMatchedSkills = useMemo(() => {
    if (analysisResult?.matched_skills && analysisResult.matched_skills.length > 0) {
      return analysisResult.matched_skills;
    }
    const rLower = resumeText.toLowerCase();
    const jLower = jobDescription.toLowerCase();
    const rSkills = KNOWN_SKILLS.filter((s) => rLower.includes(s.toLowerCase()));
    const jSkills = KNOWN_SKILLS.filter((s) => jLower.includes(s.toLowerCase()));
    return jSkills.filter((s) => rSkills.includes(s));
  }, [analysisResult, resumeText, jobDescription]);

  const activeMissingSkills = useMemo(() => {
    if (analysisResult?.missing_skills) {
      return analysisResult.missing_skills;
    }
    const rLower = resumeText.toLowerCase();
    const jLower = jobDescription.toLowerCase();
    const rSkills = KNOWN_SKILLS.filter((s) => rLower.includes(s.toLowerCase()));
    const jSkills = KNOWN_SKILLS.filter((s) => jLower.includes(s.toLowerCase()));
    return jSkills.filter((s) => !rSkills.includes(s));
  }, [analysisResult, resumeText, jobDescription]);

  // Extract all bullets from current resume draft
  const extractedBulletsFromDraft = useMemo(() => {
    return extractBulletsFromResume(resumeText);
  }, [resumeText]);

  // Compute live diff lines between original draft and full optimization
  const resumeDiffLines = useMemo(() => {
    if (!fullOptimizationResult?.optimized_resume_text) return [];
    return computeResumeDiff(resumeText, fullOptimizationResult.optimized_resume_text);
  }, [resumeText, fullOptimizationResult]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Neon Auth Integration
  const { 
    user, 
    isAuthenticated, 
    openSignInModal, 
    openRegisterModal, 
    logout 
  } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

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

  // Re-sync audits and jobs whenever authenticated user changes
  useEffect(() => {
    loadRecentAudits();
    loadJobDescriptions();
  }, [user]);

  const loadJobDescriptions = async () => {
    setIsLoadingJobs(true);
    try {
      const jobs = await ApiService.getJobDescriptions();
      setJobList(jobs);
      // Keep textarea clean by default; user can select any preset or paste custom JD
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

  const handleExportAuditsCsv = () => {
    if (recentAudits.length === 0) {
      alert("No audit records available in database to export.");
      return;
    }

    const headers = [
      "Analysis ID",
      "Overall Score (%)",
      "Tier",
      "Created Date",
      "Skill Match (%)",
      "Semantic Sim (%)",
      "Experience (%)",
      "Keywords (%)",
      "Education (%)",
      "Matched Skills",
      "Missing Skills"
    ];

    const rows = recentAudits.map((a) => [
      `"${a.analysisId}"`,
      a.overall_score,
      `"${getScoreTier(a.overall_score).label}"`,
      `"${a.created_at ? new Date(a.created_at).toLocaleString() : ''}"`,
      Math.round((a.component_scores?.skill_match || 0) * 100),
      Math.round((a.component_scores?.semantic_similarity || 0) * 100),
      Math.round((a.component_scores?.experience_match || 0) * 100),
      Math.round((a.component_scores?.keyword_coverage || 0) * 100),
      Math.round((a.component_scores?.education_match || 0) * 100),
      `"${(a.matched_skills || []).join(', ')}"`,
      `"${(a.missing_skills || []).join(', ')}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `neon_db_ats_audits_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDeleteAudit = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm(`Are you sure you want to delete audit record ${id} from Neon DB?`)) {
      return;
    }
    setDeletingAuditId(id);
    try {
      const success = await ApiService.deleteAnalysis(id);
      if (success) {
        setRecentAudits((prev) => prev.filter((a) => a.analysisId !== id));
        if (analysisResult?.analysisId === id) {
          setAnalysisResult(null);
        }
      }
    } catch (err: any) {
      alert(`Could not delete audit: ${err?.message || "Unknown error"}`);
    } finally {
      setDeletingAuditId(null);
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
    const success = await ApiService.deleteJobDescription(id);
    if (success) {
      setJobList((prev) => prev.filter((j) => j.id !== id));
      if (selectedJobId === id) {
        setSelectedJobId("");
        setJobDescription("");
      }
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
      if (!baselineAnalysis) {
        setBaselineAnalysis(result);
      }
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

  const handleRunBenchmark = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      alert("Please ensure both working resume draft and target job description are provided.");
      return;
    }

    setIsBenchmarking(true);
    try {
      const result = await ApiService.matchResumeAndJob(resumeText, jobDescription);
      setOptimizedAnalysis(result);
      setAnalysisResult(result);
      if (!baselineAnalysis) {
        setBaselineAnalysis(result);
      }
      setIsAbComparisonOpen(true);
      loadRecentAudits();
    } catch (err: any) {
      alert(`Benchmarking failed: ${err?.message || "Could not re-score draft"}`);
    } finally {
      setIsBenchmarking(false);
    }
  };

  const handleRunMultiJobRanking = async () => {
    if (!resumeText.trim()) {
      alert("Please enter, paste, or upload candidate resume text first.");
      return;
    }

    if (jobList.length === 0) {
      alert("No saved job descriptions found in your database. Please add target roles using '+ Save JD' first to rank against.");
      return;
    }

    const uniqueJobs = jobList.map((j) => ({
      id: j.id,
      title: j.title,
      role: j.role,
      raw_text: j.raw_text,
    }));

    setIsRankingJobs(true);
    setIsRankerOpen(true);
    try {
      const res = await ApiService.batchMatchResumeAndJobs(resumeText, uniqueJobs);
      setJobRankings(res.rankings);
    } catch (err: any) {
      alert(`Multi-job evaluation notice: ${err?.message || "Could not complete batch matching"}`);
    } finally {
      setIsRankingJobs(false);
    }
  };

  const handleSelectRankedJob = (job: JobRankItem) => {
    setSelectedJobId(job.jobId);
    setJobDescription(job.raw_text);
    setActiveTab("analyzer");
    setTimeout(() => {
      runAnalysis();
    }, 150);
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

  const handleOptimizeBullet = async () => {
    console.log("🎯 handleOptimizeBullet CALLED with bullet:", bulletInput);
    if (!bulletInput.trim()) {
      alert("Please enter a resume bullet point to optimize.");
      return;
    }
    setIsOptimizingBullet(true);
    try {
      const activeJob = jobList.find((j) => j.id === selectedJobId);
      const targetRole = activeJob?.title || "Senior Software Engineer";
      const missingSkills = analysisResult?.missing_skills || [];
      const res = await ApiService.optimizeBulletPoint(bulletInput.trim(), targetRole, missingSkills);
      console.log("🎯 handleOptimizeBullet FULL RESULT:", JSON.stringify(res));
      setOptimizedBulletResult(res);
    } catch (err: any) {
      console.error("🎯 handleOptimizeBullet ERROR:", err);
      alert(`Optimization notice: ${err?.message || "Could not optimize bullet point"}`);
    } finally {
      setIsOptimizingBullet(false);
    }
  };

  const handleApplyBulletToDraft = (rewrittenText: string, idx: number) => {
    const matchRes = replaceBulletInResume(resumeText, bulletInput, rewrittenText);
    setResumeText(matchRes.updatedText);
    setAppliedBulletIdx(idx);
    setAppliedBulletFeedback({
      lineIndex: matchRes.lineIndex,
      success: matchRes.success,
      isAppended: matchRes.isAppended,
    });
    setTimeout(() => {
      setAppliedBulletIdx(null);
      setAppliedBulletFeedback(null);
    }, 4500);
  };

  const handleOptimizeFullResume = async () => {
    console.log("🎯 handleOptimizeFullResume CALLED with length:", resumeText.length);
    if (!resumeText.trim()) {
      alert("Please ensure your candidate resume text is loaded before running complete optimization.");
      return;
    }
    setIsOptimizingFullResume(true);
    try {
      const activeJob = jobList.find((j) => j.id === selectedJobId);
      const targetRole = activeJob?.title || "Senior Software Engineer";
      const missingSkills = analysisResult?.missing_skills || [];
      const res = await ApiService.optimizeFullResume(resumeText.trim(), targetRole, missingSkills);
      console.log("🎯 handleOptimizeFullResume RESULT received:", !!res);
      setFullOptimizationResult(res);
    } catch (err: any) {
      console.error("🎯 handleOptimizeFullResume ERROR:", err);
      alert(`Full optimization notice: ${err?.message || "Could not optimize resume"}`);
    } finally {
      setIsOptimizingFullResume(false);
    }
  };

  const handleApplyFullOptimizationToDraft = () => {
    if (!fullOptimizationResult?.optimized_resume_text) return;
    setResumeText(fullOptimizationResult.optimized_resume_text);
  };

  const handleCopyBulletText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedBulletIdx(idx);
    setTimeout(() => setCopiedBulletIdx(null), 2000);
  };

  const handleGenerateCritique = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      alert("Please ensure both resume text and job description are provided to generate an executive critique.");
      return;
    }
    setIsGeneratingCritique(true);
    try {
      const res = await ApiService.generateExecutiveCritique(
        resumeText,
        jobDescription,
        analysisResult?.overall_score,
        analysisResult?.matched_skills,
        analysisResult?.missing_skills
      );
      setExecutiveCritique(res);
    } catch (err: any) {
      alert(`Critique notice: ${err?.message || "Could not generate critique"}`);
    } finally {
      setIsGeneratingCritique(false);
    }
  };

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getScoreTier = (score: number) => {
    if (score >= 80) return { label: "High Alignment", sub: "Candidate strongly matches technical prerequisites & core competencies." };
    if (score >= 65) return { label: "Moderate Alignment", sub: "Good technical baseline with specific addressable skill gaps." };
    return { label: "Significant Skill Gap", sub: "Requires key core competencies, architectural depth, or terminology updates." };
  };

  return (
    <div className="h-screen bg-black text-white flex flex-col font-sans selection:bg-white selection:text-black antialiased overflow-hidden">
      
      {/* Top Header Bar */}
      <header className="w-full border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-50 px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className="md:hidden text-zinc-300 hover:text-white p-1 rounded-md hover:bg-zinc-900 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
            </span>
            <div className="flex items-baseline gap-2 items-center ">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white">
                Resume Intelligence
              </span>
              <span className="font-mono text-[10px] tracking-wider px-2 py-0.5 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-300 font-semibold uppercase">
                Console
              </span>
            </div>
          </div>
        </div>

        {/* Cloud Status Badges, Neon Auth & Back Button */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 text-zinc-200 flex items-center gap-2 shadow-inner">
              <Database className="w-3.5 h-3.5 text-white shrink-0" />
              <span className="hidden lg:inline">Neon DB:</span>
              <span className="inline-flex items-center gap-1 font-semibold text-white">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                {backendOnline === true ? "Online" : backendOnline === false ? "Local Fallback" : "Syncing"}
              </span>
            </span>
          </div>

          {/* Neon Auth Profile / Sign In Pill */}
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="px-3 py-1.5 rounded-full border border-zinc-700 bg-zinc-900/90 text-zinc-200 hover:border-zinc-400 hover:text-white transition-all text-xs font-mono flex items-center gap-2 cursor-pointer shadow-sm"
                title={`Signed in as ${user.name} (${user.email})`}
              >
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                <span className="font-semibold text-white max-w-[120px] truncate">{user.name}</span>
                <span className="px-1.5 py-0.2 rounded text-[10px] uppercase font-bold border border-zinc-700 bg-black text-zinc-300 hidden sm:inline">
                  {user.role}
                </span>
                <ChevronDown className="w-3 h-3 text-zinc-400" />
              </button>

              {/* User Dropdown */}
              {isUserMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setIsUserMenuOpen(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-black border border-zinc-800 rounded-2xl shadow-2xl p-3.5 z-50 text-xs font-mono space-y-3 animate-in fade-in-50 duration-150">
                    <div className="border-b border-zinc-800/80 pb-2.5">
                      <div className="font-semibold text-white text-sm">{user.name}</div>
                      <div className="text-[11px] text-zinc-400 truncate mt-0.5">{user.email}</div>
                      <div className="mt-2 inline-flex items-center gap-1.5 text-[10px] text-zinc-300 px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800">
                        <ShieldCheck className="w-3 h-3 text-white" />
                        <span className="capitalize">{user.role} Role</span>
                        <span className="text-zinc-600">·</span>
                        <span className="text-zinc-400">Isolated Neon DB</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-zinc-500 space-y-1">
                      <div>User ID: <span className="text-zinc-400 font-mono">{user.id}</span></div>
                      <div>Status: <span className="text-white font-medium">Session Authenticated</span></div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsUserMenuOpen(false);
                        logout();
                        onBackToLanding?.();
                      }}
                      className="w-full py-2 px-3 rounded-xl border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-300 hover:text-white transition-colors flex items-center justify-between cursor-pointer text-xs"
                    >
                      <span>Sign Out</span>
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={openSignInModal}
                className="px-3 py-1.5 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-400 hover:text-white transition-all text-xs font-mono font-medium flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <LogIn className="w-3 h-3" />
                <span>Sign In</span>
              </button>

              <button
                type="button"
                onClick={openRegisterModal}
                className="px-3 py-1.5 rounded-full bg-white text-black hover:bg-zinc-200 transition-all text-xs font-mono font-semibold hidden sm:inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <UserPlus className="w-3 h-3 text-black" />
                <span>Register</span>
              </button>
            </div>
          )}

          {onBackToLanding && (
            <button
              onClick={onBackToLanding}
              className="px-3.5 py-1.5 rounded-full border border-zinc-700 bg-zinc-900 text-zinc-200 hover:bg-white hover:text-black hover:border-white transition-all text-xs font-mono font-medium flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Landing Page</span>
              <span className="sm:hidden">Exit</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Dashboard Layout - Full Screen Width & Fixed Height Shell */}
      <div className="flex-1 flex flex-col md:flex-row w-full overflow-hidden min-h-0">
        
        {/* Sidebar Navigation - Fixed Left Column with Independent Scroll */}
        <aside className={`
          w-full md:w-64 lg:w-72 border-b md:border-b-0 md:border-r border-zinc-800/80 bg-zinc-950 p-4 shrink-0
          md:h-full md:overflow-y-auto dark-scrollbar flex flex-col justify-between
          ${isMobileNavOpen ? "block" : "hidden md:flex"}
        `}>
          <div className="space-y-1.5">
            <button
              onClick={() => { setActiveTab("analyzer"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "analyzer"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-zinc-300 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Sliders className="w-4 h-4" />
                Live Analyzer
              </span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${activeTab === "analyzer" ? "text-black rotate-90" : "text-zinc-500"}`} />
            </button>

            <button
              onClick={() => { setActiveTab("history"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "history"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-zinc-300 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <History className="w-4 h-4" />
                Neon DB Audits
              </span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                activeTab === "history" ? "bg-black text-white" : "bg-zinc-800 text-zinc-300 font-semibold"
              }`}>
                {recentAudits.length}
              </span>
            </button>

            <button
              onClick={() => { setActiveTab("builder"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "builder"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-zinc-300 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <FileCode className="w-4 h-4" />
                Resume Optimizer
              </span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${activeTab === "builder" ? "text-black rotate-90" : "text-zinc-500"}`} />
            </button>

            <button
              onClick={() => { setActiveTab("system"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "system"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-zinc-300 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Cpu className="w-4 h-4" />
                System & Models
              </span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${activeTab === "system" ? "text-black rotate-90" : "text-zinc-500"}`} />
            </button>

            <button
              onClick={() => { setActiveTab("help"); setIsMobileNavOpen(false); }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "help"
                  ? "bg-white text-black font-bold shadow-md"
                  : "text-zinc-300 hover:text-white hover:bg-zinc-900 border border-transparent hover:border-zinc-800"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <HelpCircle className="w-4 h-4" />
                Guide & Help
              </span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${activeTab === "help" ? "text-black rotate-90" : "text-zinc-500"}`} />
            </button>
          </div>

          {/* Dynamic Analysis Summary / Scoring Metrics Card */}
          <div className="mt-8 p-4 rounded-xl border border-zinc-800 bg-black text-xs font-mono text-zinc-300 space-y-2.5 shadow-sm">
            <div className="text-white font-semibold flex items-center justify-between pb-2 border-b border-zinc-800">
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>{analysisResult ? "Analysis Summary" : "Pipeline Weights"}</span>
              </span>
              {analysisResult ? (
                <span className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Live Data
                </span>
              ) : (
                <span className="text-[10px] text-zinc-500 font-mono">Formula</span>
              )}
            </div>

            {analysisResult ? (
              <div className="space-y-2.5">
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-zinc-400 uppercase tracking-wider">Overall Score</div>
                    <div className="text-2xl font-bold font-mono text-white leading-none mt-0.5">
                      {analysisResult.overall_score}%
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-white text-black uppercase">
                    {getScoreTier(analysisResult.overall_score).label}
                  </span>
                </div>

                <div className="space-y-1.5 text-[11px] text-zinc-300 pt-1">
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Skill Match (35%)</span>
                    <span className="text-white font-semibold font-mono">
                      {Math.round(analysisResult.component_scores.skill_match * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Semantic Vector (25%)</span>
                    <span className="text-white font-semibold font-mono">
                      {Math.round(analysisResult.component_scores.semantic_similarity * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Experience (15%)</span>
                    <span className="text-white font-semibold font-mono">
                      {Math.round(analysisResult.component_scores.experience_match * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Keywords (15%)</span>
                    <span className="text-white font-semibold font-mono">
                      {Math.round(analysisResult.component_scores.keyword_coverage * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-zinc-400">Education (10%)</span>
                    <span className="text-white font-semibold font-mono">
                      {Math.round(analysisResult.component_scores.education_match * 100)}%
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-[10px] text-zinc-400">
                  <span className="text-zinc-300 font-medium truncate">
                    {analysisResult.matched_skills.length} Matched · {analysisResult.missing_skills.length} Gap
                  </span>
                  <button
                    onClick={() => {
                      setActiveTab("analyzer");
                      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
                    }}
                    className="text-white hover:underline cursor-pointer shrink-0 font-medium"
                  >
                    View Report ↓
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="space-y-1.5 text-[11px] text-zinc-300">
                  <div className="flex justify-between">
                    <span>Skill Match (S)</span>
                    <span className="text-white font-semibold font-mono">35%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Semantic Vector (M)</span>
                    <span className="text-white font-semibold font-mono">25%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Experience (E)</span>
                    <span className="text-white font-semibold font-mono">15%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Keywords (K)</span>
                    <span className="text-white font-semibold font-mono">15%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Education (D)</span>
                    <span className="text-white font-semibold font-mono">10%</span>
                  </div>
                </div>
                <div className="text-[10px] text-zinc-400 pt-2 border-t border-zinc-900 leading-normal">
                  Awaiting analysis. Real scores & skill metrics dynamically update here when you run a match or inspect an audit.
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Content View Area - Scrollable Independently */}
        <main className="flex-1 w-full h-full p-4 sm:p-6 lg:p-8 overflow-y-auto dark-scrollbar">
          
          {/* TAB 1: LIVE ANALYZER WORKBENCH */}
          {activeTab === "analyzer" && (
            <div className="space-y-8">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-zinc-800/80">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                      {user ? (user.role === 'recruiter' ? `Recruiter Console · ${user.name}` : `Candidate Evaluation · ${user.name}`) : "Candidate Evaluation"}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-zinc-600" />
                    <span className="text-xs font-mono text-zinc-300">5-Signal Pipeline</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Live Match & Scoring Engine
                  </h2>
                  <p className="mt-1 text-sm text-zinc-300 font-normal">
                    Upload candidate document or test against verified profiles. Compute deep neural vector alignment.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleRunMultiJobRanking}
                    disabled={isRankingJobs || !resumeText.trim()}
                    className="px-3.5 py-2 text-xs font-mono uppercase tracking-wider rounded-xl border border-zinc-700 bg-zinc-900 text-white hover:bg-white hover:text-black hover:border-white transition-all flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                    title="Scan candidate resume against saved jobs to find best role fit"
                  >
                    {isRankingJobs ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Ranking...
                      </>
                    ) : (
                      <>
                        <Award className="w-3.5 h-3.5" />
                        Multi-Job Ranker
                      </>
                    )}
                  </button>

                  {(resumeText || jobDescription) && (
                    <button
                      onClick={() => {
                        setResumeText("");
                        setSelectedJobId("");
                        setJobDescription("");
                        setAnalysisResult(null);
                        setParsedData(null);
                      }}
                      className="px-3.5 py-2 text-xs font-mono uppercase tracking-wider rounded-xl border border-zinc-800 bg-black text-zinc-400 hover:text-white hover:border-zinc-600 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                      title="Clear candidate resume and job inputs"
                    >
                      <X className="w-3.5 h-3.5" />
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* 2-Column Inputs Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Resume Input Panel */}
                <div className="border border-zinc-800 rounded-2xl bg-zinc-950 flex flex-col overflow-hidden shadow-sm">
                  <div className="p-3.5 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                      <FileText className="w-4 h-4 text-white" />
                      Candidate Resume
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline-block font-mono text-[10px] text-zinc-400 border border-zinc-800 px-2 py-0.5 rounded bg-black">
                        PDF · DOCX · TXT
                      </span>

                      <button
                        type="button"
                        onClick={() => setIsResumeLensActive(!isResumeLensActive)}
                        disabled={!resumeText.trim()}
                        className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-40 ${
                          isResumeLensActive
                            ? "bg-white text-black font-bold ring-1 ring-white"
                            : "bg-black border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500"
                        }`}
                        title="Toggle Visual Skill Lens to highlight verified skills"
                      >
                        {isResumeLensActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{isResumeLensActive ? "Raw Text" : "Skill Lens"}</span>
                      </button>

                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1 text-xs font-mono rounded-lg bg-white text-black font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        Upload File
                      </button>
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  {isUploading && (
                    <div className="p-3.5 bg-zinc-900 border-b border-zinc-800 flex items-center gap-2 text-xs font-mono text-zinc-200 animate-pulse">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                      Parsing document with PyMuPDF & section classifier...
                    </div>
                  )}

                  <div className="p-3.5 flex-1 flex flex-col">
                    {isResumeLensActive ? (
                      <SkillHighlighterView
                        text={resumeText}
                        matchedSkills={activeResumeSkills}
                        role="resume"
                        onSwitchToEdit={() => setIsResumeLensActive(false)}
                        minHeight="300px"
                      />
                    ) : (
                      <>
                        <textarea
                          value={resumeText}
                          onChange={(e) => setResumeText(e.target.value)}
                          placeholder="Paste candidate resume text or click 'Upload File' above (.pdf, .docx, .txt)..."
                          className="w-full flex-1 min-h-[300px] bg-black border border-zinc-800/90 rounded-xl p-3.5 text-xs sm:text-sm font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white resize-y leading-relaxed"
                        />
                        <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-zinc-900 text-xs font-mono text-zinc-400">
                          <span>{resumeText.split(/\s+/).filter(Boolean).length} Words · {resumeText.length} Chars</span>
                          {resumeText && (
                            <button
                              type="button"
                              onClick={() => setResumeText("")}
                              className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                              title="Clear candidate resume text"
                            >
                              <X className="w-3.5 h-3.5" />
                              Clear Text
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Target Job Panel */}
                <div className="border border-zinc-800 rounded-2xl bg-zinc-950 flex flex-col overflow-hidden shadow-sm">
                  <div className="p-3.5 bg-zinc-900/80 border-b border-zinc-800 flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-white" />
                      Target Job Description
                    </span>
                    
                    <div className="flex items-center gap-2">
                      {/* Skill Lens Toggle */}
                      <button
                        type="button"
                        onClick={() => setIsJdLensActive(!isJdLensActive)}
                        disabled={!jobDescription.trim()}
                        className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-40 ${
                          isJdLensActive
                            ? "bg-white text-black font-bold ring-1 ring-white"
                            : "bg-black border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500"
                        }`}
                        title="Toggle Visual Skill Lens to highlight matched skills & missing gaps"
                      >
                        {isJdLensActive ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{isJdLensActive ? "Raw Text" : "Skill Lens"}</span>
                      </button>

                      {/* Saved Roles Dropdown (Only if user has saved custom JDs in DB) */}
                      {jobList.length > 0 && (
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setShowSavedJdMenu(!showSavedJdMenu)}
                            className="px-2.5 py-1 text-xs font-mono rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-200 hover:text-white hover:bg-zinc-800 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                            title="Select a saved job description from your database"
                          >
                            <Database className="w-3.5 h-3.5 text-zinc-400" />
                            <span>Saved Roles ({jobList.length}) ▾</span>
                          </button>

                          {showSavedJdMenu && (
                            <>
                              <div
                                className="fixed inset-0 z-30"
                                onClick={() => setShowSavedJdMenu(false)}
                              />
                              <div className="absolute right-0 mt-1.5 w-72 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl z-40 p-2 space-y-1 max-h-64 overflow-y-auto">
                                <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-semibold border-b border-zinc-800/80 pb-1 flex items-center justify-between">
                                  <span>Saved Roles ({jobList.length})</span>
                                  <span className="text-zinc-500">Neon DB</span>
                                </div>
                                {jobList.map((job) => (
                                  <div
                                    key={job.id}
                                    className={`flex items-center justify-between p-1.5 rounded-lg transition-colors group cursor-pointer ${
                                      selectedJobId === job.id ? "bg-white text-black font-medium" : "hover:bg-zinc-900 text-zinc-200"
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => {
                                        handleJobPresetChange(job.id);
                                        setShowSavedJdMenu(false);
                                      }}
                                      className="flex-1 text-left px-1 min-w-0 cursor-pointer"
                                    >
                                      <div className={`text-xs truncate ${selectedJobId === job.id ? "text-black font-semibold" : "text-white"}`}>{job.title}</div>
                                      <div className={`text-[10px] truncate font-mono ${selectedJobId === job.id ? "text-zinc-700" : "text-zinc-400"}`}>{job.role}</div>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteCustomJob(e, job.id);
                                      }}
                                      className={`p-1.5 rounded transition-colors cursor-pointer ${
                                        selectedJobId === job.id
                                          ? "text-zinc-600 hover:text-red-600 hover:bg-zinc-200"
                                          : "text-zinc-500 hover:text-red-400 hover:bg-zinc-800"
                                      }`}
                                      title={`Delete "${job.title}" from DB`}
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      )}

                      {/* Save JD to DB */}
                      <button
                        onClick={() => {
                          if (!jobDescription.trim()) {
                            alert("Please enter a job description in the textarea first.");
                            return;
                          }
                          setShowSaveModal(true);
                        }}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-white text-black font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                        title="Save current text as new JD in Neon DB"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Save JD
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col">
                    {isJdLensActive ? (
                      <SkillHighlighterView
                        text={jobDescription}
                        matchedSkills={activeMatchedSkills}
                        missingSkills={activeMissingSkills}
                        role="job"
                        onInjectSkill={handleInjectSkill}
                        onSwitchToEdit={() => setIsJdLensActive(false)}
                        minHeight="300px"
                      />
                    ) : (
                      <>
                        <textarea
                          value={jobDescription}
                          onChange={(e) => {
                            setJobDescription(e.target.value);
                            setSelectedJobId("custom");
                          }}
                          placeholder="Enter or paste target job description requirements here...

• Paste custom role requirements and click '+ Save JD' above to save to your database.
• Selected saved roles will populate requirements automatically."
                          className="w-full flex-1 min-h-[300px] bg-black border border-zinc-800/90 rounded-xl p-3.5 text-xs sm:text-sm font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white resize-y leading-relaxed"
                        />
                        <div className="flex justify-between items-center mt-2.5 pt-2 border-t border-zinc-900 text-xs font-mono text-zinc-400">
                          <span>{jobDescription.split(/\s+/).filter(Boolean).length} Words · {jobDescription.length} Chars</span>
                          <div className="flex items-center gap-3">
                            {jobDescription && (
                              <button
                                type="button"
                                onClick={() => {
                                  setJobDescription("");
                                  setSelectedJobId("");
                                }}
                                className="text-xs text-zinc-400 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
                                title="Clear target job text"
                              >
                                <X className="w-3.5 h-3.5" />
                                Clear Text
                              </button>
                            )}
                            {selectedJobId && selectedJobId !== "custom" && jobList.some((j) => j.id === selectedJobId) && (
                              <button
                                onClick={(e) => handleDeleteCustomJob(e, selectedJobId)}
                                className="text-xs text-zinc-400 hover:text-red-400 flex items-center gap-1 cursor-pointer transition-colors"
                                title="Delete currently selected JD from Neon DB"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete from DB
                              </button>
                            )}
                            {jobDescription.trim().length > 10 && !jobList.some((j) => j.id === selectedJobId) && (
                              <button
                                onClick={() => setShowSaveModal(true)}
                                className="text-xs text-white hover:underline flex items-center gap-1 cursor-pointer font-medium"
                              >
                                <Save className="w-3.5 h-3.5" />
                                Save as New JD
                              </button>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

              </div>

              {/* Action Trigger Bar */}
              <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-3 text-xs font-mono text-zinc-300">
                  <div className="w-8 h-8 rounded-lg border border-zinc-800 bg-black flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">SBERT Vector Pipeline</div>
                    <div className="text-zinc-400 text-[11px]">Computes 384-d cosine similarity and stores report in Neon DB.</div>
                  </div>
                </div>

                <button
                  onClick={runAnalysis}
                  disabled={isAnalyzing}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg disabled:opacity-50"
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
                  <div className="p-6 sm:p-8 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 block">
                          Compatibility Score
                        </span>
                        {baselineAnalysis && optimizedAnalysis && (
                          <button
                            type="button"
                            onClick={() => setIsAbComparisonOpen(true)}
                            className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-zinc-700 bg-black text-white hover:border-white transition-colors flex items-center gap-1 cursor-pointer font-bold shadow-sm"
                            title="Inspect differential A/B benchmark gain"
                          >
                            <TrendingUp className="w-3 h-3 text-white" />
                            A/B Delta: {optimizedAnalysis.overall_score - baselineAnalysis.overall_score > 0 
                              ? `+${optimizedAnalysis.overall_score - baselineAnalysis.overall_score}%` 
                              : `${optimizedAnalysis.overall_score - baselineAnalysis.overall_score}%`}
                          </button>
                        )}
                      </div>

                      <div className="flex items-baseline gap-3">
                        <span className="text-6xl sm:text-7xl font-bold font-mono tracking-tight text-white">
                          {analysisResult.overall_score}%
                        </span>
                        <span className="px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider font-bold bg-white text-black shadow-sm">
                          {getScoreTier(analysisResult.overall_score).label}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-zinc-300 max-w-xl font-normal leading-relaxed">
                        {getScoreTier(analysisResult.overall_score).sub}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5 min-w-[260px] w-full md:w-auto">
                      {/* One-Click ATS PDF Report Button */}
                      <button
                        type="button"
                        onClick={() => setIsReportModalOpen(true)}
                        className="w-full px-4 py-2.5 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                        title="Open print-ready ATS Executive Audit Report for 1-click vector PDF saving"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Print / Export PDF Report</span>
                      </button>

                      {/* AI Tailored Cover Letter Button */}
                      <button
                        id="open-cover-letter-btn"
                        type="button"
                        onClick={() => setIsCoverLetterOpen(true)}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-700 bg-zinc-900 text-white text-xs font-mono font-bold hover:bg-white hover:text-black hover:border-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                        title="Generate bespoke 1-page Cover Letter tailored to this job and your detected skill gaps"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Generate Cover Letter</span>
                      </button>

                      <div className="p-3.5 rounded-xl border border-zinc-800 bg-black text-xs font-mono text-zinc-300 space-y-2">
                        <div className="flex justify-between items-center border-b border-zinc-800 pb-1.5">
                          <span className="text-zinc-400">Record ID:</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-white font-semibold truncate max-w-[120px]">{analysisResult.analysisId}</span>
                            <button
                              onClick={() => handleCopyId(analysisResult.analysisId)}
                              className="text-zinc-500 hover:text-white p-0.5"
                              title="Copy ID"
                            >
                              {copiedId === analysisResult.analysisId ? <Check className="w-3 h-3 text-white" /> : <Copy className="w-3 h-3" />}
                            </button>
                          </div>
                        </div>
                        <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                          <span className="text-zinc-400">Database:</span>
                          <span className="text-white font-medium flex items-center gap-1">
                            <Database className="w-3 h-3 text-white" />
                            Neon Cloud
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Vector Model:</span>
                          <span className="text-white font-medium">384-dim SBERT</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 5 Component Signal Breakdown & Interactive Radar Mesh */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold flex items-center gap-2">
                        <Sliders className="w-3.5 h-3.5 text-white" />
                        5-Signal Explainable Breakdown & Vector Topology
                      </h3>
                      <span className="text-[10px] font-mono text-zinc-500 hidden sm:inline-block">
                        Radar Topology + Component Gauges
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                      
                      {/* Left: Interactive 5-Signal SVG Radar Chart */}
                      <div className="lg:col-span-5 flex flex-col">
                        <FiveSignalRadarChart 
                          scores={analysisResult.component_scores} 
                          overallScore={analysisResult.overall_score} 
                        />
                      </div>

                      {/* Right: 5 Component Cards */}
                      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        
                        {/* Skill Match */}
                        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between shadow-sm">
                          <div>
                            <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-2">
                              <span className="flex items-center gap-1.5 text-white font-medium">
                                <Code2 className="w-3.5 h-3.5" />
                                Skill Match
                              </span>
                              <span className="border border-zinc-800 px-1.5 py-0.5 rounded bg-black text-[10px] text-zinc-300">Weight: 35%</span>
                            </div>
                            <div className="text-2xl font-bold text-white font-mono">
                              {Math.round(analysisResult.component_scores.skill_match * 100)}%
                            </div>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                            <div className="h-full bg-white rounded-full transition-all" style={{ width: `${analysisResult.component_scores.skill_match * 100}%` }} />
                          </div>
                        </div>

                        {/* Semantic Similarity */}
                        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between shadow-sm">
                          <div>
                            <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-2">
                              <span className="flex items-center gap-1.5 text-white font-medium">
                                <Sparkles className="w-3.5 h-3.5" />
                                Semantic Vector
                              </span>
                              <span className="border border-zinc-800 px-1.5 py-0.5 rounded bg-black text-[10px] text-zinc-300">Weight: 25%</span>
                            </div>
                            <div className="text-2xl font-bold text-white font-mono">
                              {Math.round(analysisResult.component_scores.semantic_similarity * 100)}%
                            </div>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                            <div className="h-full bg-white rounded-full transition-all" style={{ width: `${analysisResult.component_scores.semantic_similarity * 100}%` }} />
                          </div>
                        </div>

                        {/* Experience Match */}
                        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between shadow-sm">
                          <div>
                            <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-2">
                              <span className="flex items-center gap-1.5 text-white font-medium">
                                <Briefcase className="w-3.5 h-3.5" />
                                Experience
                              </span>
                              <span className="border border-zinc-800 px-1.5 py-0.5 rounded bg-black text-[10px] text-zinc-300">Weight: 15%</span>
                            </div>
                            <div className="text-2xl font-bold text-white font-mono">
                              {Math.round(analysisResult.component_scores.experience_match * 100)}%
                            </div>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                            <div className="h-full bg-zinc-300 rounded-full transition-all" style={{ width: `${analysisResult.component_scores.experience_match * 100}%` }} />
                          </div>
                        </div>

                        {/* Keywords */}
                        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between shadow-sm">
                          <div>
                            <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-2">
                              <span className="flex items-center gap-1.5 text-white font-medium">
                                <Search className="w-3.5 h-3.5" />
                                Keywords
                              </span>
                              <span className="border border-zinc-800 px-1.5 py-0.5 rounded bg-black text-[10px] text-zinc-300">Weight: 15%</span>
                            </div>
                            <div className="text-2xl font-bold text-white font-mono">
                              {Math.round(analysisResult.component_scores.keyword_coverage * 100)}%
                            </div>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                            <div className="h-full bg-zinc-300 rounded-full transition-all" style={{ width: `${analysisResult.component_scores.keyword_coverage * 100}%` }} />
                          </div>
                        </div>

                        {/* Education (Spans 2 columns on sm screens) */}
                        <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between shadow-sm sm:col-span-2">
                          <div>
                            <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-2">
                              <span className="flex items-center gap-1.5 text-white font-medium">
                                <GraduationCap className="w-3.5 h-3.5" />
                                Education Credentials
                              </span>
                              <span className="border border-zinc-800 px-1.5 py-0.5 rounded bg-black text-[10px] text-zinc-300">Weight: 10%</span>
                            </div>
                            <div className="text-2xl font-bold text-white font-mono">
                              {Math.round(analysisResult.component_scores.education_match * 100)}%
                            </div>
                          </div>
                          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                            <div className="h-full bg-zinc-300 rounded-full transition-all" style={{ width: `${analysisResult.component_scores.education_match * 100}%` }} />
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>

                  {/* 3-Zone Skill Matrix */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Matched */}
                    <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm">
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
                        <span className="text-xs font-mono uppercase text-white font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-white" />
                          Matched Skills ({analysisResult.matched_skills.length})
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.matched_skills.map((s) => (
                          <span key={s} className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-xs font-mono text-white flex items-center gap-1.5 font-medium shadow-sm">
                            <Check className="w-3 h-3 text-white" />
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing */}
                    <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm">
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
                        <span className="text-xs font-mono uppercase text-white font-semibold flex items-center gap-1.5">
                          <AlertTriangle className="w-4 h-4 text-white" />
                          Missing Skills ({analysisResult.missing_skills.length})
                        </span>
                        <span className="text-[10px] font-mono text-zinc-400">Click to add</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {analysisResult.missing_skills.length > 0 ? (
                          analysisResult.missing_skills.map((s) => (
                            <button
                              key={s}
                              onClick={() => handleInjectSkill(s)}
                              title="Click to insert into resume"
                              className="px-2.5 py-1 rounded-lg bg-black border border-zinc-800 hover:border-white text-xs font-mono text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                            >
                              <Plus className="w-3 h-3 text-zinc-400" />
                              {s}
                            </button>
                          ))
                        ) : (
                          <span className="text-xs text-white font-mono font-medium">✓ No gaps detected!</span>
                        )}
                      </div>
                    </div>

                    {/* Related */}
                    <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm">
                      <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
                        <span className="text-xs font-mono uppercase text-white font-semibold flex items-center gap-1.5">
                          <ArrowLeftRight className="w-4 h-4 text-white" />
                          Related Affinities
                        </span>
                      </div>
                      <div className="space-y-2">
                        {analysisResult.related_skills.length > 0 ? (
                          analysisResult.related_skills.map((r, i) => (
                            <div key={i} className="p-2.5 rounded-xl bg-black border border-zinc-800 text-xs font-mono flex justify-between items-center">
                              <span className="truncate text-zinc-300 font-medium">{r.required_skill} ↔ {r.evidence_found}</span>
                              <span className="text-[10px] text-white font-bold px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-700">
                                {Math.round(r.similarity_score * 100)}%
                              </span>
                            </div>
                          ))
                        ) : (
                          <span className="text-xs text-zinc-400 italic">No indirect affinities needed.</span>
                        )}
                      </div>
                    </div>

                  </div>

                  {/* Recommendations */}
                  <div className="p-5 sm:p-6 rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-zinc-800/80 mb-3.5">
                      <h4 className="text-xs font-mono uppercase text-white font-semibold flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                        Actionable Recommendations ({analysisResult.recommendations.length})
                      </h4>
                      <button
                        type="button"
                        onClick={() => setActiveTab("builder")}
                        className="text-xs font-mono text-zinc-300 hover:text-white flex items-center gap-1.5 cursor-pointer self-start sm:self-auto transition-colors"
                      >
                        <Wand2 className="w-3.5 h-3.5 text-white" />
                        Fix in Resume Optimizer →
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {analysisResult.recommendations.map((rec, i) => (
                        <div key={i} className="p-3.5 rounded-xl border border-zinc-800 bg-black text-xs sm:text-sm font-normal text-zinc-200 flex items-start gap-3">
                          <span className="font-mono text-xs text-zinc-400 font-bold mt-0.5 border border-zinc-800 px-1.5 py-0.5 rounded bg-zinc-900 shrink-0">
                            0{i + 1}
                          </span>
                          <span className="leading-relaxed">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* NVIDIA Nemotron AI Executive Verdict & Technical Interview Prep */}
                  <div className="p-6 sm:p-7 rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                            Autonomous Recruiter Verdict
                          </span>
                          <span className="w-1 h-1 rounded-full bg-zinc-600" />
                          <span className="text-[10px] font-mono text-zinc-300">OpenRouter AI Gateway</span>
                        </div>
                        <h4 className="text-base sm:text-lg font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2.5">
                          <Zap className="w-5 h-5 fill-white text-white" />
                          NVIDIA Nemotron Executive Verdict & Interview Prep
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono border border-zinc-700 px-2.5 py-1 rounded-full bg-black text-zinc-300 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          nvidia/nemotron-3.5-lightning
                        </span>
                      </div>
                    </div>

                    {!executiveCritique ? (
                      <div className="p-6 rounded-xl border border-dashed border-zinc-800 bg-black text-center space-y-4">
                        <div className="max-w-xl mx-auto space-y-2">
                          <p className="text-xs sm:text-sm text-zinc-300 font-normal leading-relaxed">
                            Run deep qualitative reasoning with NVIDIA Nemotron to generate an executive hiring verdict, analyze candidate vulnerabilities against this specific JD, and generate targeted interview questions.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleGenerateCritique}
                          disabled={isGeneratingCritique}
                          className="px-6 py-2.5 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-md"
                        >
                          {isGeneratingCritique ? (
                            <>
                              <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                              Evaluating Profile with Nemotron 3.5...
                            </>
                          ) : (
                            <>
                              <Zap className="w-3.5 h-3.5 fill-black text-black" />
                              Generate Nemotron Executive Verdict & Interview Prep
                            </>
                          )}
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {/* Verdict Card */}
                        <div className="p-5 rounded-xl border border-zinc-800 bg-black space-y-3">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                              Executive Hiring Verdict
                            </span>
                            <span className="self-start sm:self-auto text-xs font-mono font-bold px-3 py-1 rounded-full bg-white text-black uppercase tracking-wider shadow-sm">
                              {executiveCritique.verdict}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-mono text-zinc-200 leading-relaxed">
                            {executiveCritique.verdict_summary}
                          </p>
                        </div>

                        {/* Strengths & Vulnerabilities 2-Column */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Strengths */}
                          <div className="p-4 sm:p-5 rounded-xl border border-zinc-800 bg-black space-y-3">
                            <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-white" />
                              Top Competitive Strengths
                            </span>
                            <div className="space-y-2">
                              {executiveCritique.top_strengths.map((str, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs font-mono text-zinc-200 leading-relaxed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-white mt-1.5 shrink-0" />
                                  <span>{str}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Vulnerabilities */}
                          <div className="p-4 sm:p-5 rounded-xl border border-zinc-800 bg-black space-y-3">
                            <span className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold flex items-center gap-2">
                              <AlertTriangle className="w-4 h-4 text-zinc-400" />
                              Critical Profile Gaps & Risks
                            </span>
                            <div className="space-y-2">
                              {executiveCritique.critical_vulnerabilities.map((vuln, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs font-mono text-zinc-300 leading-relaxed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mt-1.5 shrink-0" />
                                  <span>{vuln}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Targeted Interview Questions */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                            <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                              <MessageSquare className="w-4 h-4 text-white" />
                              Targeted Technical & Architectural Interview Questions
                            </span>
                            <button
                              type="button"
                              onClick={handleGenerateCritique}
                              disabled={isGeneratingCritique}
                              className="text-[11px] font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                            >
                              <RefreshCw className={`w-3 h-3 ${isGeneratingCritique ? "animate-spin" : ""}`} />
                              Re-Evaluate
                            </button>
                          </div>

                          <div className="space-y-3">
                            {executiveCritique.interview_questions.map((q, idx) => (
                              <div
                                key={idx}
                                className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-2.5"
                              >
                                <div className="flex items-start gap-2.5">
                                  <span className="font-mono text-xs text-white font-bold px-2 py-0.5 rounded bg-zinc-800 border border-zinc-700 shrink-0 mt-0.5">
                                    Q0{idx + 1}
                                  </span>
                                  <h5 className="text-xs sm:text-sm font-mono font-medium text-white leading-relaxed">
                                    {q.question}
                                  </h5>
                                </div>

                                <div className="pl-9 space-y-2 text-xs font-mono">
                                  <div className="p-2.5 rounded-lg bg-black border border-zinc-800/80 text-zinc-400">
                                    <span className="text-white font-semibold block mb-0.5 text-[10px] uppercase tracking-wider">
                                      Recruiter's Rationale:
                                    </span>
                                    {q.rationale}
                                  </div>

                                  <div className="p-2.5 rounded-lg bg-black border border-zinc-800/80 text-zinc-300">
                                    <span className="text-white font-semibold block mb-0.5 text-[10px] uppercase tracking-wider">
                                      What Top Candidates Articulate:
                                    </span>
                                    {q.ideal_answer_points}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: NEON DB AUDIT HISTORY */}
          {activeTab === "history" && (() => {
            const topCount = recentAudits.filter((a) => a.overall_score >= 80).length;
            const moderateCount = recentAudits.filter((a) => a.overall_score >= 60 && a.overall_score < 80).length;
            const lowCount = recentAudits.filter((a) => a.overall_score < 60).length;

            const filteredAudits = recentAudits.filter((audit) => {
              // Tier filter
              if (auditFilterTier === "top" && audit.overall_score < 80) return false;
              if (auditFilterTier === "moderate" && (audit.overall_score < 60 || audit.overall_score >= 80)) return false;
              if (auditFilterTier === "low" && audit.overall_score >= 60) return false;

              // Search query filter
              if (auditSearchQuery.trim()) {
                const q = auditSearchQuery.toLowerCase();
                const idMatch = audit.analysisId?.toLowerCase().includes(q);
                const matchedSkills = (audit.matched_skills || []).some((s) => s.toLowerCase().includes(q));
                const missingSkills = (audit.missing_skills || []).some((s) => s.toLowerCase().includes(q));
                const dateMatch = audit.created_at && new Date(audit.created_at).toLocaleString().toLowerCase().includes(q);
                return idMatch || matchedSkills || missingSkills || dateMatch;
              }
              return true;
            });

            return (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800/80">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                        Cloud Persistence
                      </span>
                      <span className="w-1 h-1 rounded-full bg-zinc-600" />
                      <span className="text-xs font-mono text-zinc-300">Neon PostgreSQL</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
                      <Database className="w-7 h-7 text-white" />
                      Neon DB Audit Logs ({recentAudits.length})
                    </h2>
                    <p className="mt-1 text-sm text-zinc-300 font-normal">
                      Complete historical candidate match logs persisted directly in cloud PostgreSQL database.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleExportAuditsCsv}
                      disabled={recentAudits.length === 0}
                      className="px-3.5 py-2 rounded-xl border border-zinc-700 bg-zinc-900 text-xs font-mono uppercase tracking-wider text-white hover:bg-white hover:text-black hover:border-white transition-all flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                      title="Export all database records to a structured CSV spreadsheet"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </button>

                    <button
                      onClick={loadRecentAudits}
                      disabled={isLoadingHistory}
                      className="px-3.5 py-2 rounded-xl border border-zinc-700 bg-zinc-900 text-xs font-mono uppercase tracking-wider text-white hover:bg-zinc-800 hover:border-zinc-500 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                      title="Reload audits from Neon DB"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingHistory ? "animate-spin" : ""}`} />
                      <span>Refresh</span>
                    </button>
                  </div>
                </div>

                {/* Auth Session Context Card */}
                <div className="p-4 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-white shrink-0">
                      <ShieldCheck className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      {isAuthenticated && user ? (
                        <>
                          <div className="text-white font-semibold flex items-center gap-2">
                            <span>Private Audits for {user.name}</span>
                            <span className="px-1.5 py-0.2 rounded text-[10px] uppercase font-bold border border-zinc-700 bg-black text-zinc-300">
                              {user.role}
                            </span>
                          </div>
                          <div className="text-zinc-500 text-[11px] mt-0.5">
                            Authenticated as {user.email} · Multi-tenant records securely isolated in Neon DB.
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-white font-semibold flex items-center gap-2">
                            <span>Guest Browsing Session</span>
                            <span className="px-1.5 py-0.2 rounded text-[10px] uppercase font-bold border border-zinc-700 bg-zinc-900 text-zinc-400">
                              Unauthenticated
                            </span>
                          </div>
                          <div className="text-zinc-400 text-[11px] mt-0.5">
                            Evaluations in this session are temporary. Sign in with Neon Auth to isolate and save your evaluation records to your personal account.
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {!isAuthenticated && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={openSignInModal}
                        className="px-3.5 py-1.5 rounded-xl border border-zinc-700 bg-zinc-900 hover:border-white text-white transition-all text-xs cursor-pointer shadow-sm flex items-center gap-1.5"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>Sign In</span>
                      </button>
                      <button
                        type="button"
                        onClick={openRegisterModal}
                        className="px-3.5 py-1.5 rounded-xl bg-white text-black hover:bg-zinc-200 transition-all font-semibold text-xs cursor-pointer shadow-sm flex items-center gap-1.5"
                      >
                        <UserPlus className="w-3.5 h-3.5 text-black" />
                        <span>Create Account</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Search & Tier Filter Bar */}
                <div className="p-4 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 shadow-sm">
                  {/* Search Input */}
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={auditSearchQuery}
                      onChange={(e) => setAuditSearchQuery(e.target.value)}
                      placeholder="Search audits by ID, skills (e.g. React, Docker), or date..."
                      className="w-full bg-black border border-zinc-800 rounded-xl pl-10 pr-9 py-2 text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                    />
                    {auditSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setAuditSearchQuery("")}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Filter Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setAuditFilterTier("all")}
                      className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        auditFilterTier === "all"
                          ? "bg-white text-black font-bold shadow-sm"
                          : "bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                      }`}
                    >
                      All ({recentAudits.length})
                    </button>

                    <button
                      type="button"
                      onClick={() => setAuditFilterTier("top")}
                      className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        auditFilterTier === "top"
                          ? "bg-white text-black font-bold shadow-sm"
                          : "bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                      }`}
                    >
                      Top Fit ≥80% ({topCount})
                    </button>

                    <button
                      type="button"
                      onClick={() => setAuditFilterTier("moderate")}
                      className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        auditFilterTier === "moderate"
                          ? "bg-white text-black font-bold shadow-sm"
                          : "bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                      }`}
                    >
                      60-79% ({moderateCount})
                    </button>

                    <button
                      type="button"
                      onClick={() => setAuditFilterTier("low")}
                      className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                        auditFilterTier === "low"
                          ? "bg-white text-black font-bold shadow-sm"
                          : "bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                      }`}
                    >
                      &lt;60% ({lowCount})
                    </button>
                  </div>
                </div>

                {/* Audit Cards List */}
                {filteredAudits.length > 0 ? (
                  <div className="border border-zinc-800 rounded-2xl bg-zinc-950 overflow-hidden divide-y divide-zinc-800/80 shadow-sm">
                    {filteredAudits.map((audit) => (
                      <div
                        key={audit.analysisId}
                        className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-900/40 transition-colors"
                      >
                        <div className="space-y-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold font-mono text-white">
                              {audit.overall_score}%
                            </span>
                            <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white text-black uppercase">
                              {getScoreTier(audit.overall_score).label}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
                            <span className="flex items-center gap-1 text-zinc-300">
                              <Clock className="w-3.5 h-3.5 text-zinc-500" />
                              {audit.created_at ? new Date(audit.created_at).toLocaleString() : "Just now"}
                            </span>
                            <span>·</span>
                            <span>
                              ID: <span className="text-zinc-300">{audit.analysisId}</span>
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-xs font-mono pt-1">
                            <span className="text-zinc-300 flex items-center gap-1 font-medium">
                              <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                              {audit.matched_skills?.length || 0} Matched
                            </span>
                            <span className="text-zinc-500">|</span>
                            <span className="text-zinc-300 flex items-center gap-1 font-medium">
                              <AlertTriangle className="w-3.5 h-3.5 text-zinc-400" />
                              {audit.missing_skills?.length || 0} Missing
                            </span>
                            {audit.matched_skills && audit.matched_skills.length > 0 && (
                              <span className="text-[11px] text-zinc-500 truncate max-w-sm hidden md:inline">
                                ({audit.matched_skills.slice(0, 4).join(", ")})
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                          <button
                            onClick={() => {
                              setAnalysisResult(audit);
                              setActiveTab("analyzer");
                            }}
                            className="px-4 py-2 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                            title="Inspect full 5-signal breakdown and recommendations"
                          >
                            <span>Inspect</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleDeleteAudit(e, audit.analysisId)}
                            disabled={deletingAuditId === audit.analysisId}
                            className="p-2 rounded-xl border border-zinc-800 bg-black text-zinc-400 hover:text-red-400 hover:border-red-900/50 transition-colors cursor-pointer"
                            title="Delete this audit record permanently from Neon DB"
                          >
                            {deletingAuditId === audit.analysisId ? (
                              <RefreshCw className="w-3.5 h-3.5 animate-spin text-red-400" />
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center border border-zinc-800 rounded-2xl bg-zinc-950 text-zinc-400 font-mono text-xs space-y-3">
                    <div>
                      {auditSearchQuery || auditFilterTier !== "all"
                        ? `No audit logs matched your query "${auditSearchQuery}" or tier filter.`
                        : "No audits found in database. Run a match in the Live Analyzer tab."}
                    </div>
                    {(auditSearchQuery || auditFilterTier !== "all") && (
                      <button
                        type="button"
                        onClick={() => {
                          setAuditSearchQuery("");
                          setAuditFilterTier("all");
                        }}
                        className="px-4 py-1.5 rounded-lg border border-zinc-800 bg-black text-white hover:border-white transition-colors cursor-pointer"
                      >
                        Reset Search & Filters
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          {/* TAB 3: RESUME OPTIMIZER & BUILDER */}
          {activeTab === "builder" && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-zinc-800/80">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                    Document Refinement
                  </span>
                  <span className="w-1 h-1 rounded-full bg-zinc-600" />
                  <span className="text-xs font-mono text-zinc-300">ATS Standards</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
                  <FileCode className="w-7 h-7 text-white" />
                  Resume Refinement Sandbox
                </h2>
                <p className="mt-1 text-sm text-zinc-300 font-normal">
                  Fine-tune bullet points and inject missing role keywords before re-submitting to the matching engine.
                </p>
              </div>

              {/* 1. Complete Resume AI Optimization & ATS Alignment */}
              <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-bold">
                      <Sparkles className="w-4 h-4 text-black" />
                    </div>
                    <div>
                      <h3 className="font-mono text-sm uppercase tracking-wider text-white font-bold flex items-center gap-2">
                        Complete Resume AI Optimization Engine
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-400">
                        End-to-End Google XYZ Transformation · Quantified Metrics · Target Skill Alignment
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      id="optimize-full-resume-btn"
                      type="button"
                      onClick={handleOptimizeFullResume}
                      disabled={isOptimizingFullResume || !resumeText.trim()}
                      className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-md"
                      title="Run end-to-end AI optimization across all sections of your resume"
                    >
                      {isOptimizingFullResume ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                          Transforming Entire Resume...
                        </>
                      ) : (
                        <>
                          <Zap className="w-3.5 h-3.5 fill-black text-black" />
                          Optimize Complete Resume
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* If optimization result exists */}
                {fullOptimizationResult && (
                  <div className="space-y-4 pt-1">
                    {/* Metrics Banner */}
                    <div className="p-4 rounded-xl border border-zinc-800 bg-black flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono uppercase tracking-wider text-white font-bold">
                            Optimization Analysis Ready
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white text-black">
                            +{fullOptimizationResult.estimated_score_boost}% Projected Match Gain
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 font-mono">
                          {fullOptimizationResult.summary_of_changes?.length || 0} major structural and keyword improvements identified.
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleApplyFullOptimizationToDraft}
                          className="px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                          title="Replace live working draft with the AI optimized version"
                        >
                          <CheckCheck className="w-3.5 h-3.5 text-black" />
                          Accept All & Replace Draft
                        </button>
                        <button
                          type="button"
                          onClick={handleRunBenchmark}
                          className="px-3.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-xs font-mono font-semibold hover:bg-zinc-800 transition-all flex items-center gap-1.5 cursor-pointer"
                          title="Run A/B benchmark against target JD to measure actual score increase"
                        >
                          <TrendingUp className="w-3.5 h-3.5 text-white" />
                          A/B Benchmark
                        </button>
                      </div>
                    </div>

                    {/* Summary of Changes List */}
                    {fullOptimizationResult.summary_of_changes && fullOptimizationResult.summary_of_changes.length > 0 && (
                      <div className="p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/30 space-y-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 font-semibold flex items-center gap-1.5">
                          <FileCheck className="w-3.5 h-3.5 text-white" />
                          Summary of Applied Enhancements:
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono text-zinc-300">
                          {fullOptimizationResult.summary_of_changes.map((change, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <span className="text-white shrink-0">•</span>
                              <span>{change}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Diff Mode Navigation */}
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-2 pt-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold flex items-center gap-1.5">
                        <GitCompare className="w-3.5 h-3.5 text-white" />
                        Comparison & Diff Analysis
                      </span>

                      <div className="inline-flex rounded-lg border border-zinc-800 bg-black p-0.5 text-xs font-mono">
                        <button
                          type="button"
                          onClick={() => setDiffViewMode('split')}
                          className={`px-3 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                            diffViewMode === 'split' ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <Columns className="w-3 h-3" />
                          Side-by-Side
                        </button>
                        <button
                          type="button"
                          onClick={() => setDiffViewMode('unified')}
                          className={`px-3 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                            diffViewMode === 'unified' ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <GitCompare className="w-3 h-3" />
                          Unified Diff
                        </button>
                        <button
                          type="button"
                          onClick={() => setDiffViewMode('improvements')}
                          className={`px-3 py-1 rounded-md transition-colors cursor-pointer flex items-center gap-1 ${
                            diffViewMode === 'improvements' ? 'bg-zinc-800 text-white font-bold' : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <ListFilter className="w-3 h-3" />
                          Key Improvements ({fullOptimizationResult.key_improvements?.length || 0})
                        </button>
                      </div>
                    </div>

                    {/* Diff Content View */}
                    {diffViewMode === 'split' && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl border border-zinc-800 bg-black flex flex-col space-y-2">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                            Original Draft
                          </span>
                          <pre className="text-xs font-mono text-zinc-400 whitespace-pre-wrap overflow-y-auto max-h-[420px] dark-scrollbar leading-relaxed">
                            {resumeText}
                          </pre>
                        </div>
                        <div className="p-4 rounded-xl border border-zinc-700 bg-zinc-950 flex flex-col space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-white" />
                              AI-Optimized Draft (Google XYZ)
                            </span>
                            <button
                              type="button"
                              onClick={handleApplyFullOptimizationToDraft}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-black font-bold hover:bg-zinc-200 transition-colors cursor-pointer"
                            >
                              Apply to Live Draft
                            </button>
                          </div>
                          <pre className="text-xs font-mono text-zinc-100 whitespace-pre-wrap overflow-y-auto max-h-[420px] dark-scrollbar leading-relaxed">
                            {fullOptimizationResult.optimized_resume_text}
                          </pre>
                        </div>
                      </div>
                    )}

                    {diffViewMode === 'unified' && (
                      <div className="p-4 rounded-xl border border-zinc-800 bg-black max-h-[420px] overflow-y-auto dark-scrollbar space-y-1 font-mono text-xs">
                        {resumeDiffLines.map((line, idx) => (
                          <div
                            key={idx}
                            className={`flex items-start gap-2 px-2 py-0.5 rounded ${
                              line.type === 'added'
                                ? 'bg-zinc-800/80 text-white font-medium border-l-2 border-white'
                                : line.type === 'removed'
                                ? 'bg-zinc-900/40 text-zinc-500 line-through'
                                : line.type === 'modified'
                                ? 'bg-zinc-800/40 text-zinc-200'
                                : 'text-zinc-400'
                            }`}
                          >
                            <span className="w-7 text-[10px] text-zinc-500 text-right select-none shrink-0">
                              {line.lineNumber.modified || line.lineNumber.original || ''}
                            </span>
                            <span className="w-3 text-center text-zinc-500 select-none shrink-0">
                              {line.type === 'added' ? '+' : line.type === 'removed' ? '-' : ' '}
                            </span>
                            <span className="whitespace-pre-wrap break-all leading-relaxed">
                              {line.modifiedText ?? line.originalText}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {diffViewMode === 'improvements' && (
                      <div className="space-y-3 max-h-[420px] overflow-y-auto dark-scrollbar">
                        {fullOptimizationResult.key_improvements?.map((imp, idx) => (
                          <div key={idx} className="p-3.5 rounded-xl border border-zinc-800 bg-black space-y-2 text-xs font-mono">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-zinc-800 text-white">
                                {imp.section}
                              </span>
                              <span className="text-[10px] text-zinc-400">{imp.reason}</span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                              <div className="p-2.5 rounded-lg border border-zinc-800/80 bg-zinc-950 text-zinc-400">
                                <div className="text-[10px] uppercase text-zinc-500 mb-1">Before:</div>
                                <div className="line-through">{imp.before}</div>
                              </div>
                              <div className="p-2.5 rounded-lg border border-zinc-700 bg-zinc-900/60 text-white">
                                <div className="text-[10px] uppercase text-white font-bold mb-1">After (Google XYZ):</div>
                                <div>{imp.after}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* 2. Interactive NVIDIA Nemotron Bullet Optimizer */}
              <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-bold">
                      <Zap className="w-4 h-4 fill-black" />
                    </div>
                    <div>
                      <h3 className="font-mono text-sm uppercase tracking-wider text-white font-bold flex items-center gap-2">
                        NVIDIA Nemotron Bullet Improviser
                      </h3>
                      <span className="text-[11px] font-mono text-zinc-400">
                        Google XYZ Standard: Accomplished [X] as measured by [Y], by doing [Z]
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono border border-zinc-700 px-2.5 py-1 rounded-full bg-black text-zinc-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      nvidia/nemotron-3.5-lightning
                    </span>
                  </div>
                </div>

                {/* Input Area */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold flex items-center gap-1.5">
                      <Wand2 className="w-3.5 h-3.5 text-white" />
                      Weak or Passive Bullet Point to Improvise
                    </label>
                    <div className="flex items-center gap-2">
                      {extractedBulletsFromDraft.length > 0 && (
                        <button
                          id="pick-bullet-from-draft-btn"
                          type="button"
                          onClick={() => setIsBulletPickerOpen(!isBulletPickerOpen)}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-200 hover:text-white hover:border-zinc-500 transition-colors cursor-pointer flex items-center gap-1"
                        >
                          <ListFilter className="w-3 h-3" />
                          {isBulletPickerOpen ? "Hide Draft Bullets" : `Pick from Draft (${extractedBulletsFromDraft.length})`}
                        </button>
                      )}
                      {jobList.find((j) => j.id === selectedJobId) && (
                        <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline-block">
                          Target Role: <span className="text-white font-medium">{jobList.find((j) => j.id === selectedJobId)?.title}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Collapsible Bullet Picker Drawer */}
                  {isBulletPickerOpen && extractedBulletsFromDraft.length > 0 && (
                    <div id="draft-bullet-drawer" className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/80 space-y-2 max-h-56 overflow-y-auto dark-scrollbar">
                      <div className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider font-semibold">
                        Select a bullet point from your draft to populate and target for in-place replacement:
                      </div>
                      <div className="space-y-1.5">
                        {extractedBulletsFromDraft.map((b, i) => (
                          <button
                            key={i}
                            data-bullet-drawer-btn={i}
                            type="button"
                            onClick={() => {
                              setBulletInput(b.cleanedText);
                              setIsBulletPickerOpen(false);
                            }}
                            className="w-full text-left p-2 rounded-lg border border-zinc-800 bg-black hover:border-zinc-600 hover:bg-zinc-950 transition-colors cursor-pointer flex items-start gap-2 text-xs font-mono text-zinc-300 hover:text-white"
                          >
                            <span className="text-[10px] font-mono text-zinc-500 shrink-0 mt-0.5">L{b.lineIndex} [{b.section}]</span>
                            <span className="truncate flex-1">{b.cleanedText}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <textarea
                    value={bulletInput}
                    onChange={(e) => setBulletInput(e.target.value)}
                    placeholder="Enter a passive bullet point (e.g. 'Developed backend APIs using Node.js and Express.')..."
                    className="w-full min-h-[90px] bg-black border border-zinc-800 rounded-xl p-3.5 text-xs sm:text-sm font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white leading-relaxed resize-y"
                  />

                  {/* Preset Quick Chips */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">Presets:</span>
                    {[
                      "Developed backend APIs using Node.js and Express.",
                      "Built frontend user interface using React and Tailwind CSS.",
                      "Managed database schemas and wrote SQL optimization queries.",
                      "Deployed containerized microservices to cloud environments."
                    ].map((sample, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setBulletInput(sample)}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg border border-zinc-800 bg-black text-zinc-400 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer truncate max-w-[280px]"
                        title={sample}
                      >
                        {sample}
                      </button>
                    ))}
                  </div>

                  {/* Gap Injectors from Active Analysis */}
                  {analysisResult?.missing_skills && analysisResult.missing_skills.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1.5 border-t border-zinc-900">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                        Inject Gaps into Bullet:
                      </span>
                      {analysisResult.missing_skills.slice(0, 5).map((skill, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            if (!bulletInput.toLowerCase().includes(skill.toLowerCase())) {
                              setBulletInput((prev) => `${prev.trim().replace(/\.$/, "")} leveraging ${skill}.`);
                            }
                          }}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md border border-zinc-800 bg-zinc-900 text-zinc-300 hover:text-white hover:border-white transition-colors cursor-pointer flex items-center gap-1"
                          title={`Inject ${skill} into the bullet point`}
                        >
                          <Plus className="w-3 h-3 text-zinc-400" />
                          {skill}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Primary Trigger Button */}
                  <div className="pt-2 flex justify-end">
                    <button
                      id="transform-bullet-btn"
                      type="button"
                      onClick={handleOptimizeBullet}
                      disabled={isOptimizingBullet || !bulletInput.trim()}
                      className="px-6 py-2.5 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-md"
                    >
                      {isOptimizingBullet ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-black" />
                          Transforming with Nemotron 3.5...
                        </>
                      ) : (
                        <>
                          <Zap className="w-3.5 h-3.5 fill-black text-black" />
                          Transform with Nemotron (Google XYZ)
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Nemotron Results */}
                {optimizedBulletResult && (
                  <div className="pt-4 border-t border-zinc-800/80 space-y-4">
                    {/* Critique banner */}
                    {optimizedBulletResult.critique && (
                      <div className="p-4 rounded-xl border border-zinc-800 bg-black flex items-start gap-3">
                        <Lightbulb className="w-4 h-4 text-white shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-white font-semibold">
                            Nemotron AI Critique
                          </span>
                          <p className="text-xs text-zinc-300 font-mono leading-relaxed">
                            {optimizedBulletResult.critique}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* 3 Variations */}
                    <div className="space-y-3">
                      <div className="text-xs font-mono uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-white" />
                        Google XYZ Variations ({optimizedBulletResult.variations.length})
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        {optimizedBulletResult.variations.map((v, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 transition-all space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 rounded bg-white text-black">
                                {v.focus}
                              </span>

                              {v.metrics_highlight && (
                                <span className="text-[10px] font-mono text-zinc-300 border border-zinc-800 px-2 py-0.5 rounded bg-black">
                                  KPI: <span className="text-white font-medium">{v.metrics_highlight}</span>
                                </span>
                              )}
                            </div>

                            <p className="text-xs sm:text-sm font-mono text-white leading-relaxed">
                              &quot;{v.rewritten}&quot;
                            </p>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-zinc-800/60">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[10px] font-mono text-zinc-400">Injected:</span>
                                {v.keywords_injected && v.keywords_injected.length > 0 ? (
                                  v.keywords_injected.map((kw, k) => (
                                    <span
                                      key={k}
                                      className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black border border-zinc-800 text-zinc-300"
                                    >
                                      {kw}
                                    </span>
                                  ))
                                ) : (
                                  <span className="text-[10px] font-mono text-zinc-500">None</span>
                                )}
                              </div>

                              <div className="flex items-center gap-2 self-end sm:self-auto">
                                <button
                                  type="button"
                                  onClick={() => handleCopyBulletText(v.rewritten, idx)}
                                  className="px-3 py-1.5 rounded-lg border border-zinc-800 bg-black text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors flex items-center gap-1.5 cursor-pointer"
                                >
                                  {copiedBulletIdx === idx ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-white" />
                                      Copied
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      Copy
                                    </>
                                  )}
                                </button>

                                <button
                                  id={idx === 0 ? "apply-bullet-btn-0" : undefined}
                                  type="button"
                                  onClick={() => handleApplyBulletToDraft(v.rewritten, idx)}
                                  className="px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                                  title="Replace this bullet point in-place at its original position in your draft"
                                >
                                  {appliedBulletIdx === idx ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-black" />
                                      {appliedBulletFeedback ? (
                                        appliedBulletFeedback.isAppended ? (
                                          "Appended to End"
                                        ) : (
                                          `Replaced L${appliedBulletFeedback.lineIndex} In-Place!`
                                        )
                                      ) : (
                                        "Applied to Draft!"
                                      )}
                                    </>
                                  ) : (
                                    <>
                                      <Plus className="w-3.5 h-3.5" />
                                      Apply to Draft
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* In-Place Replacement Toast / Banner */}
                      {appliedBulletFeedback && (
                        <div className="p-3.5 rounded-xl border border-zinc-700 bg-zinc-900 text-xs font-mono text-white flex items-center gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                          <span>
                            {appliedBulletFeedback.isAppended
                              ? "Bullet point appended cleanly to the end of your resume draft."
                              : `Successfully replaced original bullet in-place at Line ${appliedBulletFeedback.lineIndex} with original bullet formatting preserved!`}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Direct Editor */}
              <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 shadow-sm space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-zinc-800">
                  <span className="font-mono text-xs uppercase tracking-wider text-white font-semibold flex items-center gap-2">
                    <FileText className="w-4 h-4 text-white" />
                    Live Working Draft
                  </span>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono text-zinc-400 hidden sm:inline-block">
                      {resumeText.split(/\s+/).filter(Boolean).length} Words · {resumeText.length} Chars
                    </span>

                    <button
                      type="button"
                      onClick={handleRunBenchmark}
                      disabled={isBenchmarking || !resumeText.trim() || !jobDescription.trim()}
                      className="px-3.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-xs font-mono font-semibold hover:bg-zinc-800 hover:border-zinc-500 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                      title="Re-analyze this draft against the target JD and compare differential ATS gain against your initial baseline"
                    >
                      {isBenchmarking ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                          Benchmarking...
                        </>
                      ) : (
                        <>
                          <TrendingUp className="w-3.5 h-3.5 text-white" />
                          A/B Benchmark Draft
                        </>
                      )}
                    </button>

                    <button
                      id="export-resume-btn"
                      type="button"
                      onClick={() => setIsExportResumeOpen(true)}
                      disabled={!resumeText.trim()}
                      className="px-3.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-xs font-mono font-semibold hover:bg-white hover:text-black hover:border-white transition-all flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                      title="Download optimized resume in .txt, .md or print as standard ATS single-column PDF"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export Resume</span>
                    </button>

                    <button
                      id="export-cover-letter-btn"
                      type="button"
                      onClick={() => setIsCoverLetterOpen(true)}
                      disabled={!resumeText.trim()}
                      className="px-3.5 py-1.5 rounded-lg border border-zinc-700 bg-zinc-900 text-white text-xs font-mono font-semibold hover:bg-white hover:text-black hover:border-white transition-all flex items-center gap-1.5 cursor-pointer shadow-sm disabled:opacity-50"
                      title="Generate tailored cover letter addressing job requirements and skill gaps"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Cover Letter</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("analyzer");
                        setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
                      }}
                      className="px-4 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-colors cursor-pointer"
                    >
                      Send to Analyzer →
                    </button>
                  </div>
                </div>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  placeholder="Your live working draft appears here once loaded or pasted in the Live Analyzer... Edit bullet points directly or run Nemotron AI optimizations."
                  className="w-full min-h-[350px] bg-black border border-zinc-800/90 rounded-xl p-4 text-xs font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white leading-relaxed resize-y"
                />
              </div>
            </div>
          )}

          {/* TAB 4: SYSTEM METRICS & ARCHITECTURE */}
          {activeTab === "system" && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-zinc-800/80">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                    Infrastructure & Models
                  </span>
                  <span className="w-1 h-1 rounded-full bg-zinc-600" />
                  <span className="text-xs font-mono text-zinc-300">System Topology</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
                  <Cpu className="w-7 h-7 text-white" />
                  System Metrics & Pipeline Details
                </h2>
                <p className="mt-1 text-sm text-zinc-300 font-normal">
                  Active infrastructure nodes, database connection, and SBERT model specifications.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Database Node */}
                <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-3.5 font-mono text-xs shadow-sm">
                  <div className="text-white font-semibold pb-2.5 border-b border-zinc-800 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-white" />
                      Neon Cloud PostgreSQL
                    </span>
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Region:</span>
                    <span className="text-white font-medium">AWS us-east-2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Driver:</span>
                    <span className="text-white font-medium">@neondatabase/serverless</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Tables:</span>
                    <span className="text-white font-medium">resumes, job_descriptions, analyses</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Status:</span>
                    <span className="text-white font-bold">Active & Synced</span>
                  </div>
                </div>

                {/* NLP Node */}
                <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-3.5 font-mono text-xs shadow-sm">
                  <div className="text-white font-semibold pb-2.5 border-b border-zinc-800 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-white" />
                      Python NLP Microservice
                    </span>
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Engine:</span>
                    <span className="text-white font-medium">FastAPI + PyMuPDF</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Embeddings:</span>
                    <span className="text-white font-medium">SBERT (all-MiniLM-L6-v2)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Dimensions:</span>
                    <span className="text-white font-medium">384-dimensional dense vectors</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Fallback:</span>
                    <span className="text-white font-medium">Deterministic Cosine Similarity</span>
                  </div>
                </div>

                {/* NVIDIA Nemotron LLM Node */}
                <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-3.5 font-mono text-xs shadow-sm col-span-1 md:col-span-2">
                  <div className="text-white font-semibold pb-2.5 border-b border-zinc-800 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Zap className="w-4 h-4 fill-white text-white" />
                      NVIDIA Nemotron LLM Engine
                    </span>
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Model:</span>
                      <span className="text-white font-medium">nvidia/nemotron-3.5-lightning</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Gateway:</span>
                      <span className="text-white font-medium">OpenRouter API</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Context Window:</span>
                      <span className="text-white font-medium">262,144 tokens</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Functions:</span>
                      <span className="text-white font-medium">Google XYZ Rewriter + Executive Verdict</span>
                    </div>
                    <div className="flex justify-between sm:col-span-2 pt-1 border-t border-zinc-900">
                      <span className="text-zinc-400">Authentication:</span>
                      <span className="text-white font-bold">Verified & Active via OPENROUTER_API_KEY</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 5: SYSTEM GUIDE & KNOWLEDGE BASE */}
          {activeTab === "help" && (
            <div className="space-y-6">
              
              {/* Header */}
              <div className="pb-6 border-b border-zinc-800/80">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                    Documentation & Guides
                  </span>
                  <span className="w-1 h-1 rounded-full bg-zinc-600" />
                  <span className="text-xs font-mono text-zinc-300">Feature Reference</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2.5">
                  <HelpCircle className="w-7 h-7 text-white" />
                  System Guide & Architecture FAQ
                </h2>
                <p className="mt-1 text-sm text-zinc-300 font-normal">
                  Everything you need to know about the 5-signal pipeline, real NVIDIA Nemotron LLM reasoning, and ATS resume refinement.
                </p>
              </div>

              {/* 4 Feature Cards Grid */}
              <div className="grid grid-cols-1 gap-6">

                {/* 1. 5-Signal Pipeline & Recommendations */}
                <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <h3 className="text-sm sm:text-base font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-white" />
                      1. Are Tab 1 Recommendations Generated by AI?
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                      Deterministic NLP
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed">
                    <p>
                      The <strong className="text-white">Actionable Recommendations</strong> on Tab 1 are produced by our <strong className="text-white">5-Signal Deterministic NLP Engine</strong>. It systematically scans your resume against the job description across 5 mathematical signals:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 pt-1">
                      <div className="p-3 rounded-xl border border-zinc-800 bg-black">
                        <span className="text-white font-bold block text-sm mb-1">35%</span>
                        <span className="text-zinc-400 text-[11px] block font-semibold">Skill Match</span>
                        <span className="text-zinc-500 text-[10px]">Exact & canonical tech ontology</span>
                      </div>
                      <div className="p-3 rounded-xl border border-zinc-800 bg-black">
                        <span className="text-white font-bold block text-sm mb-1">25%</span>
                        <span className="text-zinc-400 text-[11px] block font-semibold">SBERT Semantic</span>
                        <span className="text-zinc-500 text-[10px]">384D neural sentence vectors</span>
                      </div>
                      <div className="p-3 rounded-xl border border-zinc-800 bg-black">
                        <span className="text-white font-bold block text-sm mb-1">15%</span>
                        <span className="text-zinc-400 text-[11px] block font-semibold">Experience</span>
                        <span className="text-zinc-500 text-[10px]">Years & title seniority levels</span>
                      </div>
                      <div className="p-3 rounded-xl border border-zinc-800 bg-black">
                        <span className="text-white font-bold block text-sm mb-1">15%</span>
                        <span className="text-zinc-400 text-[11px] block font-semibold">Keywords</span>
                        <span className="text-zinc-500 text-[10px]">Jaccard terminology density</span>
                      </div>
                      <div className="p-3 rounded-xl border border-zinc-800 bg-black">
                        <span className="text-white font-bold block text-sm mb-1">10%</span>
                        <span className="text-zinc-400 text-[11px] block font-semibold">Education</span>
                        <span className="text-zinc-500 text-[10px]">Degree & technical prerequisites</span>
                      </div>
                    </div>

                    <p className="text-zinc-400 pt-1 text-xs">
                      When this engine finishes, it delivers algorithmic advice highlighting precisely which technical skills are missing and whether your terminology density satisfies ATS filters.
                    </p>
                  </div>
                </div>

                {/* 2. Autonomous Recruiter Verdict (Real LLM) */}
                <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <h3 className="text-sm sm:text-base font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                      <Zap className="w-4 h-4 fill-white text-white" />
                      2. Does the Autonomous Verdict Analyze Both Resume & JD?
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white text-black font-bold">
                      Real LLM · NVIDIA Nemotron 3.5
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed">
                    <p>
                      <strong className="text-white">YES, 100%!</strong> The <strong className="text-white">NVIDIA Nemotron Executive Verdict</strong> is an actual Generative AI LLM (<code className="text-zinc-200">nvidia/nemotron-3.5-lightning</code> via OpenRouter) that receives <strong className="text-white">BOTH</strong> the candidate&apos;s full resume text AND the target job description simultaneously.
                    </p>

                    <div className="p-4 rounded-xl border border-zinc-800 bg-black space-y-2">
                      <span className="text-white font-bold text-xs uppercase tracking-wider block">
                        What NVIDIA Nemotron Analyzes:
                      </span>
                      <ul className="list-disc pl-5 space-y-1.5 text-xs text-zinc-300">
                        <li>
                          <strong className="text-white">Executive Hiring Verdict:</strong> Evaluates candidate fitment like a senior engineering manager (e.g., <em>Strong Technical Alignment · Fast-Track Candidate</em> vs. <em>Significant Gap Risk</em>).
                        </li>
                        <li>
                          <strong className="text-white">Top 3 Competitive Strengths:</strong> Identifies where the candidate excels specifically for this job description.
                        </li>
                        <li>
                          <strong className="text-white">Critical Profile Gaps & Risks:</strong> Uncovers red flags, missing production experience, or unaddressed architectural patterns.
                        </li>
                        <li>
                          <strong className="text-white">Targeted Interview Questions (Q01 – Q03):</strong> Formulates challenging technical questions tailored to test candidate vulnerabilities, along with the recruiter&apos;s rationale and benchmark answers expected from top candidates.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 3. Resume Optimizer & Google XYZ Formula */}
                <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <h3 className="text-sm sm:text-base font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                      <FileCode className="w-4 h-4 text-white" />
                      3. How Does the Resume Optimizer (Google XYZ) Work?
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                      Interactive Sandbox
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed">
                    <p>
                      In <strong className="text-white">Tab 3 (Resume Optimizer)</strong>, we provide a live sandbox powered by NVIDIA Nemotron to rewrite weak resume bullet points using Google&apos;s celebrated standard:
                    </p>

                    <div className="p-4 rounded-xl border border-zinc-800 bg-black text-center font-mono text-xs sm:text-sm text-white">
                      &quot;Accomplished <span className="underline font-bold text-white">[X]</span> as measured by <span className="underline font-bold text-white">[Y]</span>, by doing <span className="underline font-bold text-white">[Z]</span>&quot;
                    </div>

                    <div className="space-y-2 pt-1 text-xs">
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center shrink-0 font-bold">1</span>
                        <span><strong>Input or pick a bullet point:</strong> Type any passive duty (e.g. <em>&quot;Developed backend APIs using Node.js and Express&quot;</em>).</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center shrink-0 font-bold">2</span>
                        <span><strong>Inject Missing Skills:</strong> Click the gap chips (e.g. <em>FastAPI [+]</em>, <em>Docker [+]</em>) to naturally incorporate unaddressed skills.</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center shrink-0 font-bold">3</span>
                        <span><strong>Transform:</strong> Nemotron generates 3 distinct production variations (Performance & Latency, Scale & Architecture, Full Delivery) with metrics and critique.</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center shrink-0 font-bold">4</span>
                        <span><strong>Apply to Draft:</strong> Click <em>&quot;Apply to Draft&quot;</em> to inject or replace the achievement in your live working resume draft below.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Suggesting Points to Improve */}
                <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-950 space-y-4 shadow-sm">
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <h3 className="text-sm sm:text-base font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-white" />
                      4. Are We Suggesting Which Points Need to Be Improved?
                    </h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300">
                      Closed-Loop Optimization
                    </span>
                  </div>

                  <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300 leading-relaxed">
                    <p>
                      <strong className="text-white">Yes, the system highlights weak points across 3 complementary layers:</strong>
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                      <div className="p-4 rounded-xl border border-zinc-800 bg-black space-y-1.5">
                        <span className="text-white font-bold text-xs uppercase tracking-wider block">
                          A. Missing Skills Flags
                        </span>
                        <p className="text-[11px] text-zinc-400 leading-relaxed">
                          Tab 1 explicitly marks technologies found in the job description that your resume completely ignores.
                        </p>
                      </div>

                      <div className="p-4 rounded-xl border border-zinc-800 bg-black space-y-1.5">
                        <span className="text-white font-bold text-xs uppercase tracking-wider block">
                          B. Profile Vulnerabilities
                        </span>
                        <p className="text-[11px] text-zinc-400 leading-relaxed">
                          NVIDIA Nemotron identifies qualitative weaknesses (e.g. passive phrasing, absence of scale benchmarks, or lack of cloud deployment proof).
                        </p>
                      </div>

                      <div className="p-4 rounded-xl border border-zinc-800 bg-black space-y-1.5">
                        <span className="text-white font-bold text-xs uppercase tracking-wider block">
                          C. 1-Click Fix Pathway
                        </span>
                        <p className="text-[11px] text-zinc-400 leading-relaxed">
                          Clicking <em>&quot;Fix in Resume Optimizer →&quot;</em> carries your target role and missing skills directly into the sandbox for instant refinement.
                        </p>
                      </div>
                    </div>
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
                className="text-zinc-400 hover:text-white p-1 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveCustomJob} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-1.5 font-semibold">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={customJobTitle}
                  onChange={(e) => setCustomJobTitle(e.target.value)}
                  placeholder="e.g. Senior Backend Engineer (Node / Go)"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-1.5 font-semibold">
                  Role Subtitle / Focus (Optional)
                </label>
                <input
                  type="text"
                  value={customJobRole}
                  onChange={(e) => setCustomJobRole(e.target.value)}
                  placeholder="e.g. Distributed Systems · Cloud Alignment"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-300 mb-1.5 font-semibold">
                  Job Description Text Preview
                </label>
                <div className="max-h-32 overflow-y-auto p-3.5 bg-black border border-zinc-900 rounded-xl text-xs font-mono text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {jobDescription.trim() || "[No text currently in editor]"}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowSaveModal(false)}
                  className="px-4 py-2 rounded-xl border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:bg-zinc-900 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingCustomJob || !customJobTitle.trim() || !jobDescription.trim()}
                  className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-mono font-bold hover:bg-zinc-200 transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-sm"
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

      {/* ATS PDF Audit Report Modal */}
      {analysisResult && (
        <AuditReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          analysis={analysisResult}
          critique={executiveCritique}
          targetRole={
            jobList.find((j) => j.id === selectedJobId)?.title || 
            "Target Role Benchmark"
          }
          candidateName={(parsedData as any)?.personal_info?.name || resumeText.split(/\r?\n/).find((l) => l.trim().length > 0) || "Evaluated Candidate Profile"}
        />
      )}

      {/* A/B Performance Benchmark Comparison Modal */}
      {baselineAnalysis && (optimizedAnalysis || analysisResult) && (
        <AbComparisonModal
          isOpen={isAbComparisonOpen}
          onClose={() => setIsAbComparisonOpen(false)}
          baseline={baselineAnalysis}
          optimized={optimizedAnalysis || analysisResult!}
          onApplyOptimizedToDraft={() => {
            setActiveTab("analyzer");
            setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
          }}
        />
      )}

      {/* ATS Resume Document Export & PDF Modal */}
      <ResumeExportModal
        isOpen={isExportResumeOpen}
        onClose={() => setIsExportResumeOpen(false)}
        resumeText={resumeText}
        candidateName={(parsedData as any)?.personal_info?.name || resumeText.split(/\r?\n/).find((l) => l.trim().length > 0) || "Evaluated Candidate Profile"}
        targetRole={
          jobList.find((j) => j.id === selectedJobId)?.title || 
          "Target Role Benchmark"
        }
      />

      {/* AI Tailored Cover Letter Modal */}
      <CoverLetterModal
        isOpen={isCoverLetterOpen}
        onClose={() => setIsCoverLetterOpen(false)}
        resumeText={resumeText}
        jobDescription={jobDescription}
        targetRole={
          jobList.find((j) => j.id === selectedJobId)?.title || 
          "Target Role Benchmark"
        }
        candidateName={(parsedData as any)?.personal_info?.name || resumeText.split(/\r?\n/).find((l) => l.trim().length > 0) || "Evaluated Candidate Profile"}
        matchedSkills={analysisResult?.matched_skills || []}
        missingSkills={analysisResult?.missing_skills || []}
      />

      {/* Multi-Job Fit Ranker Leaderboard Modal */}
      <MultiJobRankerModal
        isOpen={isRankerOpen}
        onClose={() => setIsRankerOpen(false)}
        rankings={jobRankings}
        isLoading={isRankingJobs}
        onSelectJob={handleSelectRankedJob}
      />

    </div>
  );
}
