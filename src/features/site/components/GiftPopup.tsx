"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { LEAD_SENT_EVENT, LeadForm } from "@/features/site/components/LeadForm";
import { cn } from "@/lib/utils";

const LEAD_KEY = "zekipia-cadeau-recu";
const SEEN_KEY = "zekipia-cadeau-vu";

/** Le stockage peut être bloqué par le navigateur : le cadeau doit marcher quand même. */
function remember(storage: "localStorage" | "sessionStorage", key: string) {
  try {
    window[storage].setItem(key, "1");
  } catch {}
}
function remembers(storage: "localStorage" | "sessionStorage", key: string) {
  try {
    return window[storage].getItem(key) === "1";
  } catch {
    return false;
  }
}

/**
 * Cadeau flottant en bas à droite.
 * Il s'ouvre seul une fois par visite, quand la personne a dépassé les packs sans cliquer sur « Acheter ».
 */
export function GiftPopup() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);
  const badge = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    if (remembers("localStorage", LEAD_KEY)) return;
    let finished = false;
    let autoOpened = remembers("sessionStorage", SEEN_KEY);

    const handleScroll = () => {
      if (finished) return;
      const offers = document.getElementById("packs")?.getBoundingClientRect();
      const form = document.getElementById("outils")?.getBoundingClientRect();
      const height = window.innerHeight;
      // Pas de doublon : le badge s'efface devant le formulaire principal.
      const formOnScreen = !!form && form.top < height * 0.75 && form.bottom > height * 0.25;
      setVisible(window.scrollY > height * 0.6 && !formOnScreen);

      const typing = document.activeElement instanceof HTMLInputElement;
      if (!autoOpened && !typing && !document.querySelector("dialog[open]") && offers && offers.bottom < height * 0.45) {
        autoOpened = true;
        remember("sessionStorage", SEEN_KEY);
        setOpen(true);
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (event.target instanceof Element && event.target.closest("[data-achat]")) {
        autoOpened = true;
        remember("sessionStorage", SEEN_KEY);
      }
    };

    const handleLead = () => {
      finished = true;
      remember("localStorage", LEAD_KEY);
      // Si l'envoi vient du cadeau, on laisse le message de confirmation à l'écran.
      if (!openRef.current) setVisible(false);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("click", handleClick);
    window.addEventListener(LEAD_SENT_EVENT, handleLead);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClick);
      window.removeEventListener(LEAD_SENT_EVENT, handleLead);
    };
  }, []);

  const close = () => {
    setOpen(false);
    if (remembers("localStorage", LEAD_KEY)) setVisible(false);
    else badge.current?.focus({ preventScroll: true });
  };

  const openFromBadge = () => {
    setOpen(true);
    remember("sessionStorage", SEEN_KEY);
    requestAnimationFrame(() => panel.current?.querySelector("input")?.focus({ preventScroll: true }));
  };

  return (
    <div
      className="pointer-events-none fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6"
      onKeyDown={(event) => event.key === "Escape" && open && close()}
    >
      {open && (
        <div
          ref={panel}
          id="cadeau"
          role="dialog"
          aria-labelledby="cadeau-titre"
          className="pointer-events-auto max-h-[calc(100dvh-2rem)] w-[min(calc(100vw-2rem),350px)] animate-scene overflow-y-auto rounded-[1.75rem] border border-volt/60 bg-night p-5 shadow-[0_20px_80px_rgba(0,0,0,.8),0_0_44px_rgba(193,255,0,.18)] motion-reduce:animate-none"
        >
          <div className="flex items-center gap-3">
            <Image src="/visuels/cadeau.webp" alt="" width={84} height={84} className="-ml-1 h-[84px] w-[84px] shrink-0 rounded-2xl" />
            <h2 id="cadeau-titre" className="font-wide text-balance text-lg leading-tight">
              Pas encore décidé&nbsp;? <span className="text-volt">Pars avec un cadeau.</span>
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Fermer"
              className="site-focus grid h-11 w-11 shrink-0 place-items-center self-start rounded-full bg-white/10 transition hover:bg-volt hover:text-night"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <p className="mb-4 mt-3 text-pretty text-[0.95rem] leading-relaxed text-mist">
            Mes 45 outils IA, marketing et automatisation, gratuitement. Ton prénom, ton email, et la liste est à toi.
          </p>
          <LeadForm source="popup-cadeau" compact />
        </div>
      )}

      <button
        ref={badge}
        type="button"
        onClick={openFromBadge}
        aria-label="Cadeau gratuit : les 45 outils"
        aria-haspopup="dialog"
        tabIndex={visible && !open ? 0 : -1}
        aria-hidden={!visible || open}
        className={cn(
          "site-focus group relative ml-auto block rounded-full transition duration-500 motion-reduce:transition-none",
          open && "hidden",
          visible ? "pointer-events-auto" : "invisible translate-y-8 opacity-0",
        )}
      >
        <span className="block h-[76px] w-[76px] overflow-hidden rounded-full border-2 border-volt bg-black shadow-volt transition duration-300 group-hover:shadow-volt-lg sm:h-[88px] sm:w-[88px]">
          <Image
            src="/visuels/cadeau.webp"
            alt=""
            width={88}
            height={88}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-110 motion-reduce:transform-none"
          />
        </span>
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-volt px-3 py-1 text-xs font-extrabold uppercase tracking-normal text-night">
          Gratuit
        </span>
      </button>
    </div>
  );
}
