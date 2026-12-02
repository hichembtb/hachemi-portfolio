import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SkillsOverview } from "@/components/home/SkillsOverview";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Me",
  description: `Learn more about ${siteConfig.name} (${siteConfig.handle}) — Mobile Application Developer & Software Engineer.`,
};

export default function AboutPage() {
  const principles = [
    {
      title: "Performance & Native Feel",
      description:
        "I optimize widget build trees, avoid redundant state updates, and keep animations smooth.",
    },
    {
      title: "Predictable Reactive Architecture",
      description:
        "Using structured state management with Bloc / Cubit and Clean Architecture, keeping business logic cleanly decoupled from UI presentation.",
    },
    {
      title: "Offline-First & Cloud Sync",
      description:
        "Architecting systems that keep working without connectivity (Hive local storage) and synchronize with Cloud Firestore when back online.",
    },
    {
      title: "Enterprise Reliability",
      description:
        "Designing robust data models, atomic transactions for financial ledgers, and secure role-based access control.",
    },
  ];

  const snapshot = [
    ["Full Name", siteConfig.name],
    ["Primary Domain", "Mobile & Cross-Platform"],
    ["Core Framework", "Flutter & Dart"],
    ["Cloud & Database", "Firebase & Hive NoSQL"],
    ["Web Stack", "Next.js, TypeScript, Tailwind"],
    ["Location", siteConfig.location],
  ];

  return (
    <div className="pt-28 md:pt-36">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          label="About Me"
          title="Building mobile apps with Flutter."
          subtitle="I'm Hachemi Boutalbi, a Mobile Application Developer crafting cross-platform experiences for mobile and web."
          className="text-white"
        />

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-7 space-y-6 text-neutral-300 leading-relaxed text-base">
            <p className="text-lg text-white font-medium">
              Hello! I&apos;m Hachemi Boutalbi (known online as{" "}
              <span className="font-bold underline decoration-signal decoration-2 underline-offset-4">hechcode</span> /{" "}
              <span className="font-bold underline decoration-signal decoration-2 underline-offset-4">@hichembtb</span>).
            </p>
            <p>
              My software development journey is centered around turning complex real-world requirements into intuitive mobile and web tools.
            </p>
            <p>
              Over the past years, I have actively worked on production mobile engineering—including taking over and leading the mobile apps for <strong className="text-white">YasHome</strong> (available on the App Store and Google Play via Signature Consulting), developing consumer platforms like <strong className="text-white">POPO Grocery Delivery</strong>, and engineering enterprise management suites like <strong className="text-white">Product Manager for SARL SAFIOR</strong>.
            </p>
            <p>
              I care about clear architecture, predictable state handling (BLoC / Cubit / GetX), and considered UI interactions.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <Button
                href="/projects"
                variant="primary"
                icon={<ArrowRight className="w-4 h-4" />}
              >
                View My Projects
              </Button>
              <Button
                href="/contact"
                variant="secondary"
                              >
                Get In Touch
              </Button>
            </div>
          </div>

          {/* Quick snapshot */}
          <div className="lg:col-span-5">
            <h2 className="display mb-4 text-xl text-white">Quick Snapshot</h2>
            <dl className="border-t border-white text-sm">
              {snapshot.map(([term, value]) => (
                <div key={term} className="flex justify-between gap-4 border-b border-white/20 py-3.5">
                  <dt className="text-neutral-400">{term}</dt>
                  <dd className="text-right font-bold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Engineering Principles */}
        <div className="mb-20">
          <h2 className="reveal display mb-8 border-t-2 border-white pt-4 text-2xl text-white sm:text-3xl">
            Development Philosophy &amp; Core Principles
          </h2>

          <ol className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
            {principles.map((principle, idx) => (
              <li key={principle.title} className="border-t border-white/20 py-6">
                <span className="text-sm font-bold tabular-nums text-neutral-400" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-black text-white">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">{principle.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <SkillsOverview
        label="Technical Capabilities"
        title="Skills, Tools & Architecture"
        subtitle="The tools I use to build, release and monitor mobile and web apps."
        showDescriptions
      />
    </div>
  );
}
