"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Volume2, VolumeX, X } from "lucide-react";
import { Project } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { getProjectLinks } from "@/components/projects/projectLinks";
import { isSoundOn, setSoundOn } from "./sound";

interface ProjectDossierProps {
  project: Project;
  titleId: string;
  onClose: () => void;
}

const heading = "ui-subheading border-t-2 border-fg pt-4 pb-3 text-sm font-black text-fg";

export const ProjectDossier: React.FC<ProjectDossierProps> = ({ project, titleId, onClose }) => {
  const [sound, setSound] = useState(isSoundOn);
  const links = getProjectLinks(project);
  const portraits = project.galleryImages.filter((src) => project.portraitImages?.includes(src));
  const heroes = portraits.length > 0 ? portraits.slice(0, 3) : project.galleryImages.slice(0, 2);
  const scope = project.roleScope ?? project.fullDescription;

  const toggleSound = () => {
    setSoundOn(!sound);
    setSound(!sound);
  };

  return (
    <div className="ui-dossier mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <div data-shot-rise className="ui-dossier-bar sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-fg bg-canvas py-3">
        <p className="text-sm text-fg/70">
          {project.category} · {project.platforms?.join(" · ") ?? project.status} · {project.period}
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label="Shot sound effects"
            title={sound ? "Sound on" : "Sound off"}
            className="ui-sound cursor-pointer border border-fg/40 p-3 transition-colors hover:bg-fg hover:text-canvas"
          >
            {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
          <button type="button" onClick={onClose} className="btn btn-signal">
            Close
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-10 pt-8">
        <div className="space-y-4">
          <div className="overflow-hidden">
            <h2 id={titleId} data-shot-title className="display pb-1 text-4xl break-words sm:text-7xl">
              {project.title}
            </h2>
          </div>
          <p data-shot-rise className="max-w-3xl leading-relaxed text-fg/85">
            {project.description}
          </p>
        </div>

        {heroes.length > 0 && (
          <div className={`grid gap-2 sm:gap-6 ${portraits.length > 0 ? "grid-cols-3" : "grid-cols-2"}`}>
            {heroes.map((src, index) => (
              <div
                key={src}
                data-shot-frame
                className={`relative overflow-hidden bg-paper ${portraits.length > 0 ? "aspect-[9/16]" : "aspect-video"}`}
              >
                <Image
                  src={src}
                  alt={`${project.title} screenshot ${index + 1}`}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 33vw, 320px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div data-shot-rise className="grid gap-10 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <h3 className={heading}>
              My role: {project.role}
              {project.company && ` at ${project.company}`}
            </h3>
            <ul className="text-sm leading-relaxed text-fg-300">
              {scope.map((item) => (
                <li key={item} className="border-b border-fg/20 py-3">{item}</li>
              ))}
            </ul>
          </section>

          <div className="space-y-10 lg:col-span-5">
            <section>
              <h3 className={heading}>Technologies</h3>
              <ul className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology}><Badge>{technology}</Badge></li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className={heading}>Links</h3>
              {links.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 border-b border-fg/20 px-2 py-3.5 text-sm font-bold transition-colors hover:bg-fg hover:text-canvas"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              ))}
              {links.length === 0 && (
                <p className="text-sm text-fg-400">
                  {project.isPrivate ? "Private client project" : "No public links"}
                </p>
              )}
            </section>
          </div>
        </div>

        <section data-shot-rise>
          <h3 className={heading}>Screenshots</h3>
          <ProjectGallery images={project.galleryImages} portraitImages={project.portraitImages} title={project.title} />
        </section>

        {/* replace: Back from the case study returns to the gallery, not to this overlay */}
        <Link data-shot-rise replace href={`/projects/${project.slug}`} className="btn btn-signal w-full">
          Read the full case study
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};
