import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const [firstName, lastName] = siteConfig.name.split(" ");

export const Hero: React.FC = () => {
  return (
    <section className="pt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="@container py-8 lg:py-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
            <p className="max-w-md text-balance text-2xl font-bold leading-tight text-white lg:max-w-lg lg:text-3xl">
              {siteConfig.title}
            </p>
            <p className="text-sm text-neutral-400">Available for mobile &amp; web projects</p>
          </div>

          <h1 className="display mt-8 text-[14.8cqw] text-white lg:text-[min(14.8cqw,22svh)]">
            <span className="flex items-end justify-between">
              <span className="block overflow-hidden py-[0.04em]">
                <span className="rise block" style={{ animationDelay: "0.15s" }}>
                  {firstName}{" "}
                </span>
              </span>
              <span className="mb-[0.14em] h-[0.34em] w-[0.34em] shrink-0 bg-signal" aria-hidden="true" />
            </span>
            {/* The pseudo-element carries the red band to both edges of the screen. */}
            <span className="relative block py-[0.1em]">
              <span
                className="wipe absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 bg-signal"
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
            <p className="max-w-lg text-lg leading-relaxed text-neutral-300">
              I build cross-platform mobile apps with{" "}
              <strong className="text-white">Flutter</strong>,{" "}
              <strong className="text-white">Dart</strong> and{" "}
              <strong className="text-white">Firebase</strong>, plus enterprise
              management tools and offline-first architectures.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/projects" className="btn btn-signal">
                View work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="link-rule text-sm font-bold text-white">
                Contact
              </Link>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule text-sm font-bold text-white"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
