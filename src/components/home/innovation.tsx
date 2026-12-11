import Image from "next/image";
import { Info } from "lucide-react";
import { innovation } from "@/data/home";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { RichText } from "@/components/ui/rich-text";
import { Reveal } from "@/components/ui/reveal";
import { ContourPattern } from "@/components/ui/contour-pattern";
import { TextLink } from "@/components/ui/text-link";

const R = 150; // ring radius in the 400×400 viewBox
const CIRC = 2 * Math.PI * R;
// Nodes at top, right, bottom, left
const NODE_POS = [
  { x: 200, y: 50 },
  { x: 350, y: 200 },
  { x: 200, y: 350 },
  { x: 50, y: 200 },
];

/** Animated "smart growing loop" diagram: the ring draws itself on scroll. */
function GrowingLoop() {
  return (
    <Reveal variant="fade" className="relative mx-auto aspect-square w-full max-w-[30rem]">
      <svg viewBox="0 0 400 400" className="size-full overflow-visible" aria-hidden="true">
        {/* Guide ring */}
        <circle cx="200" cy="200" r={R} fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" className="text-sage" />
        <circle cx="200" cy="200" r={R - 34} fill="none" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 6" className="text-sage" />
        {/* Animated progress ring */}
        <circle
          cx="200"
          cy="200"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          transform="rotate(-90 200 200)"
          className="draw-stroke text-lime"
          style={{ "--path-length": CIRC } as React.CSSProperties}
        />
        {/* Direction ticks */}
        {[45, 135, 225, 315].map((deg) => {
          const a = ((deg - 90) * Math.PI) / 180;
          const x = 200 + R * Math.cos(a);
          const y = 200 + R * Math.sin(a);
          return (
            <path
              key={deg}
              d="M-5,-6 L3,0 L-5,6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-lime"
              transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg})`}
            />
          );
        })}
        {NODE_POS.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="30" className="fill-forest" stroke="currentColor" strokeOpacity="0.35" />
            <text
              x={p.x}
              y={p.y + 4}
              textAnchor="middle"
              className="fill-beige font-display text-[11px] font-medium tracking-[0.12em] uppercase"
            >
              {innovation.loop[i].label}
            </text>
          </g>
        ))}
      </svg>
      {/* Centre mark */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex size-28 items-center justify-center rounded-full bg-beige ring-1 ring-sage/20 backdrop-blur">
          <Image src="/brand/mark.png" alt="" width={64} height={64} className="size-16" />
        </div>
      </div>
    </Reveal>
  );
}

export function HomeInnovation() {
  return (
    <Section id="innovation" tone="forest" className="overflow-hidden">
      <ContourPattern className="text-sage opacity-[0.08]" />
      <div className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="07"
            eyebrow={innovation.eyebrow}
            tone="dark"
            title={<RichText text={innovation.title} />}
            lead={innovation.lead}
          />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-card bg-line-dark sm:grid-cols-2">
            {innovation.loop.map((step, i) => (
              <Reveal as="li" key={step.label} delay={i * 100} className="bg-forest p-6">
                <p className="label-caps text-lime">
                  0{i + 1} · {step.label}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-beige/75">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div>
          <GrowingLoop />
          <ul className="mt-12 flex flex-wrap justify-center gap-2" aria-label="Innovation topics">
            {innovation.topics.map((t) => (
              <li key={t} className="rounded-full border border-line-dark px-4 py-2 text-sm text-beige/80">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-col gap-4 border-t border-line-dark pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2.5 text-sm text-sage">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {innovation.disclaimer}
        </p>
        <TextLink href="#contact" tone="lime" className="shrink-0">
          Talk to our green-tech team
        </TextLink>
      </div>
    </Section>
  );
}
