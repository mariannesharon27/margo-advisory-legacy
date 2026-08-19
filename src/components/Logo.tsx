/** Margo Advisory roundel — gold-on-brown "M·A" monogram with a metallic gradient. */
export function Logo({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`${className} select-none flex-shrink-0 drop-shadow-sm`}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Margo Advisory"
      role="img"
    >
      <defs>
        <linearGradient id="gold-metallic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="30%" stopColor="#C5A059" />
          <stop offset="70%" stopColor="#F1E5AC" />
          <stop offset="100%" stopColor="#9A7B3E" />
        </linearGradient>
        <filter id="subtle-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1.5" stdDeviation="1" floodOpacity="0.45" />
        </filter>
      </defs>

      <circle cx="50" cy="50" r="48" fill="#35200E" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="url(#gold-metallic)" strokeWidth="2" />
      <circle
        cx="50"
        cy="50"
        r="43.5"
        fill="none"
        stroke="url(#gold-metallic)"
        strokeWidth="0.75"
        strokeOpacity="0.8"
      />

      <g filter="url(#subtle-shadow)">
        <text
          x="34"
          y="61"
          fontFamily="Georgia, 'Times New Roman', Times, serif"
          fontSize="35"
          fontWeight="900"
          fill="url(#gold-metallic)"
          textAnchor="middle"
          letterSpacing="-1.5"
        >
          M
        </text>
        <text
          x="65"
          y="61"
          fontFamily="Georgia, 'Times New Roman', Times, serif"
          fontSize="35"
          fontWeight="900"
          fill="url(#gold-metallic)"
          textAnchor="middle"
          letterSpacing="-1.5"
        >
          A
        </text>
        <path
          d="M 28,52 Q 50,44 72,55 Q 52,48 28,52"
          fill="url(#gold-metallic)"
          stroke="url(#gold-metallic)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 35,63 C 43,65 52,60 55,54"
          fill="none"
          stroke="url(#gold-metallic)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </g>
    </svg>
  )
}
