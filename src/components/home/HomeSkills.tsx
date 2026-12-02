import React from "react";
import { skillCategories } from "@/data/skills";
import { HomeSectionHeading } from "./HomeSectionHeading";

export const HomeSkills: React.FC = () => (
  <section className="bg-paper py-20 text-ink">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <HomeSectionHeading index="02" title="Skills & tools" />

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category) => (
          <div key={category.title}>
            <h3 className="text-lg font-black leading-tight lg:min-h-12">{category.title}</h3>
            <ul className="mt-4 border-t border-ink">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-baseline justify-between gap-3 border-b border-ink/20 py-2.5 text-sm"
                >
                  <span className={skill.highlight ? "font-bold" : "text-neutral-600"}>
                    {skill.name}
                  </span>
                  <span className="shrink-0 text-xs text-neutral-600">{skill.level}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
