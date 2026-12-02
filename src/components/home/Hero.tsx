import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const nameLines = siteConfig.name.split(" ");

/** One copy of the name. Two are stacked so it turns to outline over the red column. */
const NameLines: React.FC = () => (
  <>
    {nameLines.map((line, index) => (
      <span key={line} className="block overflow-hidden py-[0.02em]">
        <span className="rise block" style={{ animationDelay: `${0.15 + index * 0.1}s` }}>
          {line}{" "}
        </span>
      </span>
    ))}
  </>
);

export const Hero: React.FC = () => {
  return (
    <section className="pt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* --col is where the red column starts on large screens. */}
        <div className="@container relative flex flex-col py-8 lg:py-6 lg:[--col:58%]">
          <div
            className="wipe absolute inset-y-0 left-(--col) right-0 hidden bg-signal lg:block"
            aria-hidden="true"
          />

          <div className="relative max-w-xs lg:absolute lg:left-0 lg:top-12">
            <p className="text-base font-bold leading-snug text-white lg:text-xl">
              {siteConfig.title}
            </p>
            <p className="mt-2 text-sm text-neutral-400">Available for mobile &amp; web projects</p>
          </div>

          <h1 className="display relative z-10 order-2 mt-4 text-[13.5cqw] text-white lg:order-3 lg:-mt-[5cqw] lg:text-[min(11cqw,15svh)]">
            <span className="block lg:[clip-path:inset(0_calc(100%_-_var(--col))_0_0)]">
              <NameLines />
            </span>
            <span
              className="absolute inset-0 hidden text-signal [-webkit-text-stroke:3px_white] [clip-path:inset(0_0_0_var(--col))] [paint-order:stroke_fill] lg:block"
              aria-hidden="true"
            >
              <NameLines />
            </span>
          </h1>

          {/* Phone: full-bleed red band on small screens, inside the column on large. */}
          <figure className="relative order-3 -mx-4 mt-6 bg-signal px-4 py-6 sm:-mx-6 lg:order-2 lg:mx-0 lg:ml-(--col) lg:bg-transparent lg:p-0">
            <div className="settle relative mx-auto aspect-[4500/3848] w-full max-w-lg lg:max-w-[min(32rem,48svh)] lg:origin-top lg:scale-130">
              <Image
                src="/images/projects/yas-home/phone-responsive.png"
                alt="YasHome real-estate app shown on a phone"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 670px"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-2 text-center text-sm font-bold text-white lg:hidden">
              YasHome · iOS &amp; Android
            </figcaption>
          </figure>

          <div className="relative order-4 mt-8 flex flex-col gap-8 lg:mt-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-6 lg:w-[54%] lg:space-y-5">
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

            <p className="hidden pr-6 text-right text-sm font-bold text-white lg:block">
              YasHome · iOS &amp; Android
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
