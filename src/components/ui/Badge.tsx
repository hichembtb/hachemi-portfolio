import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = "" }) => (
  <span
    className={`ui-chip inline-flex items-center gap-1.5 border border-current/40 px-2.5 py-1 text-xs font-bold ${className}`}
  >
    {children}
  </span>
);
