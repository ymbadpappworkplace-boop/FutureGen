import { useId } from "react";

/** Decorative globe for the World Wide Event: Colombo linked to cities where the community lives.
 *  Pure SVG and CSS (classes in globals.css), so it stays a server component. */

// Orthographic projection centred on 60°E, radius 150, in a 400×400 box.
const COLOMBO = [251, 182] as const;
const CITIES: [number, number][] = [
  [119, 83], // London
  [118, 100], // Rome
  [189, 136], // Dubai
  [320, 112], // Tokyo
  [318, 292], // Melbourne
];
const ORBIT = "M5,200 a195,58 0 1,0 390,0 a195,58 0 1,0 -390,0";

export function GlobeOrbit({ className = "" }: { className?: string }) {
  // Unique ids: several globes can share a page, and one hidden by CSS must not own the gradients.
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none">
      <defs>
        <radialGradient id={`${id}-fill`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#3b78e8" stopOpacity=".55" />
          <stop offset="60%" stopColor="#0b2a66" stopOpacity=".5" />
          <stop offset="100%" stopColor="#040d24" stopOpacity=".7" />
        </radialGradient>
        <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#f6b81c" stopOpacity="0" />
          <stop offset="86%" stopColor="#f6b81c" stopOpacity=".16" />
          <stop offset="100%" stopColor="#f6b81c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="190" fill={`url(#${id}-halo)`} />
      <circle cx="200" cy="200" r="150" fill={`url(#${id}-fill)`} stroke="rgba(255,255,255,.28)" />

      {/* graticule */}
      <g stroke="rgba(255,255,255,.13)" strokeWidth="1">
        <line x1="200" y1="50" x2="200" y2="350" />
        <ellipse cx="200" cy="200" rx="75" ry="150" />
        <ellipse cx="200" cy="200" rx="130" ry="150" />
        <ellipse cx="200" cy="200" rx="150" ry="14" />
        <ellipse cx="200" cy="125" rx="130" ry="11" />
        <ellipse cx="200" cy="275" rx="130" ry="11" />
        <ellipse cx="200" cy="70" rx="75" ry="6" />
        <ellipse cx="200" cy="330" rx="75" ry="6" />
      </g>

      {/* arcs from Colombo */}
      <g stroke="#f6b81c" strokeWidth="1.6" strokeLinecap="round">
        {CITIES.map(([x, y], i) => {
          const mx = (COLOMBO[0] + x) / 2;
          const my = Math.min(COLOMBO[1], y) - 46;
          return <path key={i} className="globe-arc" d={`M${COLOMBO[0]},${COLOMBO[1]} Q${mx},${my} ${x},${y}`} style={{ animationDelay: `${i * -0.35}s` }} />;
        })}
      </g>

      {/* city dots */}
      {CITIES.map(([x, y], i) => (
        <g key={i}>
          <circle className="globe-ping" cx={x} cy={y} r="4" fill="#f6b81c" style={{ animationDelay: `${i * 0.45}s` }} />
          <circle cx={x} cy={y} r="3.2" fill="#ffe2a0" />
        </g>
      ))}
      <circle className="globe-ping" cx={COLOMBO[0]} cy={COLOMBO[1]} r="6" fill="#f6b81c" />
      <circle cx={COLOMBO[0]} cy={COLOMBO[1]} r="6" fill="#f6b81c" stroke="#fff" strokeWidth="2" />

      {/* orbit with travelling satellites */}
      <g transform="rotate(-18 200 200)">
        <path d={ORBIT} stroke="rgba(255,255,255,.22)" strokeDasharray="2 7" />
        <circle r="5" fill="#fff">
          <animateMotion dur="14s" repeatCount="indefinite" path={ORBIT} />
        </circle>
        <circle r="3.5" fill="#f6b81c">
          <animateMotion dur="14s" begin="-7s" repeatCount="indefinite" path={ORBIT} />
        </circle>
      </g>
    </svg>
  );
}
