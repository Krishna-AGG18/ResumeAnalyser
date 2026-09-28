# 🌐 Frontend Codebase Map (`frontend/`)

> **Next.js 14 & React 18 Web Application**  
> Comprehensive guide to all frontend pages, components, services, and design assets in `frontend/`.

---

## 📂 Directory & File Overview

```text
frontend/
├── app/                          # Next.js App Router structure & main application layout
│   ├── layout.tsx                # Root HTML layout, font setup, & meta headers
│   ├── page.tsx                  # Landing page & main feature section coordinator
│   └── globals.css               # Global CSS design tokens, glassmorphism, & animations
├── components/
│   └── ui/                       # UI visual components & interactive views
│       ├── navbar.tsx            # Top navigation bar with branding & CTA buttons
│       ├── hero.tsx              # Hero header section with action triggers
│       ├── builder-section.tsx   # Interactive Resume Builder interface
│       ├── pipeline-section.tsx  # Document ingestion & parsing pipeline view
│       ├── semantic-matching.tsx # Visual semantic vector space & match breakdown
│       ├── skill-gap-section.tsx # Skill gap cards (Matched, Missing, & Related skills)
│       ├── compatibility-section.tsx # Composite signal score breakdown & progress bars
│       ├── action-section.tsx    # Resume optimization & bullet point refinement preview
│       ├── unified-pipeline.tsx  # End-to-end interactive journey flow
│       ├── problem-section.tsx   # Problem statement & ATS vs NLP comparison
│       ├── marquee.tsx           # Scrolling technology badge marquee
│       ├── PixelBlast.tsx        # Canvas pixel particle visual background effect
│       ├── MoltenMetal.tsx       # WebGL dynamic fluid canvas background effect
│       ├── Silk.tsx              # Shader silk wave background animation
│       └── ScrambledText.tsx     # Cyberpunk text decoding animation component
├── services/
│   └── api.ts                    # Typed API client fetch wrapper connecting UI to Express backend
├── src/
│   └── main.tsx                  # Client entry point
├── package.json                  # Next.js, React, Tailwind CSS, Lucide Icons, Recharts, Framer Motion
├── tailwind.config.ts            # Tailwind color palette, gradients, & custom keyframes
└── vite.config.mts               # Vite build configuration
```

---

## 📑 File-by-File Detailed Responsibilities

### `services/api.ts`
- **Purpose**: API Client Service communicating with Express backend (`http://localhost:5000/api`).
- **Interfaces**:
  - `AnalysisResponse`: Score breakdown, matched skills, missing skills, related skills, recommendations.
- **Methods**:
  - `uploadResume(file)`: Uploads PDF/DOCX file to `POST /api/resumes/upload`.
  - `matchResumeAndJob(resumeText, jobDescription)`: Posts texts to `POST /api/analyze/match` and returns typed analysis response.

### `app/page.tsx`
- **Purpose**: Main application page component.
- **Responsibilities**: Orchestrates section components (`Navbar`, `Hero`, `BuilderSection`, `PipelineSection`, `SemanticMatching`, `SkillGapSection`, `CompatibilitySection`, `ActionSection`, `UnifiedPipeline`).

### `components/ui/builder-section.tsx`
- **Purpose**: Interactive Resume Builder form view.
- **Responsibilities**: Allows structured editing of Personal Info, Work Experience, Education, Projects, and Technical Skills.

### `components/ui/pipeline-section.tsx`
- **Purpose**: Document ingestion & parsing visualization.
- **Responsibilities**: Drag-and-drop file upload zone (PDF, DOCX, TXT) and extracted sections viewer.

### `components/ui/semantic-matching.tsx`
- **Purpose**: Visual presentation of semantic vector space matching.
- **Responsibilities**: Displays side-by-side comparison of resume phrases vs job requirements with cosine similarity scores.

### `components/ui/skill-gap-section.tsx`
- **Purpose**: Skill Gap analysis cards.
- **Responsibilities**: Displays 3 distinct category cards: Matched Skills (Green), Missing Skills (Red/Rose), and Related Skills (Indigo).

### `components/ui/compatibility-section.tsx`
- **Purpose**: Composite score breakdown view.
- **Responsibilities**: Renders central compatibility score percentage (0-100%) and 5 component signal bars (Skill, Semantic, Experience, Keyword, Education).

### `components/ui/action-section.tsx`
- **Purpose**: Explainable resume recommendations & bullet point optimizer.
- **Responsibilities**: Shows before-and-after bullet point transformation previews and actionable optimization advice.

### `components/ui/unified-pipeline.tsx`
- **Purpose**: Step-by-step user journey walkthrough visualizer.

### `components/ui/navbar.tsx`
- **Purpose**: Navigation bar with brand logo, quick links, and action buttons.

### `components/ui/PixelBlast.tsx`, `MoltenMetal.tsx`, `Silk.tsx`
- **Purpose**: Canvas WebGL & particle visual background shaders for visual aesthetics.

### `components/ui/ScrambledText.tsx`
- **Purpose**: Text decoding animation effect for headings.
