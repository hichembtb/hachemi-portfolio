import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { GithubIcon } from "@/components/ui/Icons";
import { HomeSectionHeading } from "./HomeSectionHeading";

export const HomeContact: React.FC = () => (
  <section className="bg-signal py-20 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <HomeSectionHeading index="04" title="Have a project in mind?" />

      <p className="reveal display text-[9vw] xl:text-[7.25rem]">Let&apos;s build it</p>

      <div className="mt-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-xl text-lg leading-relaxed">
          Whether you need a full cross-platform mobile application, client management
          suite, or architecture consultation, I&apos;m ready to turn your ideas into
          polished software.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn btn-ink">
            Start a conversation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line"
          >
            <GithubIcon className="w-4 h-4" />
            Check GitHub
          </a>
        </div>
      </div>
    </div>
  </section>
);
