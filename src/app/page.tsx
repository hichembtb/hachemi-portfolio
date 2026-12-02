import { Hero } from "@/components/home/Hero";
import { StatsOverview } from "@/components/home/StatsOverview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectWheel } from "@/components/home/ProjectWheel";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { SkillsOverview } from "@/components/home/SkillsOverview";
import { HomeExperience } from "@/components/home/HomeExperience";
import { HomeContact } from "@/components/home/HomeContact";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <StatsOverview />
      <div className="max-w-7xl mx-auto px-4 pt-20 text-white sm:px-6 lg:px-8">
        <SectionHeading label="01" title="Selected work" />
      </div>
      <ProjectWheel />
      <div id="gallery" className="scroll-mt-24">
        <FeaturedProjects />
      </div>
      <SkillsOverview label="02" title="Skills & tools" />
      <HomeExperience />
      <HomeContact />
    </div>
  );
}
