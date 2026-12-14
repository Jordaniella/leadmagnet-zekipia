"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, RotateCcw, X } from "lucide-react";
import type { VideoModel } from "@/features/site/data/site";
import { cn } from "@/lib/utils";

const SCENE_MS = 2400;
const roundButton =
  "site-focus grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-volt hover:text-night disabled:pointer-events-none disabled:opacity-40";
/** Cadrage de l'image à chaque plan, pour donner le mouvement d'un montage. */
const framing = ["scale(1)", "scale(1.35) translateY(8%)", "scale(1.7) translate(-6%, 12%)", "scale(1.1) translateY(2%)"];

/** Joue la vraie vidéo si elle existe, sinon un storyboard animé du modèle. */
export function VideoPreview({ video, onClose }: { video: VideoModel; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const scenes = [video.hook, ...video.scenes];
  const isLast = step === scenes.length - 1;

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (video.videoSrc || isLast || reduced) return;
    const timer = setTimeout(() => setStep((current) => current + 1), SCENE_MS);
    return () => clearTimeout(timer);
  }, [step, isLast, video.videoSrc]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      aria-label={`Exemple ${video.category} : ${video.hook}`}
      className="m-auto w-[min(90vw,400px,calc((100dvh-2rem)*9/16))] overflow-hidden rounded-[2rem] border border-volt/60 bg-black p-0 text-white shadow-[0_0_70px_rgba(193,255,0,.22)] backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      <div className="relative flex aspect-[9/16] flex-col justify-between p-5">
        {video.videoSrc ? (
          <video src={video.videoSrc} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            <Image
              src={video.image}
              alt=""
              fill
              sizes="400px"
              style={{ transform: framing[step % framing.length] }}
              className="object-cover transition-transform duration-[2400ms] ease-out motion-reduce:transition-none"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black via-black/50 via-40% to-transparent" />
          </>
        )}

        <div className="relative flex items-center justify-between gap-3">
          <span className="rounded-full bg-black/60 px-3 py-1.5 text-sm font-semibold text-volt backdrop-blur">{video.category}</span>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Fermer l'exemple" className={roundButton}>
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {!video.videoSrc && (
          <div className="relative">
            <p aria-live="polite" className="font-wide flex min-h-[8.5rem] items-end text-balance text-2xl leading-[1.02]">
              <span key={step} className="block animate-scene motion-reduce:animate-none">
                {scenes[step]}
              </span>
            </p>
            <div aria-hidden className="mt-5 flex gap-1.5">
              {scenes.map((scene, index) => (
                <span key={scene} className={cn("h-1 flex-1 rounded-full", index > step ? "bg-white/25" : "bg-volt")} />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between text-sm font-medium text-mist">
              <span>
                Storyboard, plan {step + 1} sur {scenes.length}
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  disabled={step === 0}
                  aria-label="Plan précédent"
                  className={roundButton}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => setStep(isLast ? 0 : step + 1)}
                  aria-label={isLast ? "Revoir depuis le début" : "Plan suivant"}
                  className={roundButton}
                >
                  {isLast ? <RotateCcw className="h-4 w-4" aria-hidden /> : <ArrowRight className="h-4 w-4" aria-hidden />}
                </button>
              </span>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
