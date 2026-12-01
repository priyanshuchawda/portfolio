export function HomeIdentityArtwork() {
  return (
    <div className="home-identity-art" aria-hidden="true">
      <svg viewBox="0 0 520 340" fill="none">
        <defs>
          <linearGradient
            id="identity-spectrum"
            x1="80"
            y1="60"
            x2="440"
            y2="280"
          >
            <stop stopColor="#f1765b" />
            <stop offset="0.5" stopColor="#7766dd" />
            <stop offset="1" stopColor="#39a98d" />
          </linearGradient>
          <radialGradient
            id="identity-core"
            cx="0"
            cy="0"
            r="1"
            gradientTransform="matrix(0 112 -112 0 260 170)"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--surface)" />
            <stop offset="1" stopColor="var(--paper-deep)" />
          </radialGradient>
        </defs>
        <path
          d="M52 170c52-87 115-130 208-130s156 43 208 130c-52 87-115 130-208 130S104 257 52 170Z"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        <path
          d="M82 170c42-55 100-83 178-83s136 28 178 83c-42 55-100 83-178 83s-136-28-178-83Z"
          stroke="url(#identity-spectrum)"
          strokeOpacity=".72"
          strokeWidth="2"
        />
        <path
          d="M109 88c48 18 89 46 123 82 34 36 76 64 126 82M411 88c-48 18-89 46-123 82-34 36-76 64-126 82"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        <circle
          cx="260"
          cy="170"
          r="77"
          fill="url(#identity-core)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        <circle
          cx="260"
          cy="170"
          r="58"
          stroke="url(#identity-spectrum)"
          strokeWidth="8"
          strokeDasharray="82 16 54 14 76 14"
        />
        <circle
          cx="260"
          cy="170"
          r="34"
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />
        <circle cx="260" cy="170" r="9" fill="url(#identity-spectrum)" />
        <circle cx="103" cy="119" r="7" fill="#f1765b" />
        <circle cx="417" cy="119" r="7" fill="#7766dd" />
        <circle cx="128" cy="249" r="7" fill="#39a98d" />
        <circle cx="392" cy="249" r="7" fill="#4d78e8" />
        <path
          d="M103 119h47m267 0h-47M128 249h53m211 0h-53"
          stroke="url(#identity-spectrum)"
          strokeWidth="2"
        />
      </svg>
      <p>
        Native systems <span>·</span> Android <span>·</span> AI <span>·</span>{' '}
        APIs
      </p>
    </div>
  );
}
