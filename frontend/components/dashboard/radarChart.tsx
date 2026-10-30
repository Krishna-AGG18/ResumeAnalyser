"use client";

import React, { useState } from "react";
import { Sliders, Info } from "lucide-react";

interface ComponentScores {
  skill_match: number;
  semantic_similarity: number;
  experience_match: number;
  keyword_coverage: number;
  education_match: number;
}

interface RadarChartProps {
  scores: ComponentScores;
  overallScore: number;
}

interface SignalPoint {
  name: string;
  shortName: string;
  weight: string;
  score: number;
  angle: number;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  textAnchor: "start" | "middle" | "end";
}

export default function FiveSignalRadarChart({ scores, overallScore }: RadarChartProps) {
  const [activeSignal, setActiveSignal] = useState<SignalPoint | null>(null);

  const cx = 160;
  const cy = 160;
  const R = 95;

  const signals = [
    { name: "Skill Match", shortName: "Skills", weight: "35%", score: scores.skill_match },
    { name: "Semantic Sim", shortName: "Vector", weight: "25%", score: scores.semantic_similarity },
    { name: "Experience", shortName: "Exp", weight: "15%", score: scores.experience_match },
    { name: "Keywords", shortName: "Keywords", weight: "15%", score: scores.keyword_coverage },
    { name: "Education", shortName: "Edu", weight: "10%", score: scores.education_match },
  ];

  const numAxes = signals.length;
  const angleStep = (2 * Math.PI) / numAxes;

  // Generate web rings (20%, 40%, 60%, 80%, 100%)
  const rings = [0.2, 0.4, 0.6, 0.8, 1.0];

  const getRingPoints = (scale: number) => {
    return Array.from({ length: numAxes }).map((_, i) => {
      const angle = -Math.PI / 2 + i * angleStep;
      const x = cx + R * scale * Math.cos(angle);
      const y = cy + R * scale * Math.sin(angle);
      return `${x},${y}`;
    }).join(" ");
  };

  // Generate data points
  const points: SignalPoint[] = signals.map((s, i) => {
    const angle = -Math.PI / 2 + i * angleStep;
    const clampedScore = Math.max(0.08, Math.min(1.0, s.score));
    const x = cx + R * clampedScore * Math.cos(angle);
    const y = cy + R * clampedScore * Math.sin(angle);

    // Label coordinate (offset outside the 1.0 ring)
    const labelRadius = R + 26;
    const lx = cx + labelRadius * Math.cos(angle);
    const ly = cy + labelRadius * Math.sin(angle);

    let anchor: "start" | "middle" | "end" = "middle";
    if (Math.abs(Math.cos(angle)) > 0.3) {
      anchor = Math.cos(angle) > 0 ? "start" : "end";
    }

    return {
      ...s,
      angle,
      x,
      y,
      labelX: lx,
      labelY: ly,
      textAnchor: anchor,
    };
  });

  const polygonPath = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="p-5 rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between shadow-sm relative overflow-hidden">
      {/* Card Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-white" />
          <span className="text-xs font-mono uppercase tracking-wider text-white font-semibold">
            5-Signal Alignment Radar
          </span>
        </div>
        <span className="text-[10px] font-mono border border-zinc-800 bg-black px-2 py-0.5 rounded text-zinc-400">
          SVG Vector Mesh
        </span>
      </div>

      {/* Interactive SVG Radar Container */}
      <div className="relative flex items-center justify-center py-2">
        <svg 
          viewBox="0 0 320 320" 
          className="w-full max-w-[300px] h-auto overflow-visible select-none"
        >
          {/* Concentric Reference Rings */}
          {rings.map((scale, idx) => (
            <polygon
              key={idx}
              points={getRingPoints(scale)}
              fill={idx === rings.length - 1 ? "rgba(255, 255, 255, 0.02)" : "none"}
              stroke="#27272a"
              strokeWidth={idx === rings.length - 1 ? "1.5" : "1"}
              strokeDasharray={idx < rings.length - 1 ? "2,2" : undefined}
            />
          ))}

          {/* Radial Axis Spokes */}
          {Array.from({ length: numAxes }).map((_, i) => {
            const angle = -Math.PI / 2 + i * angleStep;
            const x2 = cx + R * Math.cos(angle);
            const y2 = cy + R * Math.sin(angle);
            return (
              <line
                key={i}
                x1={cx}
                y1={cy}
                x2={x2}
                y2={y2}
                stroke="#3f3f46"
                strokeWidth="1"
              />
            );
          })}

          {/* Candidate Profile Polygon */}
          <polygon
            points={polygonPath}
            fill="rgba(255, 255, 255, 0.16)"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinejoin="round"
            className="transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.25)]"
          />

          {/* Vertex Nodes with interactive hover */}
          {points.map((pt, i) => (
            <g 
              key={i} 
              onMouseEnter={() => setActiveSignal(pt)}
              onMouseLeave={() => setActiveSignal(null)}
              className="cursor-pointer group"
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={activeSignal?.name === pt.name ? "6" : "4"}
                fill="#ffffff"
                stroke="#000000"
                strokeWidth="1.5"
                className="transition-transform group-hover:scale-125"
              />

              {/* Axis Label */}
              <text
                x={pt.labelX}
                y={pt.labelY}
                textAnchor={pt.textAnchor}
                dominantBaseline="central"
                className={`text-[10px] font-mono transition-colors ${
                  activeSignal?.name === pt.name 
                    ? "fill-white font-bold" 
                    : "fill-zinc-400 group-hover:fill-zinc-200"
                }`}
              >
                {pt.shortName} ({Math.round(pt.score * 100)}%)
              </text>
            </g>
          ))}

          {/* Center Callout */}
          <circle cx={cx} cy={cy} r="20" fill="#000000" stroke="#3f3f46" strokeWidth="1" />
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-white font-mono text-xs font-bold"
          >
            {overallScore}%
          </text>
        </svg>

        {/* Floating Tooltip if hovering a vertex */}
        {activeSignal && (
          <div className="absolute top-2 left-2 right-2 bg-black/95 border border-white/30 rounded-xl p-2.5 shadow-xl text-center pointer-events-none transition-all">
            <div className="text-xs font-mono font-bold text-white flex items-center justify-center gap-1.5">
              <span>{activeSignal.name}</span>
              <span className="text-zinc-400 font-normal">· Weight: {activeSignal.weight}</span>
            </div>
            <div className="text-sm font-mono font-extrabold text-white mt-0.5">
              Score: {Math.round(activeSignal.score * 100)}%
            </div>
          </div>
        )}
      </div>

      {/* Radar Footer Guide */}
      <div className="pt-3 border-t border-zinc-900 flex justify-between items-center text-[10px] font-mono text-zinc-500">
        <span className="flex items-center gap-1">
          <Info className="w-3 h-3 text-zinc-400" />
          Hover vertices to inspect weights
        </span>
        <span className="text-zinc-400">Normalized 0-100%</span>
      </div>
    </div>
  );
}
