import React from "react";

interface HomeSectionHeadingProps {
  index: string;
  title: string;
}

/** Numbered heading under a hairline. Takes its colour from the section. */
export const HomeSectionHeading: React.FC<HomeSectionHeadingProps> = ({
  index,
  title,
}) => (
  <div className="grid gap-3 border-t-2 border-current pt-4 mb-12 md:grid-cols-12">
    <span className="text-sm font-bold tabular-nums md:col-span-3" aria-hidden="true">
      {index}
    </span>
    <h2 className="reveal display text-4xl sm:text-6xl md:col-span-9">{title}</h2>
  </div>
);
