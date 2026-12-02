import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { projects, getProjectBySlug } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { GithubIcon, GooglePlayIcon, AppleIcon, GlobeIcon } from "@/components/ui/Icons";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.tagline}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Mobile Case Study`,
      description: project.description,
      images: [
        {
          url: project.coverImage,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  // Find next project
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link href="/projects" className="link-rule inline-flex items-center gap-2 text-sm font-bold text-white">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to all projects</span>
          </Link>
        </div>

        {/* Project Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16 border-t-2 border-white pt-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-white">
              <Badge>{project.category}</Badge>
              {project.company && (
                <Badge>
                  <Building2 className="w-3 h-3" aria-hidden="true" />
                  <span>Company: {project.company}</span>
                </Badge>
              )}
              {project.platforms && (
                <Badge>
                  <Smartphone className="w-3 h-3" aria-hidden="true" />
                  <span>{project.platforms.join(" · ")}</span>
                </Badge>
              )}
              {project.featured && (
                <Badge className="border-signal bg-signal">Featured Work</Badge>
              )}
            </div>

            <h1 className="display text-[1.75rem] break-words text-white sm:text-5xl">
              {project.title}
            </h1>

            <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed">
              {project.tagline}
            </p>

            {/* Metadata Bar */}
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/20 py-4">
              {[
                ["Role", project.role],
                ["Timeline", project.period],
                ["Company", project.company || "Independent"],
                ["Status", project.status],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="text-xs text-neutral-400">{term}</dt>
                  <dd className="text-sm font-bold text-white mt-1">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              {project.appStoreUrl && (
                <Button
                  href={project.appStoreUrl}
                  variant="secondary"
                  target="_blank"
                  icon={<AppleIcon className="w-4 h-4" />}
                >
                  App Store (iOS)
                </Button>
              )}

              {project.playStoreUrl && (
                <Button
                  href={project.playStoreUrl}
                  variant="primary"
                  target="_blank"
                  icon={<GooglePlayIcon className="w-4 h-4" />}
                >
                  Google Play (Android)
                </Button>
              )}

              {project.websiteUrl && (
                <Button
                  href={project.websiteUrl}
                  variant="outline"
                  target="_blank"
                  icon={<GlobeIcon className="w-4 h-4" />}
                >
                  Visit Official Website
                </Button>
              )}

              {project.githubUrl && (
                <Button
                  href={project.githubUrl}
                  variant="secondary"
                  target="_blank"
                  icon={<GithubIcon className="w-4 h-4" />}
                >
                  {project.isPrivate ? "Visit GitHub Profile" : "View Source Code"}
                </Button>
              )}
            </div>

            {project.isPrivate && !project.githubUrl?.includes("/") && (
              <p className="text-xs text-neutral-400">
                Note: Commercial enterprise/production application; proprietary source repository is protected.
              </p>
            )}
          </div>

          {/* Cover Visual */}
          <div className="lg:col-span-5">
            <ViewTransition name={`cover-${project.slug}`} share="auto" default="none">
              <div className="bg-paper p-2">
                <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
                </div>
              </div>
            </ViewTransition>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Description & Features */}
          <div className="lg:col-span-8 space-y-14">
            {/* Overview & Context */}
            <div className="space-y-4">
              <h2 className="display text-xl sm:text-2xl text-white border-t-2 border-white pt-4">Project Overview &amp; My Role</h2>
              <div className="space-y-4 text-neutral-300 leading-relaxed text-base">
                {project.fullDescription.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Role & Scope Highlights */}
            {project.roleScope && (
              <div className="space-y-4">
                <h2 className="display text-xl sm:text-2xl text-white border-t-2 border-white pt-4">Key Responsibilities &amp; Scope of Work</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 text-sm text-neutral-300">
                  {project.roleScope.map((scope) => (
                    <li key={scope} className="border-b border-white/20 py-3">{scope}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Major Contributions Deep Dive (e.g. YasHome Publishing, Maps, Compare) */}
            {project.majorContributions && project.majorContributions.length > 0 && (
              <div className="space-y-6">
                <h2 className="display text-xl sm:text-2xl text-white border-t-2 border-white pt-4">Major Architectural &amp; UI/UX Contributions</h2>

                {project.majorContributions.map((contrib, idx) => (
                  <article key={contrib.title} className="space-y-4 border-b border-white/20 pb-8">
                    <div>
                      <p className="text-xs font-bold text-neutral-400">Contribution 0{idx + 1}</p>
                      <h3 className="text-xl font-black text-white mt-1">{contrib.title}</h3>
                      <p className="text-sm font-bold text-neutral-300 mt-1">{contrib.subtitle}</p>
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed">{contrib.description}</p>

                    {/* Visual Flow Steps (e.g. Property Publishing Step Wizard) */}
                    {contrib.steps && contrib.steps.length > 0 && (
                      <div className="pt-2">
                        <p className="text-xs text-neutral-400 mb-2.5">Visual Publishing Pipeline:</p>
                        <ol className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-white/20 border border-white/20">
                          {contrib.steps.map((step, sIdx) => (
                            <li key={step} className="bg-ink p-3 text-sm font-bold text-white">
                              <span className="mb-1 block text-xs tabular-nums text-neutral-400" aria-hidden="true">
                                {sIdx + 1}
                              </span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {/* Highlights checklist */}
                    {contrib.highlights && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 pt-2 text-sm text-neutral-400">
                        {contrib.highlights.map((h) => (
                          <li key={h} className="flex gap-3">
                            <span className="mt-2.5 h-px w-4 shrink-0 bg-current" aria-hidden="true" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Core Features */}
            <div className="space-y-4">
              <h2 className="display text-xl sm:text-2xl text-white border-t-2 border-white pt-4">Application Features &amp; Capabilities</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {project.features.map((feature) => (
                  <div key={feature.title} className="border-b border-white/20 py-4 space-y-2">
                    <h3 className="text-base font-black text-white">{feature.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Role breakdowns if available (e.g. TeaClass) */}
            {project.adminFeatures && project.teacherFeatures && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  ["Admin Features", project.adminFeatures] as const,
                  ["Teacher Features", project.teacherFeatures] as const,
                ].map(([title, items]) => (
                  <div key={title}>
                    <h3 className="border-b border-white pb-3 text-lg font-black text-white">{title}</h3>
                    <ul className="text-sm text-neutral-300">
                      {items.map((item) => (
                        <li key={item} className="border-b border-white/20 py-2.5">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Screenshots Gallery */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="space-y-6">
                <div className="border-t-2 border-white pt-4">
                  <h2 className="display text-xl sm:text-2xl text-white">
                    Mobile Interface &amp; Screenshot Gallery
                  </h2>
                  <p className="text-sm text-neutral-400 mt-2">
                    {project.galleryImages.length} Screenshots
                  </p>
                </div>
                <ProjectGallery
                  images={project.galleryImages}
                  portraitImages={project.portraitImages}
                  title={project.title}
                />
              </div>
            )}
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-4 space-y-10">
            {/* Tech Stack */}
            <div>
              <h2 className="border-t-2 border-white pt-4 pb-3 text-sm font-black text-white">
                Mobile Technology Stack
              </h2>
              <ul className="flex flex-wrap gap-2 text-white">
                {project.technologies.map((tech) => (
                  <li key={tech}><Badge>{tech}</Badge></li>
                ))}
              </ul>
            </div>

            {/* Architecture Highlights */}
            {project.architecture && (
              <div>
                <h2 className="border-t-2 border-white pt-4 pb-2 text-sm font-black text-white">
                  Architecture &amp; Tools
                </h2>
                <ul className="text-sm text-neutral-300">
                  {project.architecture.map((arch) => (
                    <li key={arch} className="border-b border-white/20 py-2.5">{arch}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Project Specifications */}
            {project.stats && (
              <div>
                <h2 className="border-t-2 border-white pt-4 pb-2 text-sm font-black text-white">
                  Specifications
                </h2>
                <dl>
                  {project.stats.map((stat) => (
                    <div key={stat.label} className="flex justify-between gap-4 border-b border-white/20 py-2.5 text-sm">
                      <dt className="text-neutral-400">{stat.label}</dt>
                      <dd className="text-right font-bold text-white">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {/* Official Store Links */}
            {(project.appStoreUrl || project.playStoreUrl || project.websiteUrl) && (
              <div>
                <h2 className="border-t-2 border-white pt-4 pb-2 text-sm font-black text-white">
                  Verified Official Links
                </h2>
                {[
                  { href: project.appStoreUrl, label: "Apple App Store", Icon: AppleIcon },
                  { href: project.playStoreUrl, label: "Google Play Store", Icon: GooglePlayIcon },
                  { href: project.websiteUrl, label: "Official Platform Website", Icon: GlobeIcon },
                ].map(({ href, label, Icon }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between border-b border-white/20 px-2 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-ink"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4" />
                        {label}
                      </span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : null
                )}
              </div>
            )}
          </div>
        </div>

        {/* Next Project Footer Switcher */}
        <div className="mt-20 border-t-2 border-white">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between gap-4 border-b border-white/20 py-8 px-2 text-white transition-colors hover:bg-signal sm:px-4"
          >
            <span className="min-w-0">
              <span className="block text-sm font-bold">Next Project</span>
              <span className="display mt-2 block text-2xl break-words sm:text-4xl">
                {nextProject.title}
              </span>
              <span className="mt-2 block text-sm text-neutral-300 group-hover:text-white">
                {nextProject.tagline}
              </span>
            </span>
            <ArrowRight className="w-6 h-6 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
