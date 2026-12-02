import { Hero } from "@/components/home/Hero";
import { StatsOverview } from "@/components/home/StatsOverview";
import { ProjectWheel } from "@/components/home/ProjectWheel";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsOverview } from "@/components/home/SkillsOverview";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { CallToAction } from "@/components/home/CallToAction";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <StatsOverview />
      <ProjectWheel />
      <div id="gallery" className="scroll-mt-24">
        <FeaturedProjects />
      </div>
      <SkillsOverview />
      <ExperienceTimeline />
      <CallToAction />
    </div>
  );
}
