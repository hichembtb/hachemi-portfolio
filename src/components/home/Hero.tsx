import React from "react";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const [firstName, lastName] = siteConfig.name.split(" ");
const peek = projects[0];

export const Hero: React.FC = () => {
  return (
    <section className="ui-hero pt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ui-hero-grid @container py-8 lg:py-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
            <p className="max-w-md text-balance text-2xl font-bold leading-tight text-fg lg:max-w-lg lg:text-3xl">
              {siteConfig.title}
            </p>
            <p className="text-sm text-fg-400">Available for mobile &amp; web projects</p>
          </div>

          <h1 className="ui-hero-title display mt-8 text-[14.8cqw] text-fg lg:text-[min(14.8cqw,22svh)]">
            <span className="flex items-end justify-between">
              <span className="ui-hero-first block overflow-hidden py-[0.04em]">
                <span className="rise block" style={{ animationDelay: "0.15s" }}>
                  {firstName}{" "}
                </span>
              </span>
              <span className="ui-hero-square mb-[0.14em] h-[0.34em] w-[0.34em] shrink-0 bg-signal" aria-hidden="true" />
            </span>
            {/* The pseudo-element carries the red band to both edges of the screen. */}
            <span className="ui-hero-last relative block py-[0.1em]">
              <span
                className="ui-hero-band wipe absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-signal"
                aria-hidden="true"
              />
              <span className="relative block overflow-hidden py-[0.02em]">
                <span className="rise block" style={{ animationDelay: "0.25s" }}>
                  {lastName}
                </span>
              </span>
            </span>
          </h1>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <p className="max-w-lg text-lg leading-relaxed text-fg-300">
              I build cross-platform mobile apps with{" "}
              <strong className="text-fg">Flutter</strong>,{" "}
              <strong className="text-fg">Dart</strong> and{" "}
              <strong className="text-fg">Firebase</strong>, plus enterprise
              management tools and offline-first architectures.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/projects" className="btn btn-signal">
                View work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="link-rule text-sm font-bold text-fg">
                Contact
              </Link>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule text-sm font-bold text-fg"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Only some themes show this. Lazy, so a hidden one is never downloaded. */}
          <Link href={`/projects/${peek.slug}`} className="ui-hero-peek hidden">
            <span className="ui-window-bar" aria-hidden="true" />
            <span className="relative block aspect-[4/3]">
              <Image src={peek.coverImage} alt="" fill sizes="420px" className="object-contain" />
            </span>
            <span className="ui-hero-caption">
              {peek.title} · {peek.platforms?.join(" · ")}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};
