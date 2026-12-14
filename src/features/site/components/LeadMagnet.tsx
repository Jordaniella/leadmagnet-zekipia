import Image from "next/image";
import { Zap } from "lucide-react";
import { LeadForm } from "@/features/site/components/LeadForm";
import { Container } from "@/features/site/components/shared";
import { leadMagnet } from "@/features/site/data/site";

export function LeadMagnet() {
  return (
    <section id="outils" aria-labelledby="outils-titre" className="scroll-mt-20 py-12">
      <Container>
        <div className="reveal relative grid overflow-hidden rounded-[2rem] border border-volt/60 bg-black shadow-[0_0_60px_rgba(193,255,0,.12)] lg:grid-cols-[1fr_1.05fr]">
          <div className="relative aspect-[4/3] lg:aspect-auto">
            <Image src="/visuels/pepites.webp" alt="" fill sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
          </div>
          <div className="relative p-6 pb-8 sm:p-10 lg:py-14 lg:pl-4 lg:pr-12">
            <h2 id="outils-titre" className="font-wide text-[1.75rem] uppercase leading-[0.95] sm:text-4xl">
              <span className="text-glow block text-5xl leading-none text-volt">45</span>
              <span className="mt-1 block">Outils Pépites</span>
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-mist">{leadMagnet.description}</p>
            <ul className="mb-8 mt-6 grid gap-3.5">
              {leadMagnet.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3 font-semibold leading-snug">
                  <Zap className="mt-0.5 h-4 w-4 shrink-0 fill-volt text-volt" aria-hidden />
                  {benefit}
                </li>
              ))}
            </ul>
            <LeadForm source="45-outils" />
          </div>
        </div>
      </Container>
    </section>
  );
}
