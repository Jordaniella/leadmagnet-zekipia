"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { logoMark } from "@/features/site/data/logo";
import { cn } from "@/lib/utils";

/** Image fixe tout de suite, scène 3D interactive dès qu'elle est prête. */
export function HeroCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // L'image fixe suffit à qui préfère moins de mouvement.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;

    import("@/features/site/three/heroScene")
      .then(({ createHeroScene }) => {
        if (cancelled || !canvas.current) return;
        dispose = createHeroScene(canvas.current, logoMark);
        setReady(true);
      })
      // Sans WebGL, l'image fixe reste en place.
      .catch(() => undefined);

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-screen [mask-image:linear-gradient(black_72%,transparent)]">
      <Image
        src="/visuels/hero.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className={cn("object-cover transition-opacity duration-300 sm:object-contain", ready && "opacity-0")}
      />
      <canvas ref={canvas} className={cn("absolute inset-0 h-full w-full transition-opacity duration-300", !ready && "opacity-0")} />
    </div>
  );
}
