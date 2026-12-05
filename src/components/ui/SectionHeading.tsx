import React from "react";

interface SectionHeadingProps {
  /** Short label set in the left column. */
  label?: string;
  title: string;
  subtitle?: string;
  className?: string;
  as?: "h1" | "h2";
}

/** Ruled editorial heading. Takes its colour from the surrounding section. */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  className = "",
  as: Heading = "h2",
}) => (
  <div className={`ui-heading grid gap-3 border-t-2 border-current pt-4 mb-12 md:grid-cols-12 md:gap-8 ${className}`}>
    <p className="ui-heading-label text-sm font-bold md:col-span-3">{label}</p>
    <div className="md:col-span-9">
      <Heading className="reveal display text-[1.75rem] break-words sm:text-5xl lg:text-6xl">
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-75 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  </div>
);
