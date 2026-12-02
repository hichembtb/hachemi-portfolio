import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experienceData } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const HomeExperience: React.FC = () => (
  <section className="py-20 text-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeading label="03" title="Experience" />

      <ol className="border-b border-white/20">
        {experienceData.map((item) => (
          <li
            key={`${item.company}-${item.period}`}
            className="grid gap-3 border-t border-white/20 py-8 md:grid-cols-12 md:gap-8"
          >
            <p className="text-sm font-bold tabular-nums md:col-span-3">{item.period}</p>
            <div className="md:col-span-4">
              <h3 className="text-xl font-black leading-tight">{item.role}</h3>
              <p className="mt-2 text-sm text-neutral-300">{item.company}</p>
              <p className="text-sm text-neutral-400">{item.type}</p>
            </div>
            <p className="text-sm leading-relaxed text-neutral-300 md:col-span-5">
              {item.description}
            </p>
          </li>
        ))}
      </ol>

      <Link href="/experience" className="btn btn-line mt-10">
        Full experience
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  </section>
);
