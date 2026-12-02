import React from "react";

const categories = ["All", "Mobile App", "Enterprise", "Open Source"];

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selected, onSelect }) => (
  <div className="flex flex-wrap items-center gap-x-6 gap-y-3" role="group" aria-label="Filter by category">
    {categories.map((category) => (
      <button
        key={category}
        type="button"
        onClick={() => onSelect(category)}
        aria-pressed={selected === category}
        className={`border-b-2 pb-1 text-sm font-bold transition-colors cursor-pointer ${
          selected === category
            ? "border-signal text-white"
            : "border-transparent text-neutral-400 hover:text-white"
        }`}
      >
        {category}
      </button>
    ))}
  </div>
);
