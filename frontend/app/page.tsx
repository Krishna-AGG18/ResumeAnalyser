import Navbar from "@/components/ui/navbar";
import Hero from "@/components/ui/hero";
import Marquee from "@/components/ui/marquee";
import IntelligenceTransition from "@/components/ui/intelligence-transition";
import ProblemSection from "@/components/ui/problem-section";
import PipelineSection from "@/components/ui/pipeline-section";
import SemanticMatching from "@/components/ui/semantic-matching";
import CompatibilitySection from "@/components/ui/compatibility-section";
import SkillGapSection from "@/components/ui/skill-gap-section";
import ActionSection from "@/components/ui/action-section";
import BuilderSection from "@/components/ui/builder-section";

interface HomeProps {
  onOpenDashboard?: () => void;
}

export default function Home({ onOpenDashboard }: HomeProps) {
  return (
    <main className="w-full min-h-screen bg-black text-white flex flex-col relative pt-6">
      <div className="w-full max-w-7xl mx-auto relative z-50">
        <Navbar onOpenDashboard={onOpenDashboard} />
      </div>
      
      <div className="flex flex-col w-full flex-1 relative z-10">
        <Hero onOpenDashboard={onOpenDashboard} />
        <div className="relative z-50 bg-black">
          <Marquee />
        </div>
        <IntelligenceTransition />
        <ProblemSection />
        <PipelineSection />
        <SemanticMatching />
        <CompatibilitySection />
        <SkillGapSection />
        <ActionSection />
        <BuilderSection onOpenDashboard={onOpenDashboard} />
      </div>
    </main>
  );
}
