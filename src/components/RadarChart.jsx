import { AXIS_META } from "../data/questions";

const AXES_ORDER = ["EI", "SN", "TF", "JP"];

export default function RadarChart({ result }) {
  const cx = 150;
  const cy = 150;
  const maxR = 110;
  const angleStep = (Math.PI * 2) / 4;

  function pt(i, r) {
    const angle = -Math.PI / 2 + i * angleStep;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  }

  const rings = [0.25, 0.5, 0.75, 1].map((f, idx) => {
    const points = AXES_ORDER.map((a, i) => pt(i, maxR * f).join(",")).join(" ");
    return <polygon key={idx} points={points} fill="none" stroke="rgba(243,241,234,0.09)" strokeWidth="1" />;
  });

  const axisLines = AXES_ORDER.map((a, i) => {
    const [x, y] = pt(i, maxR);
    const [lx, ly] = pt(i, maxR + 22);
    const meta = AXIS_META[a];
    const res = result.axes[a];
    return (
      <g key={a}>
        <line x1={cx} y1={cy} x2={x} y2={y} stroke="rgba(243,241,234,0.09)" strokeWidth="1" />
        <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontFamily="IBM Plex Mono" fontSize="13" fill={meta.color}>
          {res.letter}
        </text>
      </g>
    );
  });

  const dataPoints = AXES_ORDER.map((a, i) => {
    const r = (result.axes[a].strength / 100) * maxR;
    return pt(i, r);
  });
  const dataPolygon = dataPoints.map((p) => p.join(",")).join(" ");

  return (
    <div className="flex justify-center mb-12">
      <div className="w-[min(360px,90vw)] h-[min(360px,90vw)]">
        <svg viewBox="0 0 300 300" className="w-full h-full">
          {rings}
          {axisLines}
          <polygon
            points={dataPolygon}
            fill="rgba(231,179,75,0.22)"
            stroke="#e7b34b"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {dataPoints.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#e7b34b" />
          ))}
        </svg>
      </div>
    </div>
  );
}
