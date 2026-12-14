import { Mail, MessageCircle, Plus } from "lucide-react";
import { Container, Logo, SectionTitle, glowButton } from "@/features/site/components/shared";
import { faq, links } from "@/features/site/data/site";
import { cn } from "@/lib/utils";

export function Faq() {
  const ContactIcon = links.whatsapp ? MessageCircle : Mail;

  return (
    <section id="faq" aria-labelledby="faq-titre" className="scroll-mt-16 py-20 sm:py-24">
      <Container className="max-w-[860px]">
        <SectionTitle id="faq-titre">Tes dernières questions.</SectionTitle>
        <div className="mt-12 border-t border-white/20">
          {faq.map((item) => (
            <details key={item.question} name="faq" className="group border-b border-white/20">
              <summary className="site-focus flex cursor-pointer list-none items-center justify-between gap-5 rounded-lg py-5 text-base font-bold transition-colors hover:text-volt group-open:text-volt [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none" aria-hidden />
              </summary>
              <p className="max-w-[42rem] text-pretty pb-7 text-base leading-relaxed text-mist">{item.answer}</p>
            </details>
          ))}
        </div>

        <div className="mx-auto mt-20 flex max-w-[620px] flex-col items-center justify-between gap-5 rounded-[2rem] border border-white/25 bg-night p-5 sm:flex-row sm:rounded-full sm:p-3 sm:pl-9">
          <Logo className="h-12" />
          <a href={links.whatsapp || `mailto:${links.email}`} className={cn(glowButton, "h-14 w-full px-8 sm:w-auto")}>
            <ContactIcon className="h-[1.1rem] w-[1.1rem]" aria-hidden />
            {links.whatsapp ? "Écris-moi sur WhatsApp" : "Écris-moi ta question"}
          </a>
        </div>
      </Container>
    </section>
  );
}
