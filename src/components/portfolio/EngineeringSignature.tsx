export function EngineeringSignature() {
  return (
    <figure className="engineering-signature">
      <div className="signature-head">
        <span>Systems · software · devices</span>
        <span>Original illustration</span>
      </div>
      <svg
        aria-hidden="true"
        className="signature-drawing"
        viewBox="0 0 680 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="signature-board"
            x1="250"
            y1="150"
            x2="430"
            y2="300"
          >
            <stop stopColor="var(--signature-board-top)" />
            <stop offset="1" stopColor="var(--signature-board-side)" />
          </linearGradient>
          <linearGradient
            id="signature-core"
            x1="310"
            y1="167"
            x2="380"
            y2="236"
          >
            <stop stopColor="var(--signature-core-top)" />
            <stop offset="1" stopColor="var(--signature-core-side)" />
          </linearGradient>
          <linearGradient id="signature-glow" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--signature-coral)" />
            <stop offset="1" stopColor="var(--signature-violet)" />
          </linearGradient>
          <pattern
            id="signature-grid"
            width="18"
            height="18"
            patternUnits="userSpaceOnUse"
          >
            <path d="M18 0H0V18" stroke="currentColor" strokeOpacity=".055" />
          </pattern>
        </defs>

        <rect width="680" height="350" fill="url(#signature-grid)" />
        <path
          d="M44 300 338 150l298 150-296 42L44 300Z"
          fill="var(--signature-plane)"
        />
        <path
          d="m80 300 258-133 261 133-257 36L80 300Z"
          stroke="currentColor"
          strokeOpacity=".12"
        />

        {/* Screen capture enters the shared processing board. */}
        <g className="signature-float signature-source">
          <path
            d="m55 104 128-67 100 51-128 68-100-52Z"
            fill="var(--signature-device-side)"
            stroke="var(--signature-edge)"
          />
          <path
            d="m64 101 119-62 88 45-119 63-88-46Z"
            fill="var(--signature-device-screen)"
            stroke="var(--signature-edge)"
          />
          <path
            d="m86 98 84-44 51 27-84 44-51-27Z"
            fill="var(--signature-screen-panel)"
          />
          <path
            d="m104 98 26-13m-13 20 44-23m-35 31 24-12"
            stroke="var(--signature-coral)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="m130 157 67 34 61-32"
            stroke="var(--signature-coral)"
            strokeOpacity=".7"
            strokeWidth="2"
            strokeDasharray="5 6"
          />
        </g>

        {/* A central compute package sits above a layered board. */}
        <g className="signature-board">
          <path
            d="m226 223 112-58 115 59-112 60-115-61Z"
            fill="url(#signature-board)"
            stroke="var(--signature-edge)"
            strokeWidth="1.5"
          />
          <path
            d="m226 223 115 61v22l-115-61v-22Z"
            fill="var(--signature-board-side)"
            stroke="var(--signature-edge)"
          />
          <path
            d="m341 284 112-60v22l-112 60v-22Z"
            fill="var(--signature-board-side)"
            stroke="var(--signature-edge)"
          />
          <path
            d="m253 224 87-45 84 44-86 46-85-45Z"
            stroke="var(--signature-trace)"
            strokeWidth="2"
          />
          <path
            d="m267 225 74 39 70-38m-54-60v27m-28-13v26m59-12v25"
            stroke="var(--signature-trace)"
            strokeOpacity=".65"
            strokeWidth="1.5"
          />
          <path
            d="m284 185 57-30 58 30-58 31-57-31Z"
            fill="var(--signature-core-base)"
            stroke="var(--signature-violet)"
          />
          <path
            d="m284 185 57 31v11l-57-31v-11Zm57 31 58-31v11l-58 31v-11Z"
            fill="var(--signature-core-side)"
          />
          <path
            d="m307 173 34-18 35 19-35 19-34-20Z"
            fill="url(#signature-core)"
            stroke="var(--signature-coral)"
            strokeWidth="1.5"
          />
          <path
            d="m317 174 24-13 24 13-24 13-24-13Z"
            fill="url(#signature-glow)"
          />
          {Array.from({ length: 7 }, (_, index) => (
            <g key={index} stroke="var(--signature-edge)" strokeWidth="2">
              <path d={`m${238 + index * 13} ${229 + index * 7} -7 4v11`} />
              <path d={`m${354 + index * 13} ${277 - index * 7} 7 4v11`} />
            </g>
          ))}
        </g>

        {/* Mobile widgets and camera optics connect as different device work. */}
        <g className="signature-float signature-phone">
          <g transform="rotate(-7 572 181)">
            <rect
              x="516"
              y="86"
              width="112"
              height="190"
              rx="20"
              fill="var(--signature-device-side)"
              stroke="var(--signature-edge)"
              strokeWidth="1.5"
            />
            <rect
              x="522"
              y="92"
              width="100"
              height="178"
              rx="15"
              fill="var(--signature-device-screen)"
            />
            <rect
              x="529"
              y="108"
              width="86"
              height="48"
              rx="9"
              fill="var(--signature-screen-panel)"
            />
            <circle cx="543" cy="124" r="5" fill="var(--signature-coral)" />
            <path
              d="M556 122h45m-45 9h30"
              stroke="var(--signature-on-screen)"
              strokeOpacity=".62"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect
              x="529"
              y="164"
              width="40"
              height="40"
              rx="8"
              fill="var(--signature-widget)"
            />
            <rect
              x="575"
              y="164"
              width="40"
              height="40"
              rx="8"
              fill="var(--signature-widget)"
            />
            <circle
              cx="549"
              cy="184"
              r="9"
              fill="var(--signature-violet)"
              fillOpacity=".55"
            />
            <path
              d="M584 190c5-12 12-12 20 0"
              stroke="var(--signature-coral)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect
              x="529"
              y="212"
              width="86"
              height="43"
              rx="8"
              fill="var(--signature-widget)"
            />
            <path
              d="M541 226h61m-61 9h42"
              stroke="var(--signature-on-screen)"
              strokeOpacity=".5"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
          <path
            d="m492 271 65 29 67-37"
            stroke="var(--signature-violet)"
            strokeOpacity=".8"
            strokeWidth="2"
            strokeDasharray="5 6"
          />
        </g>
        <g className="signature-optics">
          <circle
            cx="140"
            cy="267"
            r="35"
            fill="var(--signature-lens-ring)"
            stroke="var(--signature-coral)"
            strokeWidth="2"
          />
          <circle
            cx="140"
            cy="267"
            r="26"
            fill="var(--signature-lens-middle)"
            stroke="var(--signature-edge)"
          />
          <circle
            cx="140"
            cy="267"
            r="16"
            fill="var(--signature-lens-core)"
            stroke="var(--signature-violet)"
          />
          <circle cx="135" cy="261" r="4" fill="var(--signature-highlight)" />
          <path
            d="m176 267 48 24"
            stroke="var(--signature-coral)"
            strokeOpacity=".7"
            strokeWidth="2"
            strokeDasharray="5 6"
          />
        </g>

        <g className="signature-labels" fill="currentColor">
          <text x="57" y="184">
            CAPTURE
          </text>
          <text x="303" y="322">
            COMPUTE
          </text>
          <text x="554" y="284">
            ANDROID
          </text>
          <text x="89" y="316">
            OPTICS
          </text>
        </g>
      </svg>
      <figcaption>Native software, mobile devices and hardware.</figcaption>
    </figure>
  );
}
