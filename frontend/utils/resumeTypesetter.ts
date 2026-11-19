/**
 * Resume Typesetter & LaTeX Generator
 * Parses raw text into structured ATS documents, renders templates, generates LaTeX (.tex),
 * and prints via isolated iframes.
 */

export interface ResumeExperience {
  role: string;
  company: string;
  location?: string;
  dates: string;
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  location?: string;
  dates: string;
  details: string[];
}

export interface ResumeProject {
  title: string;
  tools?: string;
  dates?: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  category: string;
  skills: string[];
}

export interface ResumeDocument {
  name: string;
  contactLine: string;
  contactItems: string[];
  summary: string;
  experience: ResumeExperience[];
  projects: ResumeProject[];
  skills: ResumeSkillGroup[];
  education: ResumeEducation[];
  customSections: { title: string; lines: string[] }[];
}

// Escape LaTeX special characters
export function escapeLatex(text: string): string {
  if (!text) return '';
  return text
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([%&$#_{}])/g, '\\$1')
    .replace(/~/g, '\\textasciitilde{}')
    .replace(/\^/g, '\\textasciicircum{}');
}

/**
 * Intelligent resume parser
 * Converts raw unstructured or semi-structured resume text into a structured ResumeDocument.
 */
export function parseResumeText(rawText: string): ResumeDocument {
  const lines = (rawText || '').split(/\r?\n/).map((l) => l.trim());
  const doc: ResumeDocument = {
    name: 'Candidate Profile',
    contactLine: '',
    contactItems: [],
    summary: '',
    experience: [],
    projects: [],
    skills: [],
    education: [],
    customSections: [],
  };

  if (lines.length === 0) return doc;

  let lineIdx = 0;

  // 1. First non-empty line is usually candidate name
  while (lineIdx < lines.length && !lines[lineIdx]) {
    lineIdx++;
  }
  if (lineIdx < lines.length) {
    doc.name = lines[lineIdx].replace(/^#+\s*/, '');
    lineIdx++;
  }

  // 2. Next 1-2 non-empty lines are typically contact info
  const contactLines: string[] = [];
  while (lineIdx < lines.length) {
    const l = lines[lineIdx];
    if (!l) {
      lineIdx++;
      if (contactLines.length > 0) break;
      continue;
    }
    // Check if line looks like a major section header
    const upper = l.toUpperCase().replace(/[^A-Z]/g, '');
    if (['SUMMARY', 'EXPERIENCE', 'EDUCATION', 'SKILLS', 'PROJECTS'].includes(upper)) {
      break;
    }
    contactLines.push(l);
    lineIdx++;
    if (contactLines.length >= 2) break;
  }

  doc.contactLine = contactLines.join(' | ');
  doc.contactItems = doc.contactLine
    .split(/[|•·\n]/)
    .map((item) => item.trim())
    .filter(Boolean);

  // 3. Process remaining lines into sections
  type SectionKey = 'summary' | 'experience' | 'projects' | 'skills' | 'education' | 'custom' | null;
  let currentSection: SectionKey = null;
  let currentCustomTitle = '';
  let sectionBuffer: string[] = [];

  const flushSection = () => {
    if (!currentSection || sectionBuffer.length === 0) return;

    if (currentSection === 'summary') {
      doc.summary = sectionBuffer.join(' ').trim();
    } else if (currentSection === 'skills') {
      doc.skills = parseSkillsSection(sectionBuffer);
    } else if (currentSection === 'experience') {
      doc.experience = parseExperienceSection(sectionBuffer);
    } else if (currentSection === 'projects') {
      doc.projects = parseProjectsSection(sectionBuffer);
    } else if (currentSection === 'education') {
      doc.education = parseEducationSection(sectionBuffer);
    } else if (currentSection === 'custom') {
      doc.customSections.push({
        title: currentCustomTitle,
        lines: [...sectionBuffer],
      });
    }
    sectionBuffer = [];
  };

  const isHeader = (line: string): { isHeader: boolean; key: SectionKey; title: string } => {
    const cleaned = line.replace(/^[#\-*=\s]+/, '').replace(/[:\s]+$/, '');
    const upper = cleaned.toUpperCase().replace(/[^A-Z\s]/g, '').trim();

    if (/^(SUMMARY|PROFESSIONAL SUMMARY|EXECUTIVE SUMMARY|PROFILE|OBJECTIVE)$/i.test(upper)) {
      return { isHeader: true, key: 'summary', title: 'SUMMARY' };
    }
    if (/^(EXPERIENCE|WORK EXPERIENCE|PROFESSIONAL EXPERIENCE|EMPLOYMENT HISTORY)$/i.test(upper)) {
      return { isHeader: true, key: 'experience', title: 'EXPERIENCE' };
    }
    if (/^(PROJECTS|TECHNICAL PROJECTS|KEY PROJECTS|PERSONAL PROJECTS)$/i.test(upper)) {
      return { isHeader: true, key: 'projects', title: 'PROJECTS' };
    }
    if (/^(SKILLS|TECHNICAL SKILLS|CORE COMPETENCIES|AREAS OF EXPERTISE)$/i.test(upper)) {
      return { isHeader: true, key: 'skills', title: 'SKILLS' };
    }
    if (/^(EDUCATION|ACADEMIC BACKGROUND|ACADEMICS)$/i.test(upper)) {
      return { isHeader: true, key: 'education', title: 'EDUCATION' };
    }
    if (upper.length > 2 && upper.length < 35 && line === line.toUpperCase() && !line.includes('.')) {
      return { isHeader: true, key: 'custom', title: upper };
    }
    return { isHeader: false, key: null, title: '' };
  };

  for (; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    if (!line) {
      if (currentSection === 'summary') sectionBuffer.push('');
      continue;
    }

    const headerCheck = isHeader(line);
    if (headerCheck.isHeader) {
      flushSection();
      currentSection = headerCheck.key;
      currentCustomTitle = headerCheck.title;
      continue;
    }

    sectionBuffer.push(line);
  }
  flushSection();

  return doc;
}

function parseSkillsSection(lines: string[]): ResumeSkillGroup[] {
  const groups: ResumeSkillGroup[] = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    if (line.includes(':')) {
      const parts = line.split(':');
      const cat = parts[0].replace(/^[•●\-\*\s]+/, '').trim();
      const skills = parts[1]
        .split(/[,|•]/)
        .map((s) => s.trim())
        .filter(Boolean);
      groups.push({ category: cat, skills });
    } else {
      const skills = line
        .split(/[,|•]/)
        .map((s) => s.replace(/^[•●\-\*\s]+/, '').trim())
        .filter(Boolean);
      if (skills.length > 0) {
        groups.push({ category: 'Technical Skills', skills });
      }
    }
  }
  return groups;
}

const RESUME_DATE_REGEX = /\b(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|May|June|July|August|September|October|November|December)\.?\s*\d{4}|\d{4})\s*(?:–|-|to)\s*(?:Present|Current|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|May|June|July|August|September|October|November|December)\.?\s*\d{4}|\d{4})\b/i;

function parseExperienceSection(lines: string[]): ResumeExperience[] {
  const experiences: ResumeExperience[] = [];
  let currentExp: ResumeExperience | null = null;

  const isBulletLine = (line: string): boolean => {
    return /^[\s•●\-\*▪▫–\u2022\u25CF\u25E6\u2219]/.test(line) || /^\d+[\.\)]\s/.test(line);
  };

  const cleanBullet = (line: string): string => {
    return line.replace(/^[\s•●\-\*▪▫–\u2022\u25CF\u25E6\u2219\d\.\)]+/, '').trim();
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (isBulletLine(raw)) {
      const bulletText = cleanBullet(raw);
      if (!currentExp) {
        currentExp = {
          role: 'Professional Experience',
          company: '',
          dates: '',
          bullets: [bulletText],
        };
        experiences.push(currentExp);
      } else {
        currentExp.bullets.push(bulletText);
      }
      continue;
    }

    const dateMatch = trimmed.match(RESUME_DATE_REGEX);
    const hasJobSeparator = /[—–|]|\bat\b/i.test(trimmed) && trimmed.length > 5;
    const looksLikeNewJob = !!dateMatch || hasJobSeparator || /^(Senior|Junior|Staff|Principal|Lead|Full-?Stack|Frontend|Backend|Software|Cloud|DevOps|Data|AI|ML|Product|QA|Test|Intern|Developer|Engineer|Architect|Consultant|Manager|Director|Founder)\b/i.test(trimmed);

    // 1. Bullet continuation check: If current experience has bullets and this line is not a new job header,
    // it belongs to the previous bullet (e.g. wrapped sentence ending in "support.")
    if (currentExp && currentExp.bullets.length > 0 && !looksLikeNewJob) {
      const lastIdx = currentExp.bullets.length - 1;
      currentExp.bullets[lastIdx] = `${currentExp.bullets[lastIdx]} ${trimmed}`;
      continue;
    }

    // 2. Header enrichment check: If currentExp was just created with NO bullets yet, merge dates/company info
    // instead of creating duplicate/phantom job entries
    if (currentExp && currentExp.bullets.length === 0) {
      if (dateMatch && !currentExp.dates) {
        currentExp.dates = dateMatch[0];
        const withoutDate = trimmed.replace(dateMatch[0], '').replace(/[\(\)]/g, '').trim();
        if (withoutDate && !currentExp.company) {
          currentExp.company = withoutDate;
        }
        continue;
      }
      if (!currentExp.company && !dateMatch && trimmed.length < 50) {
        currentExp.company = trimmed;
        continue;
      }
    }

    // 3. New experience entry
    let dates = dateMatch ? dateMatch[0] : '';
    let textWithoutDates = dateMatch ? trimmed.replace(dateMatch[0], '').replace(/[\(\)]/g, '').trim() : trimmed;

    let role = textWithoutDates;
    let company = '';

    if (/[—–]/.test(textWithoutDates)) {
      const parts = textWithoutDates.split(/[—–]/);
      role = parts[0].trim();
      company = parts.slice(1).join(' - ').trim();
    } else if (textWithoutDates.includes('|')) {
      const parts = textWithoutDates.split('|');
      role = parts[0].trim();
      company = parts[1].trim();
    } else if (textWithoutDates.includes(' at ')) {
      const parts = textWithoutDates.split(' at ');
      role = parts[0].trim();
      company = parts[1].trim();
    } else if (textWithoutDates.includes(',')) {
      const parts = textWithoutDates.split(',');
      role = parts[0].trim();
      company = parts.slice(1).join(',').trim();
    }

    currentExp = {
      role: role || 'Professional Experience',
      company,
      dates,
      bullets: [],
    };
    experiences.push(currentExp);
  }

  return experiences.filter(
    (e) => e.bullets.length > 0 || e.company || (e.role && e.role !== 'Software Engineer' && e.role !== 'Professional Experience')
  );
}

function parseProjectsSection(lines: string[]): ResumeProject[] {
  const projects: ResumeProject[] = [];
  let currentProj: ResumeProject | null = null;

  const isBulletLine = (line: string): boolean => {
    return /^[\s•●\-\*▪▫–\u2022\u25CF\u25E6\u2219]/.test(line) || /^\d+[\.\)]\s/.test(line);
  };

  const cleanBullet = (line: string): string => {
    return line.replace(/^[\s•●\-\*▪▫–\u2022\u25CF\u25E6\u2219\d\.\)]+/, '').trim();
  };

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (isBulletLine(raw)) {
      const bulletText = cleanBullet(raw);
      if (currentProj) {
        currentProj.bullets.push(bulletText);
      } else {
        currentProj = { title: 'Project', bullets: [bulletText] };
        projects.push(currentProj);
      }
      continue;
    }

    // Check for link / demo / tech stack line right under project title (e.g. "Link : work-loom-liart.vercel.app")
    if (currentProj && currentProj.bullets.length === 0) {
      if (/^(Link|URL|Demo|GitHub|Code|Live|Stack|Tech Stack|Tools)\s*[:|-]/i.test(trimmed)) {
        currentProj.tools = currentProj.tools ? `${currentProj.tools} | ${trimmed}` : trimmed;
        continue;
      }
    }

    // Check if line is a continuation of previous project bullet (e.g. wrapped lines like "NoSQL injection and XSS.")
    const hasProjectDelim = /[—–|]/.test(trimmed) && trimmed.length > 5;
    const looksLikeNewProj = hasProjectDelim || (/^[A-Z0-9][a-zA-Z0-9\s\-_&]{2,35}$/.test(trimmed) && !trimmed.endsWith('.'));

    if (currentProj && currentProj.bullets.length > 0 && !looksLikeNewProj) {
      const lastIdx = currentProj.bullets.length - 1;
      currentProj.bullets[lastIdx] = `${currentProj.bullets[lastIdx]} ${trimmed}`;
      continue;
    }

    // New project entry
    let title = trimmed;
    let tools = '';
    if (/[—–]/.test(trimmed)) {
      const parts = trimmed.split(/[—–]/);
      title = parts[0].trim();
      tools = parts.slice(1).join(' - ').trim();
    } else if (trimmed.includes('|')) {
      const parts = trimmed.split('|');
      title = parts[0].trim();
      tools = parts[1].trim();
    }

    currentProj = { title, tools, bullets: [] };
    projects.push(currentProj);
  }

  return projects;
}

function parseEducationSection(lines: string[]): ResumeEducation[] {
  const eduList: ResumeEducation[] = [];
  let currentEdu: ResumeEducation | null = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const dateMatch = trimmed.match(/\b(?:\d{4}\s*(?:–|-|to)\s*(?:\d{4}|Present|Current)|\d{4})\b/i);
    const dates = dateMatch ? dateMatch[0] : '';

    const isDegree = /Bachelor|Master|Ph\.?D|B\.?S|M\.?S|B\.?Tech|M\.?Tech|Associate|Diploma|High School/i.test(trimmed);
    const isInstitution = /University|College|Institute|School|Academy/i.test(trimmed);

    // If current education entry is pending institution or dates, merge instead of splitting
    if (currentEdu && currentEdu.details.length === 0) {
      if (dates && !currentEdu.dates) {
        currentEdu.dates = dates;
        const remaining = trimmed.replace(dates, '').replace(/[\(\)]/g, '').trim();
        if (remaining && !currentEdu.institution) {
          currentEdu.institution = remaining;
        }
        continue;
      }
      if (isInstitution && !currentEdu.institution) {
        currentEdu.institution = trimmed.replace(dates, '').replace(/[\(\)]/g, '').trim();
        if (dates && !currentEdu.dates) currentEdu.dates = dates;
        continue;
      }
    }

    if (isDegree || isInstitution) {
      let degree = trimmed;
      let institution = '';
      if (/[—–]/.test(trimmed)) {
        const parts = trimmed.split(/[—–]/);
        degree = parts[0].trim();
        institution = parts.slice(1).join(' - ').replace(dates, '').replace(/[\(\)]/g, '').trim();
      } else if (trimmed.includes(',')) {
        const parts = trimmed.split(',');
        degree = parts[0].trim();
        institution = parts.slice(1).join(',').replace(dates, '').replace(/[\(\)]/g, '').trim();
      }

      currentEdu = {
        degree,
        institution,
        dates,
        details: [],
      };
      eduList.push(currentEdu);
    } else if (currentEdu) {
      currentEdu.details.push(trimmed);
    } else {
      currentEdu = {
        degree: trimmed,
        institution: '',
        dates: '',
        details: [],
      };
      eduList.push(currentEdu);
    }
  }

  return eduList;
}

/**
 * Generate standard Overleaf/LaTeX source code (.tex)
 */
export function generateLatexSource(doc: ResumeDocument): string {
  let tex = `%-------------------------
% Auto-generated ATS Resume via ResumeAnalyser
% Standard LaTeX Template for ATS & Academic/Tech Industry
%-------------------------

\\documentclass[letterpaper,11pt]{article}

\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}

\\pagestyle{fancy}
\\fancyhf{}
\\fancyfoot{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

% Adjust margins
\\addtolength{\\oddsidemargin}{-0.5in}
\\addtolength{\\evensidemargin}{-0.5in}
\\addtolength{\\textwidth}{1in}
\\addtolength{\\topmargin}{-.5in}
\\addtolength{\\textheight}{1.0in}

\\urlstyle{same}

\\raggedbottom
\\raggedright
\\setlength{\\tabcolsep}{0in}

% Sections formatting
\\titleformat{\\section}{
  \\vspace{-4pt}\\scshape\\raggedright\\large
}{}{0em}{}[\\color{black}\\titlerule \\vspace{-5pt}]

%-------------------------
% Custom commands
\\newcommand{\\resumeItem}[1]{
  \\item\\small{
    {#1 \\vspace{-2pt}}
  }
}

\\newcommand{\\resumeSubheading}[4]{
  \\vspace{-2pt}\\item
    \\begin{tabular*}{0.97\\textwidth}[t]{l@{\\extracolsep{\\fill}}r}
      \\textbf{#1} & #2 \\\\
      \\textit{\\small#3} & \\textit{\\small #4} \\\\
    \\end{tabular*}\\vspace{-7pt}
}

\\newcommand{\\resumeSubHeadingListStart}{\\begin{itemize}[leftmargin=0.15in, label={}]}
\\newcommand{\\resumeSubHeadingListEnd}{\\end{itemize}}
\\newcommand{\\resumeItemListStart}{\\begin{itemize}}
\\newcommand{\\resumeItemListEnd}{\\end{itemize}\\vspace{-5pt}}

%-------------------------------------------
%%%%%%  RESUME STARTS HERE  %%%%%%%%%%%%%%%%%%%%%%%%%%%%

\\begin{document}

%----------HEADING----------
\\begin{center}
    \\textbf{\\Huge \\scshape ${escapeLatex(doc.name)}} \\\\ \\vspace{1pt}
    \\small ${escapeLatex(doc.contactLine.replace(/\|/g, '$|$'))}
\\end{center}
`;

  // Summary
  if (doc.summary) {
    tex += `
%-----------SUMMARY-----------
\\section{Professional Summary}
\\small{${escapeLatex(doc.summary)}}
\\vspace{-5pt}
`;
  }

  // Skills
  if (doc.skills.length > 0) {
    tex += `
%-----------TECHNICAL SKILLS-----------
\\section{Technical Skills}
\\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
`;
    for (const group of doc.skills) {
      tex += `     \\textbf{${escapeLatex(group.category)}}: {${escapeLatex(group.skills.join(', '))}} \\\\\n`;
    }
    tex += `    }}
\\end{itemize}
\\vspace{-10pt}
`;
  }

  // Experience
  if (doc.experience.length > 0) {
    tex += `
%-----------EXPERIENCE-----------
\\section{Experience}
  \\resumeSubHeadingListStart
`;
    for (const exp of doc.experience) {
      tex += `    \\resumeSubheading
      {${escapeLatex(exp.role)}}{${escapeLatex(exp.dates)}}
      {${escapeLatex(exp.company)}}{${escapeLatex(exp.location || '')}}
      \\resumeItemListStart
`;
      for (const bullet of exp.bullets) {
        tex += `        \\resumeItem{${escapeLatex(bullet)}}\n`;
      }
      tex += `      \\resumeItemListEnd\n`;
    }
    tex += `  \\resumeSubHeadingListEnd\n`;
  }

  // Projects
  if (doc.projects.length > 0) {
    tex += `
%-----------PROJECTS-----------
\\section{Projects}
    \\resumeSubHeadingListStart
`;
    for (const proj of doc.projects) {
      tex += `      \\resumeSubheading
        {\\textbf{${escapeLatex(proj.title)}}}${proj.tools ? ` $|$ \\emph{${escapeLatex(proj.tools)}}` : ''}}{${escapeLatex(proj.dates || '')}}
        {}{}\n`;
      if (proj.bullets.length > 0) {
        tex += `      \\resumeItemListStart\n`;
        for (const bullet of proj.bullets) {
          tex += `        \\resumeItem{${escapeLatex(bullet)}}\n`;
        }
        tex += `      \\resumeItemListEnd\n`;
      }
    }
    tex += `    \\resumeSubHeadingListEnd\n`;
  }

  // Education
  if (doc.education.length > 0) {
    tex += `
%-----------EDUCATION-----------
\\section{Education}
  \\resumeSubHeadingListStart
`;
    for (const edu of doc.education) {
      tex += `    \\resumeSubheading
      {${escapeLatex(edu.institution || edu.degree)}}{${escapeLatex(edu.dates)}}
      {${escapeLatex(edu.degree)}}{${escapeLatex(edu.location || '')}}\n`;
      if (edu.details.length > 0) {
        tex += `      \\resumeItemListStart\n`;
        for (const detail of edu.details) {
          tex += `        \\resumeItem{${escapeLatex(detail)}}\n`;
        }
        tex += `      \\resumeItemListEnd\n`;
      }
    }
    tex += `  \\resumeSubHeadingListEnd\n`;
  }

  // Custom sections
  for (const cs of doc.customSections) {
    tex += `
%-----------${escapeLatex(cs.title)}-----------
\\section{${escapeLatex(cs.title)}}
\\small{
`;
    for (const l of cs.lines) {
      tex += `${escapeLatex(l)} \\\\\n`;
    }
    tex += `}\n`;
  }

  tex += `
\\end{document}
`;

  return tex;
}

/**
 * Render Complete Standalone HTML for Preview & Isolated Iframe Printing
 */
export function renderTemplateHtml(
  doc: ResumeDocument,
  templateId: 'ivy-league' | 'executive' | 'minimalist' = 'ivy-league'
): string {
  const isSerif = templateId === 'ivy-league';
  const isMinimal = templateId === 'minimalist';

  const fontFamily = isSerif
    ? `"Latin Modern Roman", "Computer Modern", Georgia, Cambria, "Times New Roman", Times, serif`
    : `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`;

  const headingStyle = isSerif
    ? `font-family: inherit; font-size: 13pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #111; padding-bottom: 2px; margin-top: 14px; margin-bottom: 6px;`
    : isMinimal
    ? `font-size: 12pt; font-weight: 700; text-transform: uppercase; border-bottom: 1px solid #666; padding-bottom: 2px; margin-top: 14px; margin-bottom: 6px;`
    : `font-size: 13pt; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: #09090b; border-bottom: 2px solid #18181b; padding-bottom: 3px; margin-top: 16px; margin-bottom: 8px;`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${doc.name} - Resume</title>
  <style>
    @page {
      size: letter;
      margin: 12mm 15mm 12mm 15mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      background-color: #ffffff;
      color: #111827;
      font-family: ${fontFamily};
      font-size: 10.5pt;
      line-height: 1.38;
      padding: 36px 44px;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .header {
      text-align: center;
      margin-bottom: 12px;
    }
    .header h1 {
      font-size: 22pt;
      font-weight: 700;
      letter-spacing: ${isSerif ? '0.04em' : '-0.02em'};
      text-transform: ${isSerif ? 'uppercase' : 'none'};
      margin-bottom: 4px;
      color: #000;
    }
    .contact-line {
      font-size: 9.5pt;
      color: #374151;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
    }
    .contact-line span:not(:last-child)::after {
      content: " • ";
      margin-left: 8px;
      color: #9ca3af;
    }
    .section-title {
      ${headingStyle}
      page-break-after: avoid;
      break-after: avoid;
    }
    .summary-text {
      font-size: 10pt;
      text-align: justify;
      color: #1f2937;
      margin-bottom: 6px;
    }
    .entry {
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2px;
    }
    .entry-title {
      font-weight: 700;
      font-size: 10.5pt;
      color: #000;
    }
    .entry-subtitle {
      font-style: italic;
      color: #374151;
      font-size: 10pt;
    }
    .entry-dates {
      font-size: 9.5pt;
      font-weight: 500;
      color: #4b5563;
      white-space: nowrap;
    }
    ul.bullet-list {
      list-style-type: disc;
      margin-left: 18px;
      margin-top: 3px;
    }
    ul.bullet-list li {
      font-size: 9.8pt;
      margin-bottom: 2.5px;
      color: #1f2937;
      line-height: 1.34;
    }
    .skill-category {
      font-size: 10pt;
      margin-bottom: 3px;
      color: #1f2937;
    }
    .skill-category strong {
      color: #000;
    }
    @media print {
      body {
        padding: 0 !important;
        overflow: visible !important;
      }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${doc.name}</h1>
    <div class="contact-line">
      ${doc.contactItems.map((item) => `<span>${item}</span>`).join('')}
    </div>
  </div>

  ${
    doc.summary
      ? `
    <div class="section-title">Professional Summary</div>
    <div class="summary-text">${doc.summary}</div>
  `
      : ''
  }

  ${
    doc.skills.length > 0
      ? `
    <div class="section-title">Technical Skills</div>
    ${doc.skills
      .map(
        (sg) => `
      <div class="skill-category">
        <strong>${sg.category}:</strong> ${sg.skills.join(', ')}
      </div>
    `
      )
      .join('')}
  `
      : ''
  }

  ${
    doc.experience.length > 0
      ? `
    <div class="section-title">Experience</div>
    ${doc.experience
      .map(
        (exp) => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${exp.role}${exp.company ? ` — <span class="entry-subtitle">${exp.company}</span>` : ''}</div>
          <div class="entry-dates">${exp.dates}</div>
        </div>
        ${
          exp.bullets.length > 0
            ? `
          <ul class="bullet-list">
            ${exp.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        `
            : ''
        }
      </div>
    `
      )
      .join('')}
  `
      : ''
  }

  ${
    doc.projects.length > 0
      ? `
    <div class="section-title">Projects</div>
    ${doc.projects
      .map(
        (proj) => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${proj.title}${proj.tools ? ` <span class="entry-subtitle">| ${proj.tools}</span>` : ''}</div>
          <div class="entry-dates">${proj.dates || ''}</div>
        </div>
        ${
          proj.bullets.length > 0
            ? `
          <ul class="bullet-list">
            ${proj.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
        `
            : ''
        }
      </div>
    `
      )
      .join('')}
  `
      : ''
  }

  ${
    doc.education.length > 0
      ? `
    <div class="section-title">Education</div>
    ${doc.education
      .map(
        (edu) => `
      <div class="entry">
        <div class="entry-header">
          <div class="entry-title">${edu.institution || edu.degree}</div>
          <div class="entry-dates">${edu.dates}</div>
        </div>
        ${edu.institution ? `<div class="entry-subtitle">${edu.degree}</div>` : ''}
        ${
          edu.details.length > 0
            ? `
          <ul class="bullet-list">
            ${edu.details.map((d) => `<li>${d}</li>`).join('')}
          </ul>
        `
            : ''
        }
      </div>
    `
      )
      .join('')}
  `
      : ''
  }

  ${doc.customSections
    .map(
      (cs) => `
    <div class="section-title">${cs.title}</div>
    <div class="summary-text">
      ${cs.lines.map((l) => `<div>${l}</div>`).join('')}
    </div>
  `
    )
    .join('')}
</body>
</html>`;
}

/**
 * Isolated Iframe Print Engine
 * Prevents whole-page print glitches, avoids DOM pollution, eliminates dark backgrounds and extra blank pages.
 */
export function printResumeViaIframe(htmlContent: string): void {
  // Check if an existing print iframe exists and remove it
  const existingIframe = document.getElementById('ats-print-frame');
  if (existingIframe) {
    existingIframe.remove();
  }

  const iframe = document.createElement('iframe');
  iframe.id = 'ats-print-frame';
  iframe.style.position = 'fixed';
  iframe.style.top = '-9999px';
  iframe.style.left = '-9999px';
  iframe.style.width = '1px';
  iframe.style.height = '1px';
  iframe.style.border = 'none';

  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document || iframe.contentDocument;
  if (!doc) {
    window.print();
    return;
  }

  doc.open();
  doc.write(htmlContent);
  doc.close();

  // Wait briefly for CSS and typography to layout, then invoke native print
  setTimeout(() => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } catch (e) {
      console.warn('Iframe print fallback to window.print', e);
      window.print();
    } finally {
      // Remove iframe after print dialog dismiss
      setTimeout(() => {
        iframe.remove();
      }, 5000);
    }
  }, 350);
}

