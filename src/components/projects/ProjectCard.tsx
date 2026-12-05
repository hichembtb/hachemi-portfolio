"use client";

import React from "react";
import Link from "next/link";
import { Project } from "@/types";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { ArrowUpRight, Lock } from "lucide-react";
import { getProjectLinks } from "@/components/projects/projectLinks";
import { useShot } from "@/components/projects/shot/ShotProvider";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  /** Columns taken in the 12-column grid of non-featured projects. */
  span?: 5 | 7 | 12;
  /** Puts the artwork on the right in side-by-side layouts. */
  reversed?: boolean;
}

const defaultSheetColor = "#181818";

const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => {
  const links = getProjectLinks(project);

  return (
    // Above the stretched case-study link so each icon stays clickable
    <div className="relative z-20 flex items-center gap-2">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} for ${project.title}`}
          title={label}
          className="ui-icon-button p-3 bg-fg/10 hover:bg-fg hover:text-canvas text-fg transition-colors"
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
      {project.isPrivate && links.length === 0 && (
        <span title="Private client project" className="p-3 text-fg/70">
          <Lock className="w-4 h-4" />
        </span>
      )}
    </div>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featured = false,
  span = 5,
  reversed = false,
}) => {
  const shot = useShot();
  const sideBySide = featured || span === 12;
  const platforms = project.platforms?.join(" · ") ?? project.status;
  const technologyLimit = featured ? 5 : 4;
  const hiddenTechnologies = project.technologies.length - technologyLimit;

  return (
    <article
      style={{ "--sheet": project.showcase?.color ?? defaultSheetColor } as React.CSSProperties}
      data-companion-look
      className={`ui-card group relative isolate flex bg-(--sheet) h-full flex-col gap-6 p-5 sm:p-8 text-fg ring-1 ring-inset ring-fg/15 transition-[translate] duration-500 ease-out motion-safe:hover:-translate-y-2.5 motion-safe:focus-within:-translate-y-2.5 motion-safe:active:scale-[0.99] ${
        sideBySide ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-signal motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-x-100 group-focus-within:scale-x-100"
      />

      <div className={`ui-card-art ${sideBySide ? `lg:col-span-7 ${reversed ? "lg:order-last" : ""}` : ""}`}>
        <ProjectArtwork
          project={project}
          className={!featured && span !== 5 ? "lg:aspect-[16/10]" : ""}
          sizes={
            sideBySide || span === 7
              ? "(max-width: 1024px) 92vw, 640px"
              : "(max-width: 768px) 92vw, 600px"
          }
        />
      </div>

      <div className={`flex flex-1 flex-col gap-4 ${sideBySide ? "lg:col-span-5" : ""}`}>
        <p className="text-sm text-fg/70">
          {featured && "Featured · "}
          {project.category}
          {platforms !== project.category && ` · ${platforms}`}
        </p>

        <h3
          className={`display break-words ${
            featured ? "text-3xl sm:text-5xl lg:text-4xl xl:text-5xl" : "text-2xl sm:text-3xl"
          }`}
        >
          {/* The ::after stretches this link over the whole sheet */}
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:z-10"
            onPointerEnter={shot?.preload}
            onFocus={shot?.preload}
            onClick={(event) => {
              // Modified and middle clicks keep opening the case study.
              if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              shot?.shoot(project, event);
            }}
          >
            {project.title}
          </Link>
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-fg/85">
          {featured ? project.description : project.tagline}
        </p>

        {featured && project.highlights && (
          <ul className="space-y-2 border-t border-fg/15 pt-4 text-sm text-fg/80">
            {project.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        <p className="text-xs text-fg/65">
          {project.period} · {project.role}
          {project.company && ` · ${project.company}`}
        </p>

        <p className="text-xs text-fg/80">
          {project.technologies.slice(0, technologyLimit).join(" / ")}
          {hiddenTechnologies > 0 && ` / +${hiddenTechnologies} more`}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-semibold">
            Open project
            <ArrowUpRight className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
          </span>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
};
