import React from "react";
import { experienceData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const ExperienceTimeline: React.FC<{ headingLevel?: "h1" | "h2" }> = ({
  headingLevel = "h2",
}) => {
  return (
    <section className="py-20 text-fg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          as={headingLevel}
          label="Career Journey"
          title="Experience & Project History"
          subtitle="Professional roles, client work and open-source projects in cross-platform development."
        />

        <ol className="ui-timeline relative ml-1.5 border-l border-fg/30">
          {experienceData.map((item, idx) => (
            <li
              key={`${item.company}-${item.period}`}
              className="ui-timeline-item relative grid gap-5 pb-16 pl-6 last:pb-0 sm:pl-10 lg:grid-cols-12 lg:gap-8"
            >
              {/* Square marker; red for the current role */}
              <span
                className={`ui-marker absolute -left-1.5 top-1 h-3 w-3 ${idx === 0 ? "bg-signal" : "bg-fg"}`}
                aria-hidden="true"
              />

              <div className="lg:col-span-4">
                <p className="text-sm font-bold tabular-nums">{item.period}</p>
                <h3 className="mt-3 text-2xl font-black leading-tight">{item.role}</h3>
                <p className="mt-2 text-sm font-bold text-fg-200">{item.company}</p>
                <p className="text-sm text-fg-400">{item.location}</p>
              </div>

              <div className="border-t border-fg/20 pt-5 lg:col-span-8">
                <p className="text-base leading-relaxed text-fg-200">{item.description}</p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-fg-400">
                  {item.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-3">
                      <span className="mt-2 h-px w-4 shrink-0 bg-current" aria-hidden="true" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm font-bold leading-relaxed text-fg-300">
                  {item.technologies.join(" / ")}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
