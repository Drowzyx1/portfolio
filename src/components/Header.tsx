import Link from "next/link";
import { profile } from "@/content/profile";
import { NavMenu } from "@/components/NavMenu";

export function Header() {
  return (
    <header className="border-b border-ink bg-paper">
      <div className="site-container flex min-h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3 no-underline"
        >
          <span
            aria-hidden="true"
            className="relative grid size-10 shrink-0 place-items-center border-[1.5px] border-ink font-display text-[1.15rem] font-bold tracking-[0.02em]"
          >
            {profile.name
              .split(" ")
              .map((word) => word[0])
              .join("")}
            <span className="absolute -right-[1.5px] -bottom-[1.5px] size-2 bg-accent" />
          </span>
          <span className="flex min-w-0 flex-col leading-[1.1]">
            <strong className="truncate font-display text-[1.35rem] font-semibold tracking-[0.01em]">
              {profile.name}
            </strong>
            <span className="truncate text-sm text-ink-2">
              {profile.headline}
              <span className="sr-only">, home</span>
            </span>
          </span>
        </Link>
        <NavMenu />
      </div>
      <div className="ruler-strip" aria-hidden="true" />
    </header>
  );
}
