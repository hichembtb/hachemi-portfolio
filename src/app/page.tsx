import { archivo } from "@/app/fonts";
import { Hero } from "@/components/home/Hero";
import { StatsOverview } from "@/components/home/StatsOverview";
import { HomeSectionHeading } from "@/components/home/HomeSectionHeading";
import { ProjectWheel } from "@/components/home/ProjectWheel";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { HomeSkills } from "@/components/home/HomeSkills";
import { HomeExperience } from "@/components/home/HomeExperience";
import { HomeContact } from "@/components/home/HomeContact";

export default function HomePage() {
  return (
    <div className={`editorial ${archivo.variable} bg-ink`}>
      <Hero />
      <StatsOverview />
      <div className="max-w-7xl mx-auto px-4 pt-20 text-white sm:px-6 lg:px-8">
        <HomeSectionHeading index="01" title="Selected work" />
      </div>
      <ProjectWheel />
      <div id="gallery" className="scroll-mt-24">
        <FeaturedProjects />
      </div>
      <HomeSkills />
      <HomeExperience />
      <HomeContact />
    </div>
  );
}
