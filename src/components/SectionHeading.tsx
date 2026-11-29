import type { ReactNode } from "react";

type Props = {
  marker: string;
  id: string;
  title: string;
  children?: ReactNode;
};

export function SectionHeading({ marker, id, title, children }: Props) {
  return (
    <div className="mb-[clamp(1.5rem,3vw,2.5rem)] flex flex-wrap items-center gap-4">
      <span
        aria-hidden="true"
        className="grid size-11 shrink-0 place-items-center rounded-full border-[1.5px] border-ink bg-sheet font-display text-[1.35rem] font-semibold"
      >
        {marker}
      </span>
      <h2
        id={id}
        className="min-w-0 flex-1 font-display text-[clamp(2rem,1.4rem+1.6vw,2.75rem)] leading-none font-semibold min-[600px]:flex-none min-[600px]:whitespace-nowrap"
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className="hidden h-px min-w-6 flex-1 bg-ink min-[600px]:block"
      />
      {children && (
        <div className="basis-full min-[600px]:basis-auto">{children}</div>
      )}
    </div>
  );
}
