export function EngineeringSignature() {
  return (
    <figure className="engineering-signature">
      <div className="signature-head">
        <span>Systems · Android · hardware</span>
        <span>Illustration</span>
      </div>
      <svg
        aria-hidden="true"
        className="signature-drawing"
        viewBox="0 0 680 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="signature-silicon"
            x1="285"
            y1="90"
            x2="440"
            y2="260"
          >
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="#e2ddfb" />
          </linearGradient>
          <linearGradient id="signature-glass" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#d54b31" />
            <stop offset="1" stopColor="#745de2" />
          </linearGradient>
          <pattern
            id="signature-grid"
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path d="M12 0H0V12" stroke="currentColor" strokeOpacity=".11" />
          </pattern>
        </defs>
        <rect
          x="1"
          y="1"
          width="678"
          height="378"
          fill="url(#signature-grid)"
        />
        <path d="M42 300H638" stroke="currentColor" strokeOpacity=".2" />

        <g className="signature-desktop">
          <rect
            x="44"
            y="74"
            width="192"
            height="137"
            rx="6"
            fill="var(--signature-surface)"
            stroke="currentColor"
            strokeOpacity=".32"
          />
          <rect
            x="55"
            y="85"
            width="170"
            height="104"
            rx="3"
            fill="var(--signature-screen)"
          />
          <path d="M68 168H213" stroke="currentColor" strokeOpacity=".18" />
          <path
            d="M68 165L89 161L103 166L121 150L137 158L154 133L172 144L185 119L197 126L213 104"
            stroke="url(#signature-glass)"
            strokeWidth="2.5"
          />
          <path
            d="M102 211V226M178 211V226M88 226H192"
            stroke="currentColor"
            strokeOpacity=".45"
            strokeWidth="3"
          />
          <text
            x="58"
            y="103"
            fill="var(--signature-on-screen)"
            fontSize="9"
            letterSpacing="1"
          >
            CAPTURE / ENCODE
          </text>
        </g>

        <g className="signature-chip">
          <rect
            x="267"
            y="76"
            width="178"
            height="178"
            rx="12"
            fill="url(#signature-silicon)"
            stroke="var(--signature-violet)"
            strokeWidth="2"
          />
          <rect
            x="298"
            y="107"
            width="116"
            height="116"
            rx="7"
            fill="var(--signature-core)"
          />
          <path
            d="M317 126H395V204H317z"
            stroke="currentColor"
            strokeOpacity=".22"
          />
          <path d="M337 146H375V184H337z" fill="url(#signature-glass)" />
          <path
            d="M247 96H267M247 120H267M247 144H267M247 168H267M247 192H267M247 216H267M445 96H465M445 120H465M445 144H465M445 168H465M445 192H465M445 216H465M287 56V76M311 56V76M335 56V76M359 56V76M383 56V76M407 56V76M287 254V274M311 254V274M335 254V274M359 254V274M383 254V274M407 254V274"
            stroke="var(--signature-coral)"
            strokeWidth="3"
          />
          <circle
            cx="356"
            cy="165"
            r="65"
            stroke="var(--signature-violet)"
            strokeOpacity=".3"
          />
        </g>

        <g className="signature-phone">
          <rect
            x="492"
            y="69"
            width="128"
            height="198"
            rx="17"
            fill="var(--signature-surface)"
            stroke="currentColor"
            strokeOpacity=".42"
            strokeWidth="2"
          />
          <rect
            x="502"
            y="84"
            width="108"
            height="165"
            rx="9"
            fill="var(--signature-screen)"
          />
          <rect
            x="513"
            y="101"
            width="86"
            height="43"
            rx="6"
            fill="var(--signature-widget)"
          />
          <circle cx="526" cy="120" r="7" fill="var(--signature-coral)" />
          <path
            d="M540 116H587M540 126H575"
            stroke="var(--signature-on-screen)"
            strokeOpacity=".55"
            strokeWidth="3"
          />
          <rect
            x="513"
            y="153"
            width="86"
            height="41"
            rx="6"
            fill="var(--signature-widget)"
          />
          <path
            d="M523 166H586M523 178H572"
            stroke="var(--signature-on-screen)"
            strokeOpacity=".48"
            strokeWidth="3"
          />
          <rect
            x="513"
            y="204"
            width="86"
            height="32"
            rx="6"
            fill="var(--signature-widget)"
          />
          <path
            d="M524 220H586"
            stroke="var(--signature-on-screen)"
            strokeOpacity=".48"
            strokeWidth="3"
          />
        </g>

        <path
          d="M236 146H252M460 168H480"
          stroke="currentColor"
          strokeOpacity=".36"
          strokeDasharray="3 6"
        />
        <path
          d="M45 327H112L130 311L149 341L168 318L189 327H255M421 327H475L493 309L512 341L530 327H636"
          stroke="currentColor"
          strokeOpacity=".6"
          strokeWidth="2"
        />
        <circle cx="254" cy="327" r="4" fill="var(--signature-coral)" />
        <circle cx="421" cy="327" r="4" fill="var(--signature-violet)" />
      </svg>
      <figcaption>
        An original illustration across desktop, mobile and hardware; it is not
        a product screenshot.
      </figcaption>
    </figure>
  );
}
