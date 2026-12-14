import { Fragment, type ReactNode } from "react";
import { logoWordmark } from "@/features/site/data/logo";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1120px] px-5", className)}>{children}</div>;
}

/** Bouton vert lumineux : une seule action principale par bloc. */
export const glowButton =
  "site-focus inline-flex items-center justify-center gap-2.5 rounded-full bg-volt-fade font-wide-medium text-night shadow-volt transition duration-300 hover:-translate-y-0.5 hover:shadow-volt-lg focus-visible:outline-white motion-reduce:transform-none";

/** Repère visuel pour une information qui manque encore. */
export function Gap({ children = "[À COMPLÉTER]" }: { children?: ReactNode }) {
  return <mark className="rounded bg-volt/20 px-1 text-inherit">{children}</mark>;
}

/** Surligne automatiquement les passages [entre crochets]. */
export function TextWithGaps({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, index) =>
        part.startsWith("[") ? <Gap key={index}>{part}</Gap> : <Fragment key={index}>{part}</Fragment>,
      )}
    </>
  );
}

/** Logo officiel, en version claire pour fond noir. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${logoWordmark.width} ${logoWordmark.height}`}
      role="img"
      aria-label="Zekipia"
      className={cn("h-9 w-auto", className)}
    >
      <path d={logoWordmark.solid} fill="#fff" fillRule="evenodd" />
      <path d={logoWordmark.lime} fill="#8FC400" fillRule="evenodd" />
    </svg>
  );
}

export function SectionTitle({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2
      id={id}
      className={cn("font-wide text-balance text-center text-[1.65rem] leading-[1.08] sm:text-[2.5rem]", className)}
    >
      {children}
    </h2>
  );
}
