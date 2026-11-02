"use client";

import React, { useMemo, useState } from "react";
import { 
  Check, 
  Plus, 
  Edit3, 
  Eye, 
  Info, 
  Sparkles, 
  Search,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

interface SkillHighlighterViewProps {
  text: string;
  matchedSkills: string[];
  missingSkills?: string[];
  role: "resume" | "job";
  onInjectSkill?: (skill: string) => void;
  onSwitchToEdit: () => void;
  minHeight?: string;
}

interface TextSegment {
  text: string;
  isMatch: boolean;
  isMissing: boolean;
  skillName?: string;
}

export default function SkillHighlighterView({
  text,
  matchedSkills = [],
  missingSkills = [],
  role,
  onInjectSkill,
  onSwitchToEdit,
  minHeight = "300px"
}: SkillHighlighterViewProps) {
  const [injectedNotice, setInjectedNotice] = useState<string | null>(null);
  const [filterKeyword, setFilterKeyword] = useState("");

  // Build sorted list of skills (longer phrases first to prevent partial word shadowing)
  const sortedMatched = useMemo(() => {
    return [...new Set(matchedSkills.filter(Boolean))].sort((a, b) => b.length - a.length);
  }, [matchedSkills]);

  const sortedMissing = useMemo(() => {
    return [...new Set((missingSkills || []).filter(Boolean))].sort((a, b) => b.length - a.length);
  }, [missingSkills]);

  // Handle skill click injection with animated feedback
  const handleSkillClick = (skill: string) => {
    if (onInjectSkill) {
      onInjectSkill(skill);
      setInjectedNotice(skill);
      setTimeout(() => setInjectedNotice(null), 2500);
    }
  };

  // Helper to escape regex special characters
  const escapeRegExp = (str: string) => {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };

  // Tokenize the raw text into plain strings and skill badges
  const segments = useMemo(() => {
    if (!text) return [];

    // Combine all skills to search for
    const allSkillsMap = new Map<string, { isMatch: boolean; isMissing: boolean; canonical: string }>();

    const registerSkillVariant = (variant: string, canonical: string, isMatch: boolean, isMissing: boolean) => {
      const lower = variant.toLowerCase().trim();
      if (!lower) return;
      if (!allSkillsMap.has(lower)) {
        allSkillsMap.set(lower, { isMatch, isMissing, canonical });
      }
    };

    sortedMatched.forEach((s) => {
      registerSkillVariant(s, s, true, false);
      const lower = s.toLowerCase();
      if (lower === 'react' || lower === 'react.js' || lower === 'reactjs') {
        registerSkillVariant('React.js', s, true, false);
        registerSkillVariant('ReactJS', s, true, false);
        registerSkillVariant('React', s, true, false);
      } else if (lower === 'node' || lower === 'node.js' || lower === 'nodejs') {
        registerSkillVariant('Node.js', s, true, false);
        registerSkillVariant('NodeJS', s, true, false);
      } else if (lower === 'express' || lower === 'express.js' || lower === 'expressjs') {
        registerSkillVariant('Express.js', s, true, false);
        registerSkillVariant('ExpressJS', s, true, false);
      } else if (lower === 'next' || lower === 'next.js' || lower === 'nextjs') {
        registerSkillVariant('Next.js', s, true, false);
        registerSkillVariant('NextJS', s, true, false);
      } else if (lower === 'vue' || lower === 'vue.js' || lower === 'vuejs') {
        registerSkillVariant('Vue.js', s, true, false);
        registerSkillVariant('VueJS', s, true, false);
      } else if (lower === 'rest api' || lower === 'restful apis' || lower === 'rest apis') {
        registerSkillVariant('RESTful APIs', s, true, false);
        registerSkillVariant('REST APIs', s, true, false);
        registerSkillVariant('REST API', s, true, false);
      }
    });

    if (role === "job") {
      sortedMissing.forEach((s) => {
        registerSkillVariant(s, s, false, true);
        const lower = s.toLowerCase();
        if (lower === 'react' || lower === 'react.js' || lower === 'reactjs') {
          registerSkillVariant('React.js', s, false, true);
          registerSkillVariant('ReactJS', s, false, true);
          registerSkillVariant('React', s, false, true);
        } else if (lower === 'node' || lower === 'node.js' || lower === 'nodejs') {
          registerSkillVariant('Node.js', s, false, true);
          registerSkillVariant('NodeJS', s, false, true);
        } else if (lower === 'express' || lower === 'express.js' || lower === 'expressjs') {
          registerSkillVariant('Express.js', s, false, true);
          registerSkillVariant('ExpressJS', s, false, true);
        } else if (lower === 'next' || lower === 'next.js' || lower === 'nextjs') {
          registerSkillVariant('Next.js', s, false, true);
          registerSkillVariant('NextJS', s, false, true);
        } else if (lower === 'vue' || lower === 'vue.js' || lower === 'vuejs') {
          registerSkillVariant('Vue.js', s, false, true);
          registerSkillVariant('VueJS', s, false, true);
        } else if (lower === 'rest api' || lower === 'restful apis' || lower === 'rest apis') {
          registerSkillVariant('RESTful APIs', s, false, true);
          registerSkillVariant('REST APIs', s, false, true);
          registerSkillVariant('REST API', s, false, true);
        }
      });
    }

    const allSearchKeys = Array.from(allSkillsMap.keys());
    if (allSearchKeys.length === 0) {
      return [{ text, isMatch: false, isMissing: false }];
    }

    // Build regex pattern with boundaries
    // Sort descending by length so "RESTful APIs" matches before "REST API" or "API"
    allSearchKeys.sort((a, b) => b.length - a.length);

    const patternParts = allSearchKeys.map((key) => {
      const escaped = escapeRegExp(key);
      const startsWithWord = /^\w/.test(key);
      const endsWithWord = /\w$/.test(key);

      const prefix = startsWithWord ? "\\b" : "";
      const suffix = endsWithWord ? "\\b" : "";
      return `${prefix}${escaped}${suffix}`;
    });

    const regex = new RegExp(`(${patternParts.join("|")})`, "gi");
    const rawTokens = text.split(regex);

    const result: TextSegment[] = [];

    for (const token of rawTokens) {
      if (!token) continue;
      const lowerToken = token.toLowerCase();
      const skillInfo = allSkillsMap.get(lowerToken);

      if (skillInfo) {
        result.push({
          text: token,
          isMatch: skillInfo.isMatch,
          isMissing: skillInfo.isMissing,
          skillName: skillInfo.canonical
        });
      } else {
        result.push({
          text: token,
          isMatch: false,
          isMissing: false
        });
      }
    }

    return result;
  }, [text, sortedMatched, sortedMissing, role]);

  // Count occurrences & unique skills
  const uniqueMatchesCount = useMemo(() => {
    return new Set(segments.filter((s) => s.isMatch).map((s) => s.skillName || s.text.toLowerCase())).size;
  }, [segments]);

  const uniqueMissingCount = useMemo(() => {
    return new Set(segments.filter((s) => s.isMissing).map((s) => s.skillName || s.text.toLowerCase())).size;
  }, [segments]);

  const totalMatchesFound = segments.filter((s) => s.isMatch).length;
  const totalMissingFound = segments.filter((s) => s.isMissing).length;

  return (
    <div className="flex-1 flex flex-col bg-black border border-zinc-800/90 rounded-xl overflow-hidden shadow-inner">
      
      {/* Control Bar */}
      <div className="px-3.5 py-2.5 bg-zinc-900/90 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-2.5 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-white font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            Visual Skill Lens Active
          </span>
          <span className="text-zinc-500 hidden sm:inline">·</span>
          <span className="text-[11px] text-zinc-300">
            {role === "resume" ? "Verified Resume Skills" : "Job Skills & Requirements"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {injectedNotice && (
            <span className="px-2 py-0.5 rounded bg-white text-black font-bold text-[10px] animate-pulse flex items-center gap-1">
              <Check className="w-3 h-3 text-black" />
              Injected &quot;{injectedNotice}&quot; into Resume!
            </span>
          )}

          <button
            type="button"
            onClick={onSwitchToEdit}
            className="px-2.5 py-1 rounded-lg border border-zinc-700 bg-black text-zinc-300 hover:text-white hover:border-zinc-500 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm text-xs"
            title="Switch back to raw text editor"
          >
            <Edit3 className="w-3 h-3" />
            <span>Edit Text</span>
          </button>
        </div>
      </div>

      {/* Stats Summary Strip */}
      <div className="px-3.5 py-1.5 bg-zinc-950 border-b border-zinc-900 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1.5 text-white font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
            <span>{uniqueMatchesCount} Verified {uniqueMatchesCount === 1 ? "Skill" : "Skills"}</span>
            {totalMatchesFound > uniqueMatchesCount && (
              <span className="text-zinc-500 font-normal">({totalMatchesFound} mentions)</span>
            )}
          </span>

          {role === "job" && (
            <>
              <span className="text-zinc-700">|</span>
              <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
                <AlertTriangle className="w-3.5 h-3.5 text-zinc-400" />
                <span>{uniqueMissingCount} Missing {uniqueMissingCount === 1 ? "Gap" : "Gaps"}</span>
                {totalMissingFound > uniqueMissingCount && (
                  <span className="text-zinc-500 font-normal">({totalMissingFound} mentions)</span>
                )}
              </span>
            </>
          )}
        </div>

        <div className="text-[10px] text-zinc-500">
          {role === "job" ? "Click any missing gap to auto-inject into draft" : "Matched against verified 5-signal taxonomy"}
        </div>
      </div>

      {/* Visual Text Canvas */}
      <div 
        className="p-4 flex-1 overflow-y-auto dark-scrollbar font-mono text-xs sm:text-sm text-zinc-200 leading-relaxed whitespace-pre-wrap select-text selection:bg-zinc-800"
        style={{ minHeight }}
      >
        {segments.length > 0 ? (
          segments.map((seg, idx) => {
            if (seg.isMatch) {
              return (
                <span
                  key={idx}
                  className="bg-white text-black font-semibold font-mono text-xs px-1.5 py-0.5 rounded shadow-sm inline-flex items-center gap-1 mx-0.5 border border-white align-baseline group transition-transform hover:scale-105"
                  title={`✓ Verified Matched Skill: "${seg.skillName || seg.text}"`}
                >
                  <Check className="w-2.5 h-2.5 text-black stroke-[3]" />
                  <span>{seg.text}</span>
                </span>
              );
            }

            if (seg.isMissing) {
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSkillClick(seg.skillName || seg.text)}
                  className="bg-zinc-800 text-zinc-100 font-semibold font-mono text-xs px-1.5 py-0.5 rounded border border-dashed border-zinc-400 inline-flex items-center gap-1 mx-0.5 align-baseline cursor-pointer hover:bg-zinc-700 hover:border-white transition-all group shadow-sm"
                  title={`⚠ Missing Requirement: "${seg.skillName || seg.text}" · Click to inject into resume draft`}
                >
                  <Plus className="w-2.5 h-2.5 text-zinc-300 group-hover:text-white" />
                  <span className="underline decoration-dotted decoration-zinc-400">{seg.text}</span>
                </button>
              );
            }

            return <span key={idx}>{seg.text}</span>;
          })
        ) : (
          <div className="text-zinc-500 italic py-10 text-center font-mono">
            No content provided yet. Type or paste text, or click &quot;Load Sample&quot; to test.
          </div>
        )}
      </div>

      {/* Footer Legend Bar */}
      <div className="px-3.5 py-2 bg-zinc-950 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-zinc-400">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-white" />
            <span className="text-zinc-300">Verified Matched Skill</span>
          </span>

          {role === "job" && (
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded bg-zinc-700 border border-dashed border-zinc-400" />
              <span className="text-zinc-300">Missing Gap (Click to Add)</span>
            </span>
          )}
        </div>

        <span className="text-zinc-500">
          Visual Skill Lens · Click &quot;Edit Text&quot; to modify raw input
        </span>
      </div>

    </div>
  );
}
