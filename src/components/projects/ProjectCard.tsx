import React from "react";
import Link from "next/link";
import { Project } from "@/types";
import { ProjectArtwork } from "@/components/projects/ProjectArtwork";
import { ArrowUpRight, Lock } from "lucide-react";
import { GithubIcon, GooglePlayIcon, AppleIcon, GlobeIcon } from "@/components/ui/Icons";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  /** Columns taken in the 12-column grid of non-featured projects. */
  span?: 5 | 7 | 12;
  /** Puts the artwork on the right in side-by-side layouts. */
  reversed?: boolean;
}

export const categoryVariantMap: Record<string, "cyan" | "emerald" | "violet" | "amber" | "neutral"> = {
  "Mobile App": "cyan",
  "Enterprise": "amber",
  "Open Source": "emerald",
  "Utility": "violet",
};

const defaultSheetColor = "#181818";

const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => {
  const links = [
    { href: project.websiteUrl, label: "Official website", Icon: GlobeIcon },
    { href: project.appStoreUrl, label: "App Store", Icon: AppleIcon },
    { href: project.playStoreUrl, label: "Google Play", Icon: GooglePlayIcon },
    { href: project.githubUrl, label: "GitHub", Icon: GithubIcon },
  ].filter((link) => link.href);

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
          className="p-3 rounded-full bg-white/10 hover:bg-white hover:text-black text-white transition-colors"
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
      {project.isPrivate && links.length === 0 && (
        <span title="Private client project" className="p-3 text-white/70">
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
  const sideBySide = featured || span === 12;
  const platforms = project.platforms?.join(" · ") ?? project.status;
  const technologyLimit = featured ? 5 : 4;
  const hiddenTechnologies = project.technologies.length - technologyLimit;

  return (
    <article
      style={{ backgroundColor: project.showcase?.color ?? defaultSheetColor }}
      className={`group relative isolate flex h-full flex-col gap-6 rounded-3xl p-5 sm:p-8 text-white shadow-lg shadow-black/30 ring-1 ring-inset ring-white/10 transition-[translate,box-shadow] duration-500 ease-out hover:shadow-2xl hover:shadow-black/70 focus-within:shadow-2xl motion-safe:hover:-translate-y-2.5 motion-safe:focus-within:-translate-y-2.5 motion-safe:active:scale-[0.99] ${
        sideBySide ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10" : ""
      }`}
    >
      <div className={sideBySide ? `lg:col-span-7 ${reversed ? "lg:order-last" : ""}` : ""}>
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
        <p className="text-sm text-white/70">
          {featured && "Featured · "}
          {project.category}
          {platforms !== project.category && ` · ${platforms}`}
        </p>

        <h3
          className={`font-bold tracking-tight leading-[0.95] ${
            featured ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl"
          }`}
        >
          {/* The ::after stretches this link over the whole sheet */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:z-10 after:rounded-3xl">
            {project.title}
          </Link>
        </h3>

        <p className="text-sm sm:text-base leading-relaxed text-white/85">
          {featured ? project.description : project.tagline}
        </p>

        {featured && project.highlights && (
          <ul className="space-y-2 border-t border-white/15 pt-4 text-sm text-white/80">
            {project.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        <p className="text-xs text-white/65">
          {project.period} · {project.role}
          {project.company && ` · ${project.company}`}
        </p>

        <p className="text-xs text-white/80">
          {project.technologies.slice(0, technologyLimit).join(" / ")}
          {hiddenTechnologies > 0 && ` / +${hiddenTechnologies} more`}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <span aria-hidden="true" className="inline-flex items-center gap-1.5 text-sm font-semibold">
            View case study
            <ArrowUpRight className="w-4 h-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
          </span>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
};
