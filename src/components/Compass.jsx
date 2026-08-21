export default function Compass() {
  return (
    <div className="flex items-center justify-center">
      <div className="w-[min(320px,80vw)] h-[min(320px,80vw)]">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          <g className="origin-center animate-spin-slow motion-reduce:animate-none">
            <circle cx="150" cy="150" r="130" stroke="rgba(243,241,234,0.12)" strokeWidth="1" fill="none" />
            <circle
              cx="150"
              cy="150"
              r="130"
              stroke="#e7b34b"
              strokeWidth="2"
              fill="none"
              strokeDasharray="4 14"
              strokeLinecap="round"
            />
          </g>
          <g className="origin-center animate-spin-slow-rev motion-reduce:animate-none">
            <circle
              cx="150"
              cy="150"
              r="95"
              stroke="rgba(95,217,196,0.35)"
              strokeWidth="1"
              fill="none"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
          </g>
          <circle cx="150" cy="150" r="58" fill="#1d1f38" stroke="rgba(243,241,234,0.1)" />
          <text x="150" y="127" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fill="#e7b34b" letterSpacing="2">
            E · I
          </text>
          <text x="150" y="147" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fill="#5fd9c4" letterSpacing="2">
            S · N
          </text>
          <text x="150" y="167" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fill="#e08a8a" letterSpacing="2">
            T · F
          </text>
          <text x="150" y="187" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="12" fill="#f4f1e8" letterSpacing="2">
            J · P
          </text>
        </svg>
      </div>
    </div>
  );
}
