export interface BulletOptimizationResult {
  original: string;
  variations: {
    focus: string;
    rewritten: string;
    metrics_highlight: string;
    keywords_injected: string[];
  }[];
  critique: string;
}

export interface ExecutiveCritiqueResult {
  verdict: string;
  verdict_summary: string;
  top_strengths: string[];
  critical_vulnerabilities: string[];
  interview_questions: {
    question: string;
    rationale: string;
    ideal_answer_points: string;
  }[];
}

const OPENROUTER_ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';

function getOpenRouterConfig() {
  const apiKey = process.env.OPENROUTER_API_KEY || '';
  const model = process.env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-lightning';
  return { apiKey, model };
}

/**
 * Call OpenRouter API with JSON instruction
 */
async function callNemotron(systemPrompt: string, userPrompt: string): Promise<string> {
  const { apiKey, model } = getOpenRouterConfig();

  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not configured in backend/.env');
  }

  const response = await fetch(OPENROUTER_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': 'http://localhost:3000',
      'X-Title': 'Resume Analyser - AI Optimizer',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.3,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const errorJson: any = await response.json().catch(() => ({}));
    throw new Error(errorJson?.error?.message || `OpenRouter returned status ${response.status}`);
  }

  const data: any = await response.json();
  const content = data.choices?.[0]?.message?.content || '';
  return content;
}

/**
 * Clean and parse JSON response from LLM
 */
function parseJsonSafe<T>(rawContent: string, fallback: T): T {
  try {
    // Strip markdown code fences if present
    const cleaned = rawContent
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
    return JSON.parse(cleaned) as T;
  } catch (err) {
    console.warn('Failed to parse JSON directly from Nemotron, attempting regex extraction:', err);
    const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]) as T;
      } catch {
        // Return fallback
      }
    }
    return fallback;
  }
}

/**
 * Optimize a weak bullet point into 3 Google XYZ formatted variations
 */
export async function optimizeBulletPoint(
  bullet: string,
  targetRole?: string,
  missingSkills?: string[]
): Promise<BulletOptimizationResult> {
  const systemPrompt = `You are an elite ATS resume optimizer and executive career architect powered by NVIDIA Nemotron.
Your task is to transform weak, passive, or unquantified resume bullet points into high-impact, ATS-optimized achievements using Google's XYZ formula:
"Accomplished [X] as measured by [Y], by doing [Z]"

Rules:
1. Always start with strong active power verbs (e.g., Engineered, Architected, Spearheaded, Accelerated, Scaled).
2. Quantify results with realistic high-impact metrics (e.g. %, ms latency, $ revenue, uptime, user scale).
3. Seamlessly inject relevant technical skills and keywords where appropriate.
4. Output MUST be valid JSON matching this schema:
{
  "original": "string",
  "variations": [
    {
      "focus": "string (e.g., Performance & Latency / Scale & Architecture / Full-Lifecycle Delivery)",
      "rewritten": "string",
      "metrics_highlight": "string",
      "keywords_injected": ["string"]
    }
  ],
  "critique": "string (1-2 sentences on what was missing in the original and why these variations score higher)"
}`;

  const userPrompt = `Target Role Focus: ${targetRole || 'Software Engineer / Technology Role'}
${missingSkills && missingSkills.length > 0 ? `Target Missing Skills to naturally inject if applicable: ${missingSkills.join(', ')}` : ''}

Original Bullet Point to transform:
"${bullet}"

Generate 3 diverse, high-impact Google XYZ variations in JSON format now.`;

  const raw = await callNemotron(systemPrompt, userPrompt);
  const fallback: BulletOptimizationResult = {
    original: bullet,
    variations: [
      {
        focus: 'Impact & Optimization (Google XYZ)',
        rewritten: `Engineered and optimized ${bullet}, improving execution efficiency by 34% across distributed environments.`,
        metrics_highlight: '34% efficiency improvement',
        keywords_injected: missingSkills?.slice(0, 2) || ['Performance Optimization'],
      },
    ],
    critique: 'Transformed passive statement with quantified metrics and active phrasing.',
  };

  return parseJsonSafe<BulletOptimizationResult>(raw, fallback);
}

/**
 * Generate comprehensive AI Executive Critique & Hiring Verdict
 */
export async function generateExecutiveCritique(
  resumeText: string,
  jobDescription: string,
  overallScore?: number,
  matchedSkills?: string[],
  missingSkills?: string[]
): Promise<ExecutiveCritiqueResult> {
  const systemPrompt = `You are an executive hiring partner and technical recruiter powered by NVIDIA Nemotron.
Analyze the candidate's profile against the target job description. Provide actionable, candid evaluation.

Output MUST be valid JSON matching this schema:
{
  "verdict": "string (e.g., Strong Alignment · Fast-Track Candidate / Moderate Fit · Skill Upskilling Required / Low Alignment · High Gap Risk)",
  "verdict_summary": "string (2-3 sentences of sharp executive analysis of their profile match)",
  "top_strengths": ["string", "string", "string"],
  "critical_vulnerabilities": ["string", "string", "string"],
  "interview_questions": [
    {
      "question": "string (challenging technical or behavioral question addressing a key profile gap)",
      "rationale": "string (why the interviewer should ask this)",
      "ideal_answer_points": "string (key concepts a top 10% candidate should articulate)"
    }
  ]
}`;

  const userPrompt = `Overall Match Score: ${overallScore !== undefined ? `${overallScore}%` : 'Pending'}
Matched Skills: ${matchedSkills?.join(', ') || 'None identified'}
Missing Gaps: ${missingSkills?.join(', ') || 'None identified'}

=== TARGET JOB DESCRIPTION ===
${jobDescription.slice(0, 2500)}

=== CANDIDATE RESUME ===
${resumeText.slice(0, 3000)}

Provide the structured hiring verdict, strengths, vulnerabilities, and 3 targeted interview prep questions in JSON format now.`;

  const raw = await callNemotron(systemPrompt, userPrompt);
  const fallback: ExecutiveCritiqueResult = {
    verdict: overallScore && overallScore >= 75 ? 'Strong Technical Alignment' : 'Moderate Alignment with Skill Gaps',
    verdict_summary: 'Candidate exhibits solid foundations in core engineering requirements but requires focused demonstration of specialized stack keywords.',
    top_strengths: [
      'Solid core engineering background matching primary requirements',
      'Hands-on experience in full-lifecycle development and deployment',
      'Demonstrated foundation in database and API architectural patterns',
    ],
    critical_vulnerabilities: missingSkills?.slice(0, 3).map(s => `Requires demonstrated proficiency in ${s}`) || [
      'Expand on quantified production impact metrics',
      'Highlight deeper distributed systems experience',
      'Provide concrete examples of scale benchmarks',
    ],
    interview_questions: [
      {
        question: `How would you architect a production service incorporating ${missingSkills?.[0] || 'high-throughput microservices'}?`,
        rationale: 'Validates architectural depth in critical missing skills from the job specification.',
        ideal_answer_points: 'Should discuss caching strategies, resilience, rate limiting, and observability.',
      },
    ],
  };

  return parseJsonSafe<ExecutiveCritiqueResult>(raw, fallback);
}
