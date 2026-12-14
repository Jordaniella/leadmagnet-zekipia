import { Clapperboard, Filter, Gift, Megaphone, MessageSquareOff, Rocket, TrendingUp, Zap } from "lucide-react";
import { HeroCanvas } from "@/features/site/components/HeroCanvas";
import { Container, glowButton } from "@/features/site/components/shared";
import { hero, marquee } from "@/features/site/data/site";
import { cn } from "@/lib/utils";

const actions = [
  { href: "#premiere-pub-ia", label: "Lancer mes Pubs Ads", icon: Megaphone },
  { href: "#videos", label: "Créer mes Vidéos IA", icon: Clapperboard },
  { href: "#pour-toi", label: "Automatiser mon Tunnel", icon: Filter },
  { href: "#outils", label: "Accéder aux 45 Outils Gratuits", icon: Gift },
];

const reassuranceIcons = [Zap, MessageSquareOff, Rocket, TrendingUp];

export function Hero() {
  return (
    <section id="haut" className="relative">
      <div className="relative h-[46svh] min-h-[340px] sm:h-[57svh] sm:min-h-[430px]">
        <HeroCanvas />
      </div>

      <Container className="relative -mt-4 text-center">
        <h1 className="font-wide text-[2rem] uppercase leading-none sm:text-5xl">
          <span className="block">{hero.title}</span>
          <span className="text-glow block text-volt">{hero.highlight}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[38rem] text-pretty text-base leading-relaxed text-mist">
          {hero.problem} <strong className="font-semibold text-white">{hero.promise}</strong>
        </p>

        <nav
          aria-label="Choisir une solution"
          className="mt-9 grid grid-cols-2 gap-2 rounded-[2rem] border border-white/20 bg-night/70 p-2.5 lg:grid-cols-[1fr_1fr_1.1fr_1.35fr] lg:rounded-full"
        >
          {actions.map(({ href, label, icon: Icon }, index) => (
            <a
              key={href}
              href={href}
              className={cn(
                index === 0
                  ? cn(glowButton, "[font-stretch:100%] !font-bold")
                  : "site-focus inline-flex items-center justify-center gap-2.5 rounded-full bg-white/[0.07] font-semibold transition hover:bg-white/[0.14] hover:text-volt",
                "min-h-[3.75rem] rounded-[1.5rem] px-3 text-left text-sm leading-tight tracking-normal lg:rounded-full lg:text-sm",
              )}
            >
              <Icon className="h-[1.15rem] w-[1.15rem] shrink-0" aria-hidden />
              {label}
            </a>
          ))}
        </nav>

        <ul className="mx-auto mt-7 grid w-fit grid-cols-2 gap-x-4 gap-y-3 whitespace-nowrap text-left text-[0.8rem] font-medium tracking-normal sm:text-sm text-mist sm:flex sm:gap-x-9">
          {hero.reassurance.map((item, index) => {
            const Icon = reassuranceIcons[index];
            return (
              <li key={item} className="flex items-center gap-2">
                <Icon className="h-4 w-4 shrink-0 text-volt" aria-hidden /> {item}
              </li>
            );
          })}
        </ul>
      </Container>

      <Marquee />
    </section>
  );
}

function Marquee() {
  const items = Array.from({ length: 4 }, () => marquee).flat();

  return (
    <div className="mt-16 overflow-hidden bg-volt-fade py-3 text-night shadow-[0_0_40px_rgba(193,255,0,.18)]">
      <p className="sr-only">{marquee.join(", ")}</p>
      <div aria-hidden className="flex w-max animate-marquee motion-reduce:animate-none">
        {items.map((item, index) => (
          <span key={index} className="font-wide flex items-center whitespace-nowrap text-sm uppercase tracking-normal">
            {item}
            <Zap className="mx-7 h-4 w-4 fill-current" />
          </span>
        ))}
      </div>
    </div>
  );
}
