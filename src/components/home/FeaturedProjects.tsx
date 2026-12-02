"use client";

import React, { useState, useMemo } from "react";
import { projects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Layers } from "lucide-react";

export const FeaturedProjects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = ["All", "Mobile App", "Enterprise", "Open Source"];

  const filteredProjects = useMemo(
    () =>
      selectedCategory === "All"
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );
  const hasFeatured = filteredProjects.some((p) => p.featured);

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            badge="Selected Works"
            badgeVariant="cyan"
            title="Featured Projects & Case Studies"
            subtitle="Explore real-world mobile applications and enterprise platforms engineered with Flutter, Firebase, and clean architecture."
            className="mb-0"
          />

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md self-start md:self-auto">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-sky-500/20 text-sky-300 border border-sky-500/30 shadow-sm"
                    : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <ProjectShowcase
          projects={filteredProjects}
          moreHeader={
            hasFeatured && (
              <div className="pt-8 border-t border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-sky-400" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    More Projects & Applications
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Enterprise tools, academic prototypes, and open-source applications.
                </p>
              </div>
            )
          }
        />

        {/* View All Projects Action */}
        <div className="mt-14 text-center">
          <Button
            href="/projects"
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="w-4 h-4 text-sky-400" />}
          >
            Explore All Project Details
          </Button>
        </div>
      </div>
    </section>
  );
};
