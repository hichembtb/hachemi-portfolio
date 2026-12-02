"use client";

import React, { useState, useMemo } from "react";
import { projects } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryFilter } from "@/components/projects/CategoryFilter";
import { Search } from "lucide-react";

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const isDefaultView = selectedCategory === "All" && searchQuery === "";

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          label="Portfolio Catalog"
          title="Projects & Applications"
          subtitle="Explore detailed case studies of production mobile apps, enterprise suites, and open-source tools built with Flutter and Firebase."
          className="text-white"
        />

        {/* Search & Filter Bar */}
        <div className="mb-10 flex flex-col gap-6 border-b border-white/20 pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-xl">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project name, tech (Flutter, Firebase, Hive)..."
              aria-label="Search projects"
              className="field !pl-10"
            />
          </div>

          <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} />
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-sm text-neutral-400 mb-6 tabular-nums">
          <span aria-live="polite">Showing {filteredProjects.length} of {projects.length} projects</span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="link-rule font-bold text-white cursor-pointer"
            >
              Clear search
            </button>
          )}
        </div>

        {/* Projects Display */}
        {filteredProjects.length > 0 ? (
          <ProjectShowcase
            projects={filteredProjects}
            featuredHeader={
              isDefaultView && (
                <h2 className="display text-xl sm:text-2xl text-white">
                  Featured Work &amp; Flagship Projects
                </h2>
              )
            }
            moreHeader={
              isDefaultView && (
                <div className="space-y-2 pt-10 border-t border-white/20">
                  <h2 className="display text-xl sm:text-2xl text-white">
                    More Projects &amp; Applications
                  </h2>
                  <p className="text-sm text-neutral-400">
                    Enterprise tools, client accounting suites, and open-source applications.
                  </p>
                </div>
              )
            }
          />
        ) : (
          <div className="border-y border-white/20 py-16">
            <h2 className="display text-xl text-white mb-3">No matching projects found</h2>
            <p className="text-sm text-neutral-400 mb-6">
              Try adjusting your search query or selecting &quot;All&quot; categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="btn btn-signal"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
