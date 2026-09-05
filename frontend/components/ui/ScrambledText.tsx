"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

export interface ScrambledTextProps {
  radius?: number;
  duration?: number;
  speed?: number;
  scrambleChars?: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const DEFAULT_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?/1234567890.:";

export default function ScrambledText({
  duration = 0.6,
  speed = 0.5,
  scrambleChars = DEFAULT_CHARS,
  className = "",
  style = {},
  children,
}: ScrambledTextProps) {
  const text = typeof children === "string" ? children : String(children || "");
  const [displayText, setDisplayText] = useState(text);
  const animRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const startScramble = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);

    const startTime = performance.now();
    const totalDuration = duration * 1000;
    const chars = scrambleChars.length > 0 ? scrambleChars : DEFAULT_CHARS;
    // Speed multiplier determines frame throttling interval
    const interval = Math.max(16, (1 - speed) * 80);

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / totalDuration, 1);

      if (now - lastUpdateRef.current >= interval || progress === 1) {
        lastUpdateRef.current = now;
        const resolvedCount = Math.floor(progress * text.length);

        const scrambled = text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < resolvedCount) return char;
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("");

        setDisplayText(scrambled);
      }

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
      }
    };

    animRef.current = requestAnimationFrame(animate);
  }, [text, duration, speed, scrambleChars]);

  const handleMouseEnter = () => {
    startScramble();
  };

  const handleMouseLeave = () => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setDisplayText(text);
  };

  useEffect(() => {
    setDisplayText(text);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [text]);

  return (
    <span
      className={`inline-block font-mono transition-colors cursor-pointer select-none ${className}`}
      style={style}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {displayText}
    </span>
  );
}
