// MentraIcon — inline SVG, no background, perfectly smooth on any surface
export function MentraIcon({ size = 40, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 95"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient
          id="mg"
          x1="5" y1="80"
          x2="90" y2="5"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%"   stopColor="#3730A3" />
          <stop offset="45%"  stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
      </defs>

      {/* M + growth arrow path */}
      <polyline
        points="5,82 22,38 34,56 54,20 76,8"
        stroke="url(#mg)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Arrowhead */}
      <polyline
        points="60,8 76,8 76,24"
        stroke="url(#mg)"
        strokeWidth="11"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
