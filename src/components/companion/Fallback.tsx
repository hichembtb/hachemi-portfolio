/** Still portrait for browsers without WebGL. */
export const Fallback = () => (
  <svg viewBox="0 0 100 105" className="h-full w-full" aria-hidden="true">
    <path fill="#6d8cab" d="M10 105q4-30 40-30t40 30z" />
    <path fill="#e8e0d2" d="M36 77h28L50 105z" />
    <circle cx="50" cy="49" r="28" fill="#f2bd9c" />
    <path fill="#4a2f22" d="M20 52Q12 16 46 12l8-7 4 8q28 2 23 40l-7-17-4 7-7-14q-10 14-30 17l5-8-14 14z" />
    <g fill="none" stroke="#14121a" strokeWidth="2">
      <circle cx="39" cy="52" r="9" />
      <circle cx="61" cy="52" r="9" />
      <path d="M48 51h4M44 68q6 4 12 0" />
    </g>
    <g fill="#14121a">
      <circle cx="39" cy="52" r="2.8" />
      <circle cx="61" cy="52" r="2.8" />
    </g>
  </svg>
);
