import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { ExperienceTimeline } from "@/components/home/ExperienceTimeline";
import { CallToAction } from "@/components/home/CallToAction";

export const metadata: Metadata = {
  title: "Experience & Career Journey",
  description: `Professional background and project history of ${siteConfig.name} (${siteConfig.handle}).`,
};

export default function ExperiencePage() {
  return (
    <div className="pt-8 md:pt-16">
      <ExperienceTimeline headingLevel="h1" />
      <CallToAction />
    </div>
  );
}
