"use client";

import React, { useState, useMemo } from "react";
import { projects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6 border-t border-white/20 pt-8">
          <h3 className="display text-2xl sm:text-3xl text-white max-w-xl">
            Projects &amp; case studies
          </h3>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`border-b-2 pb-1 text-sm font-bold transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? "border-signal text-white"
                    : "border-transparent text-neutral-400 hover:text-white"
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
              <div className="pt-8 border-t border-white/20">
                <h3 className="display text-xl sm:text-2xl text-white">
                  More projects &amp; applications
                </h3>
                <p className="text-sm text-neutral-400 mt-2">
                  Enterprise tools, academic prototypes, and open-source applications.
                </p>
              </div>
            )
          }
        />

        <div className="mt-14">
          <Link href="/projects" className="btn btn-line text-white">
            Explore all project details
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
