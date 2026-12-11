import { cn } from "@/lib/utils";

/**
 * Topographic contour lines — the brand's signature texture, read as both
 * landscape terrain and agricultural field rows. Paths are computed once at
 * module scope (pure maths, so they are identical on server and client).
 */
const WIDTH = 1200;
const HEIGHT = 800;

function contourPath(i: number): string {
  const baseY = 60 + i * 46;
  const amp = 18 + (i % 5) * 7;
  const freq = 0.0042 + (i % 3) * 0.0011;
  const phase = i * 0.7;
  const points: string[] = [];
  for (let x = -20; x <= WIDTH + 20; x += 30) {
    const y = baseY + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.3 + phase * 1.6) * (amp * 0.35);
    points.push(`${x},${y.toFixed(1)}`);
  }
  return `M${points.join(" L")}`;
}

const PATHS = Array.from({ length: 16 }, (_, i) => contourPath(i));

export function ContourPattern({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 -z-10 size-full", className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {PATHS.map((d, i) => (
          <path key={i} d={d} strokeOpacity={i % 4 === 0 ? 1 : 0.55} />
        ))}
      </g>
    </svg>
  );
}
