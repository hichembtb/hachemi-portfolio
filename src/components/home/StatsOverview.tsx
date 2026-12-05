import React from "react";
import { siteConfig } from "@/data/siteConfig";

export const StatsOverview: React.FC = () => {
  return (
    <section className="ui-stats border-y border-fg/20" aria-label="Key figures">
      <dl className="max-w-7xl mx-auto grid grid-cols-2 gap-px bg-fg/20 lg:grid-cols-4">
        {siteConfig.stats.map((stat) => (
          <div key={stat.label} className="ui-stat flex flex-col-reverse justify-end gap-2 bg-canvas px-4 py-8 sm:px-6 lg:px-8">
            <dt className="text-sm text-fg-400">{stat.label}</dt>
            <dd className="display text-2xl sm:text-3xl text-fg">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
