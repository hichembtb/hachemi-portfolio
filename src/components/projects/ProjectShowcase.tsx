import React from "react";
import { Project } from "@/types";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ShotProvider } from "@/components/projects/shot/ShotProvider";

interface ProjectShowcaseProps {
  projects: Project[];
  featuredHeader?: React.ReactNode;
  moreHeader?: React.ReactNode;
}

// Rows alternate 7/5 and 5/7; a project left alone on its row takes all 12.
const spanFor = (index: number, count: number): 5 | 7 | 12 => {
  if (index === count - 1 && count % 2 === 1) return 12;
  return index % 4 === 0 || index % 4 === 3 ? 7 : 5;
};

const spanClass = {
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  12: "md:col-span-2 lg:col-span-12",
};

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  projects,
  featuredHeader,
  moreHeader,
}) => {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <ShotProvider>
      <div className="space-y-16">
        {featured.length > 0 && (
          // Extra top room for artwork that breaks out of its sheet
          <div className="space-y-12 pt-4">
            {featuredHeader}
            {featured.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                featured
                reversed={index % 2 === 1}
              />
            ))}
          </div>
        )}

        {others.length > 0 && (
          <div className="space-y-8">
            {moreHeader}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
              {others.map((project, index) => {
                const span = spanFor(index, others.length);

                return (
                  <div key={project.slug} className={spanClass[span]}>
                    <ProjectCard project={project} span={span} />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </ShotProvider>
  );
};
