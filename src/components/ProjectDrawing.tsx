import type { ReactNode } from "react";
import { projectNumber } from "@/content/projects";

// Stroke styles. The object's own line work draws itself in; callouts,
// leaders and dashed lines are static so the numbers read at once.
const drawn = { className: "draw-in stroke-ink", strokeWidth: 1.5, pathLength: 1 };
const drawnThin = { className: "draw-in stroke-ink-2", strokeWidth: 1, pathLength: 1 };
const drawnAccent = { className: "draw-in stroke-accent", strokeWidth: 1.75, pathLength: 1 };
const dashed = { className: "stroke-ink-2", strokeWidth: 1, strokeDasharray: "4 4" };

// Numbered callout; n matches the project's showcases order.
function Callout({ n, x, y, leader }: { n: number; x: number; y: number; leader: string }) {
  return (
    <g className="callout">
      <path d={leader} className="stroke-ink-2" strokeWidth={0.9} />
      <circle cx={x} cy={y} r={9} className="fill-sheet stroke-ink" strokeWidth={1} />
      <text
        x={x}
        y={y}
        className="fill-ink"
        fontSize={10}
        fontWeight={500}
        textAnchor="middle"
        dominantBaseline="central"
      >
        {n}
      </text>
    </g>
  );
}

const drawings: Record<string, { caption: string; art: ReactNode }> = {
  "look-up-app": {
    caption: "Sight line from phone to aircraft",
    art: (
      <>
        <path {...drawnThin} d="M8 150H252" />
        <path {...dashed} d="M24 150A106 106 0 0 1 236 150" />
        <rect {...drawn} x="46" y="64" width="46" height="80" rx="5" />
        <rect {...drawnThin} x="51" y="72" width="36" height="60" />
        <circle {...drawnAccent} cx="69" cy="102" r="9" />
        <path {...drawnAccent} d="M69 88v6M69 110v6M55 102h6M77 102h6" />
        <path className="stroke-accent" strokeWidth={1.75} strokeDasharray="4 4" d="M76 95L166 48" />
        <path {...drawn} d="M162 50L194 34M173 28L186 55M162.5 43L168 53.8" />
        <path className="stroke-ink-2" strokeWidth={0.9} d="M190 40L214 60" />
        <rect {...drawnThin} x="200" y="60" width="50" height="30" />
        <path {...drawnThin} d="M206 69h26M206 76h36M206 83h20" />
        <rect {...drawnThin} x="118" y="130" width="8" height="8" />
        <rect {...drawnThin} x="130" y="130" width="8" height="8" />
        <rect {...drawnThin} x="142" y="130" width="8" height="8" />
        <rect {...drawnThin} x="154" y="130" width="8" height="8" />
        <Callout n={1} x={22} y={88} leader="M28 92L46 100" />
        <Callout n={2} x={234} y={116} leader="M226 90L232 108" />
        <Callout n={3} x={186} y={120} leader="M162 134L178 124" />
      </>
    ),
  },
  "tournament-tracker": {
    caption: "User → Trip → Transaction, one-to-many",
    art: (
      <>
        <rect {...drawn} x="14" y="18" width="78" height="50" />
        <path {...drawnThin} d="M14 34H92M21 44h40M21 52h52M21 60h34" />
        <rect {...drawnAccent} x="98" y="27" width="12" height="10" />
        <path {...drawnAccent} d="M100.5 27v-3a3.5 3.5 0 0 1 7 0v3" />
        <rect {...drawn} x="92" y="104" width="78" height="50" />
        <path {...drawnThin} d="M92 120H170M99 130h44M99 138h56M99 146h30" />
        <rect {...drawn} x="170" y="18" width="82" height="50" />
        <path {...drawnThin} d="M170 34H252M177 44h50M177 52h40M177 60h58" />
        <path {...drawn} d="M40 68V129H92M170 129H212V68" />
        <path {...drawn} d="M34 75H46M176 123V135" />
        <path {...drawnAccent} d="M82 129L92 123M82 129L92 135M212 78L206 68M212 78L218 68" />
        <g className="fill-ink" fontSize={9.5} fontWeight={500}>
          <text x="21" y="29">User</text>
          <text x="99" y="115">Trip</text>
          <text x="177" y="29">Transaction</text>
        </g>
        <g className="fill-ink-2" fontSize={9.5}>
          <text x="46" y="84">1</text>
          <text x="74" y="124">N</text>
          <text x="180" y="146">1</text>
          <text x="218" y="88">N</text>
        </g>
        <Callout n={1} x={32} y={151} leader="M38 146L60 129" />
        <Callout n={2} x={136} y={16} leader="M112 30L128 20" />
        <Callout n={3} x={236} y={104} leader="M216 76L232 96" />
      </>
    ),
  },
  "pump-station-trainer": {
    caption: "Pump, supply valve, filter, pressure gauge",
    art: (
      <>
        <path {...drawn} d="M10 100H44M76 100H112M136 100H160M192 100H246" />
        <polygon className="fill-accent" points="246,95 255,100 246,105" />
        <circle {...drawn} cx="60" cy="100" r="16" />
        <path {...drawn} d="M53 91V109L71 100Z" />
        <path {...drawnAccent} d="M112 92V108L124 100ZM136 92V108L124 100ZM124 100V82M116 82H132" />
        <path {...drawn} d="M176 84L192 100L176 116L160 100Z" />
        <path {...dashed} d="M176 87V113" />
        <path {...drawn} d="M216 100V74" />
        <circle {...drawn} cx="216" cy="62" r="12" />
        <path {...drawnAccent} d="M216 62L223 55" />
        <g className="fill-ink-2" fontSize={9.5} textAnchor="middle">
          <text x="60" y="132">Pump</text>
          <text x="124" y="124">Valve</text>
          <text x="176" y="132">Filter</text>
          <text x="236" y="86">Gauge</text>
        </g>
        <Callout n={1} x={34} y={50} leader="M38 58L52 87" />
        <Callout n={2} x={242} y={30} leader="M226 54L238 38" />
        <Callout n={3} x={150} y={54} leader="M132 80L146 62" />
      </>
    ),
  },
};

export function hasDrawing(slug: string): boolean {
  return Object.hasOwn(drawings, slug);
}

export function ProjectDrawing({
  slug,
  caption = false,
  figure = projectNumber(slug),
  className,
}: {
  slug: string;
  caption?: boolean;
  // The caption's figure number; the project's register number by default.
  figure?: number | string;
  className?: string;
}) {
  if (!hasDrawing(slug)) return null;
  const drawing = drawings[slug];

  const svg = (
    <svg
      viewBox="0 0 260 170"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`h-auto font-mono ${caption ? "mx-auto w-full max-w-80" : (className ?? "w-full")}`}
    >
      {drawing.art}
    </svg>
  );

  if (!caption) return svg;

  return (
    <figure className={className}>
      {svg}
      <figcaption className="label-caps mt-2.5 text-balance">
        Fig. {figure} — {drawing.caption}
      </figcaption>
    </figure>
  );
}
