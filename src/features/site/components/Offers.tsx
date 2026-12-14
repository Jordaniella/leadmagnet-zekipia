"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { Container, SectionTitle, glowButton } from "@/features/site/components/shared";
import { links, offers, type OfferId, type Pack } from "@/features/site/data/site";
import { cn } from "@/lib/utils";

export function Offers() {
  const [active, setActive] = useState<OfferId>("videos");
  const tabs = useRef<Partial<Record<OfferId, HTMLButtonElement | null>>>({});
  const activeIndex = offers.findIndex((offer) => offer.id === active);

  // Un lien vers un onglet (#videos) ou un pack (#premiere-pub-ia) ouvre directement le bon endroit.
  useEffect(() => {
    const syncWithHash = () => {
      const target = window.location.hash.slice(1);
      const match = offers.find((offer) => offer.id === target || offer.packs.some((pack) => pack.id === target));
      if (!match) return;
      setActive(match.id);
      // Le pack n'est affiché qu'après le changement d'onglet : on le rejoint ensuite.
      if (match.id !== target) {
        requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: "center" }));
      }
    };
    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  const select = (id: OfferId) => {
    setActive(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
  };

  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % offers.length,
      ArrowLeft: (index - 1 + offers.length) % offers.length,
      Home: 0,
      End: offers.length - 1,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(offers[next].id);
    tabs.current[offers[next].id]?.focus();
  };

  return (
    <section id="packs" aria-labelledby="packs-titre" className="relative py-24 sm:py-32">
      {offers.map((offer) => (
        <span key={offer.id} id={offer.id} aria-hidden className="absolute top-0" />
      ))}
      <Container>
        <SectionTitle id="packs-titre">
          Choisis ton <span className="text-volt">arme.</span>
        </SectionTitle>

        <div role="tablist" aria-label="Type de pack" className="mt-12 grid grid-cols-3 gap-2.5 sm:gap-5">
          {offers.map((offer, index) => {
            const isActive = offer.id === active;
            return (
              <button
                key={offer.id}
                ref={(element) => {
                  tabs.current[offer.id] = element;
                }}
                type="button"
                role="tab"
                id={`onglet-${offer.id}`}
                aria-selected={isActive}
                aria-controls={`panneau-${offer.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(offer.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "site-focus group overflow-hidden rounded-2xl border bg-black transition duration-500 sm:rounded-[1.75rem]",
                  isActive ? "border-volt shadow-[0_0_36px_rgba(193,255,0,.2)]" : "border-white/15 hover:border-white/40",
                )}
              >
                <span className="relative block aspect-square sm:aspect-[4/3]">
                  <Image
                    src={offer.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 360px, 33vw"
                    className={cn(
                      "object-cover transition duration-700 group-hover:scale-105 motion-reduce:transform-none",
                      !isActive && "opacity-45 group-hover:opacity-80",
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "font-wide flex min-h-12 items-center justify-center text-balance px-1 pb-4 pt-2 text-[0.7rem] uppercase leading-tight tracking-tight transition-colors sm:pb-6 sm:text-base",
                    isActive ? "text-volt" : "text-white",
                  )}
                >
                  {offer.tab}
                </span>
              </button>
            );
          })}
        </div>

        {/* Le courant passe de l'onglet choisi vers ses packs. */}
        <div aria-hidden className="relative h-12">
          <span
            style={{ left: `${((activeIndex * 2 + 1) / 6) * 100}%` }}
            className="absolute inset-y-0 w-0.5 bg-volt shadow-volt transition-[left] duration-500 ease-out motion-reduce:transition-none"
          />
        </div>

        <div className="rounded-[2rem] border border-volt/40 bg-panel/60 p-4 sm:p-8 md:p-5 lg:p-10">
          {offers.map((offer) => (
            <div
              key={offer.id}
              role="tabpanel"
              id={`panneau-${offer.id}`}
              aria-labelledby={`onglet-${offer.id}`}
              hidden={offer.id !== active}
            >
              <div className="px-2 pt-3 text-center sm:pt-0">
                <h3 className="font-wide text-balance text-[1.35rem] leading-[1.05] sm:text-[1.75rem]">{offer.title}</h3>
                {offer.subtitle && <p className="mt-3 text-base font-bold">{offer.subtitle}</p>}
                {offer.text && <p className="mx-auto mt-2 max-w-xl text-pretty text-base text-mist">{offer.text}</p>}
              </div>
              <div className={cn(
                  "mt-8 grid animate-scene gap-5 motion-reduce:animate-none",
                  offer.packs.length === 3 ? "md:grid-cols-3" : "mx-auto max-w-[760px] md:grid-cols-2",
                )}>
                {offer.packs.map((pack) => (
                  <PackCard key={pack.name} pack={pack} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PackCard({ pack }: { pack: Pack }) {
  const orderByEmail = `mailto:${links.email}?subject=${encodeURIComponent(`Commande : ${pack.name}`)}`;

  return (
    <article
      id={pack.id}
      className={cn(
        "relative flex scroll-mt-28 flex-col rounded-[1.5rem] border bg-panel-sheen p-6 transition-colors md:p-5 duration-500 target:border-volt lg:p-7",
        pack.featured ? "border-volt shadow-[0_0_40px_rgba(193,255,0,.12)]" : "border-white/20",
      )}
    >
      {pack.badge && (
        <span className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-volt px-3 py-1.5 text-xs font-bold text-night">
          <Star className="h-3 w-3 fill-current" aria-hidden /> {pack.badge}
        </span>
      )}
      <h4 className="font-wide-medium text-balance text-lg leading-snug">{pack.name}</h4>
      <p className="mt-2 text-pretty leading-relaxed text-mist">{pack.description}</p>
      <div className="mb-7 mt-auto pt-7">
        <p className="font-wide text-4xl">{pack.price}</p>
        {pack.priceNote && <p className="mt-2 text-sm font-medium text-volt">{pack.priceNote}</p>}
      </div>
      <a
        data-achat
        href={pack.checkoutUrl || orderByEmail}
        aria-label={`Acheter ce pack : ${pack.name}`}
        className={cn(
          pack.featured
            ? glowButton
            : "site-focus inline-flex items-center justify-center gap-2.5 rounded-full bg-white font-wide-medium text-night transition hover:bg-volt",
          "h-14 gap-2 whitespace-nowrap px-3 text-base md:text-sm lg:text-base",
        )}
      >
        Acheter ce pack <ArrowRight className="h-4 w-4 shrink-0 md:hidden lg:block" aria-hidden />
      </a>
    </article>
  );
}
