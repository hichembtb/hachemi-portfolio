import React from "react";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface SkillsOverviewProps {
  label: string;
  title: string;
  subtitle?: string;
  showDescriptions?: boolean;
}

export const SkillsOverview: React.FC<SkillsOverviewProps> = ({
  label,
  title,
  subtitle,
  showDescriptions = false,
}) => (
  <section className="ui-skills bg-paper py-20 text-ink">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading label={label} title={title} subtitle={subtitle} />

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category) => (
          <div key={category.title} className="ui-panel flex flex-col">
            <h3 className="text-lg font-black leading-tight lg:min-h-12">{category.title}</h3>
            {showDescriptions && (
              <p className="mt-2 text-sm leading-relaxed text-ink-muted lg:min-h-20">
                {category.description}
              </p>
            )}
            <ul className="mt-4 border-t border-ink">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-baseline justify-between gap-3 border-b border-ink/20 py-2.5 text-sm"
                >
                  <span className={skill.highlight ? "font-bold" : "text-ink-muted"}>
                    {skill.name}
                  </span>
                  <span className="shrink-0 text-xs text-ink-muted">{skill.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
