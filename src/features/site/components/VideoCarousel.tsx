"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { SectionTitle } from "@/features/site/components/shared";
import { VideoPreview } from "@/features/site/components/VideoPreview";
import { videoModels, type VideoModel } from "@/features/site/data/site";
import { cn } from "@/lib/utils";

const count = videoModels.length;
const arrowClass =
  "site-focus grid h-12 w-12 place-items-center rounded-full border border-white/25 transition hover:border-volt hover:bg-volt hover:text-night";

/** Position relative à la carte centrale, en boucle : -2, -1, 0, 1, 2. */
function offsetFrom(active: number, index: number) {
  const raw = (index - active + count) % count;
  return raw > count / 2 ? raw - count : raw;
}

export function VideoCarousel() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<VideoModel | null>(null);
  const dragStart = useRef<number | null>(null);
  const dragged = useRef(false);

  const move = (direction: 1 | -1) => setActive((current) => (current + direction + count) % count);

  return (
    <section aria-labelledby="modeles-titre" className="overflow-hidden py-24 sm:py-32">
      <div className="reveal px-5">
        <SectionTitle id="modeles-titre">
          Trois secondes pour <span className="text-volt">arrêter le pouce.</span>
        </SectionTitle>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-center text-base text-mist">
          Mes modèles de vidéos IA. Choisis une accroche et regarde comment elle se déroule.
        </p>
      </div>

      <div
        className="relative mx-auto mt-12 h-[31rem] max-w-[1280px] cursor-grab touch-pan-y select-none [perspective:1400px] active:cursor-grabbing sm:h-[35rem]"
        onPointerDown={(event) => {
          dragStart.current = event.clientX;
          dragged.current = false;
        }}
        onPointerMove={(event) => {
          if (dragStart.current === null) return;
          const distance = event.clientX - dragStart.current;
          if (Math.abs(distance) < 50) return;
          dragged.current = true;
          dragStart.current = null;
          move(distance < 0 ? 1 : -1);
        }}
        onPointerUp={() => (dragStart.current = null)}
        onPointerLeave={() => (dragStart.current = null)}
      >
        {videoModels.map((video, index) => {
          const offset = offsetFrom(active, index);
          const distance = Math.abs(offset);
          const isActive = offset === 0;
          return (
            <article
              key={video.id}
              aria-hidden={!isActive}
              onClick={() => !isActive && !dragged.current && setActive(index)}
              style={{
                transform: `translateX(calc(-50% + ${offset * 78}%)) translateZ(${distance * -190}px) rotateY(${offset * -28}deg)`,
                zIndex: 10 - distance,
              }}
              className={cn(
                "absolute left-1/2 top-0 aspect-[9/16] h-full overflow-hidden rounded-[2rem] border bg-black transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none",
                isActive ? "border-volt/70 shadow-[0_0_44px_rgba(193,255,0,.18)]" : "border-white/15 brightness-50",
              )}
            >
              <Image src={video.image} alt="" fill sizes="320px" draggable={false} className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/90 to-transparent p-5 pt-24">
                <p className="text-sm font-semibold text-volt">{video.category}</p>
                <h3 className="font-wide mt-1.5 text-balance text-xl leading-[1.05]">{video.hook}</h3>
                <button
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => isActive && setSelected(video)}
                  aria-label={`Voir l'exemple : ${video.hook}`}
                  className="site-focus mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white font-bold text-night transition hover:bg-volt"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden /> Voir l&apos;exemple
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-9 flex items-center justify-center gap-7">
        <button type="button" onClick={() => move(-1)} aria-label="Modèle précédent" className={arrowClass}>
          <ArrowLeft className="h-5 w-5" aria-hidden />
        </button>
        <p className="sr-only" aria-live="polite">
          Modèle {active + 1} sur {count} : {videoModels[active].hook}
        </p>
        <div aria-hidden className="flex items-center gap-3">
          {videoModels.map((video, index) => (
            <span
              key={video.id}
              className={cn("h-2 rounded-full transition-all duration-500", index === active ? "w-8 bg-volt shadow-volt" : "w-2 bg-white/30")}
            />
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Modèle suivant" className={arrowClass}>
          <ArrowRight className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {selected && <VideoPreview video={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
