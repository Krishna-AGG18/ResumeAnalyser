/**
 * Resume Optimizer Utilities
 * Provides in-place bullet replacement, bullet extraction, and diff analysis.
 */

export interface BulletMatchResult {
  updatedText: string;
  lineIndex: number; // 1-based line number
  matchedLine: string;
  success: boolean;
  isAppended: boolean;
  prefix: string;
}

export interface ExtractedBullet {
  lineIndex: number; // 1-based
  rawLine: string;
  cleanedText: string;
  section: string;
}

export interface DiffLine {
  type: 'unchanged' | 'added' | 'removed' | 'modified';
  originalText?: string;
  modifiedText?: string;
  lineNumber: { original?: number; modified?: number };
}

// Clean bullet markers and leading/trailing punctuation
export function cleanBulletPrefix(text: string): string {
  return text
    .replace(/^[\s•●\-\*▪▫–\u2022\u25CF\u25E6\u2219]+/, '')
    .replace(/^\d+[\.\)]\s*/, '')
    .trim();
}

/**
 * Extract bullet prefix (e.g., "● ", "• ", "  - ", etc.) to preserve candidate's exact formatting
 */
export function extractBulletPrefix(line: string): string {
  const match = line.match(/^(\s*[•●\-\*▪▫–\u2022\u25CF\u25E6\u2219\d\.\)]+\s*)/);
  if (match && match[1]) {
    return match[1];
  }
  // If line has indentation only
  const indentMatch = line.match(/^(\s+)/);
  if (indentMatch && indentMatch[1]) {
    return indentMatch[1] + '• ';
  }
  return '• ';
}

/**
 * Smart In-Place Bullet Replacement
 * Matches original bullet by exact, normalized substring, or token overlap similarity.
 * Preserves the original line's bullet character, indentation, and position.
 */
export function replaceBulletInResume(
  resumeText: string,
  searchTarget: string,
  replacementText: string
): BulletMatchResult {
  if (!resumeText.trim()) {
    const cleanRepl = cleanBulletPrefix(replacementText);
    return {
      updatedText: `• ${cleanRepl}\n`,
      lineIndex: 1,
      matchedLine: '',
      success: true,
      isAppended: true,
      prefix: '• ',
    };
  }

  const lines = resumeText.split(/\r?\n/);
  const cleanTarget = cleanBulletPrefix(searchTarget).toLowerCase();
  const cleanReplacement = cleanBulletPrefix(replacementText);

  if (!cleanTarget) {
    // If empty target, append to resume
    return {
      updatedText: `${resumeText.trimEnd()}\n• ${cleanReplacement}\n`,
      lineIndex: lines.length + 1,
      matchedLine: '',
      success: true,
      isAppended: true,
      prefix: '• ',
    };
  }

  // Tokenize target for word-overlap similarity
  const targetWords = cleanTarget
    .split(/\W+/)
    .filter((w) => w.length > 2);

  let bestMatchIdx = -1;
  let bestScore = 0;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const cleanLine = cleanBulletPrefix(line).toLowerCase();

    if (!cleanLine) continue;

    // Strategy 1: Exact match of cleaned text
    if (cleanLine === cleanTarget) {
      bestMatchIdx = i;
      bestScore = 1.0;
      break;
    }

    // Strategy 2: Substring containment (if long enough)
    if (cleanTarget.length >= 15 && cleanLine.includes(cleanTarget)) {
      const score = cleanTarget.length / cleanLine.length;
      if (score > bestScore) {
        bestScore = Math.max(score, 0.95);
        bestMatchIdx = i;
      }
      continue;
    }

    if (cleanLine.length >= 15 && cleanTarget.includes(cleanLine)) {
      const score = cleanLine.length / cleanTarget.length;
      if (score > bestScore) {
        bestScore = Math.max(score, 0.9);
        bestMatchIdx = i;
      }
      continue;
    }

    // Strategy 3: Token overlap
    if (targetWords.length > 0) {
      const lineWords = new Set(cleanLine.split(/\W+/).filter((w) => w.length > 2));
      let matches = 0;
      for (const w of targetWords) {
        if (lineWords.has(w)) matches++;
      }
      const overlap = matches / targetWords.length;
      if (overlap > 0.6 && overlap > bestScore) {
        bestScore = overlap;
        bestMatchIdx = i;
      }
    }
  }

  // If a high-confidence line match was found
  if (bestMatchIdx !== -1 && bestScore >= 0.6) {
    const originalLine = lines[bestMatchIdx];
    const prefix = extractBulletPrefix(originalLine);
    lines[bestMatchIdx] = `${prefix}${cleanReplacement}`;

    return {
      updatedText: lines.join('\n'),
      lineIndex: bestMatchIdx + 1,
      matchedLine: originalLine,
      success: true,
      isAppended: false,
      prefix,
    };
  }

  // Strategy 4: Fallback to exact substring replacement if it spans multiline or raw text
  const trimmedTarget = searchTarget.trim();
  if (resumeText.includes(trimmedTarget)) {
    const updated = resumeText.replace(trimmedTarget, cleanReplacement);
    return {
      updatedText: updated,
      lineIndex: -1,
      matchedLine: trimmedTarget,
      success: true,
      isAppended: false,
      prefix: '',
    };
  }

  // Strategy 5: If not found anywhere, append cleanly to end of draft
  return {
    updatedText: `${resumeText.trimEnd()}\n• ${cleanReplacement}\n`,
    lineIndex: lines.length + 1,
    matchedLine: '',
    success: true,
    isAppended: true,
    prefix: '• ',
  };
}

/**
 * Scan resume text and extract all identified bullet points with their section context
 */
export function extractBulletsFromResume(resumeText: string): ExtractedBullet[] {
  if (!resumeText) return [];

  const lines = resumeText.split(/\r?\n/);
  const bullets: ExtractedBullet[] = [];
  let currentSection = 'General';

  const sectionKeywords = [
    'EXPERIENCE', 'WORK EXPERIENCE', 'EMPLOYMENT', 'PROJECTS', 
    'SKILLS', 'EDUCATION', 'SUMMARY', 'VOLUNTEER', 'LEADERSHIP'
  ];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const upper = line.toUpperCase().replace(/[^A-Z\s]/g, '').trim();
    if (sectionKeywords.includes(upper)) {
      currentSection = upper;
      continue;
    }

    const isBullet = /^[\s•●\-\*▪▫–\u2022\u25CF\u25E6\u2219]/.test(lines[i]) || /^\d+[\.\)]\s/.test(lines[i]);
    const cleaned = cleanBulletPrefix(lines[i]);

    if (isBullet && cleaned.length > 10) {
      let combinedRaw = lines[i];
      let combinedCleaned = cleaned;

      // Look ahead for wrapped continuation lines (e.g. sentence ending with "support." on next line)
      while (i + 1 < lines.length) {
        const nextRaw = lines[i + 1];
        const nextTrimmed = nextRaw.trim();
        if (!nextTrimmed) break;

        const nextUpper = nextTrimmed.toUpperCase().replace(/[^A-Z\s]/g, '').trim();
        if (sectionKeywords.includes(nextUpper)) break;

        const nextIsBullet = /^[\s•●\-\*▪▫–\u2022\u25CF\u25E6\u2219]/.test(nextRaw) || /^\d+[\.\)]\s/.test(nextRaw);
        if (nextIsBullet) break;

        const nextLooksLikeHeader = /[—–|]|\bat\b/i.test(nextTrimmed) || /\b\d{4}\b/.test(nextTrimmed);
        if (nextLooksLikeHeader) break;

        // Valid continuation line
        combinedRaw += '\n' + nextRaw;
        combinedCleaned += ' ' + nextTrimmed;
        i++;
      }

      bullets.push({
        lineIndex: i + 1,
        rawLine: combinedRaw,
        cleanedText: combinedCleaned,
        section: currentSection,
      });
    }
  }

  return bullets;
}

/**
 * Compute side-by-side or unified diff lines between original and optimized resume text
 */
export function computeResumeDiff(original: string, modified: string): DiffLine[] {
  const origLines = (original || '').split(/\r?\n/);
  const modLines = (modified || '').split(/\r?\n/);
  const diff: DiffLine[] = [];

  const maxLen = Math.max(origLines.length, modLines.length);

  for (let i = 0; i < maxLen; i++) {
    const orig = origLines[i];
    const mod = modLines[i];

    if (orig === undefined && mod !== undefined) {
      diff.push({
        type: 'added',
        modifiedText: mod,
        lineNumber: { modified: i + 1 },
      });
    } else if (orig !== undefined && mod === undefined) {
      diff.push({
        type: 'removed',
        originalText: orig,
        lineNumber: { original: i + 1 },
      });
    } else if (orig === mod) {
      diff.push({
        type: 'unchanged',
        originalText: orig,
        modifiedText: mod,
        lineNumber: { original: i + 1, modified: i + 1 },
      });
    } else {
      diff.push({
        type: 'modified',
        originalText: orig,
        modifiedText: mod,
        lineNumber: { original: i + 1, modified: i + 1 },
      });
    }
  }

  return diff;
}

