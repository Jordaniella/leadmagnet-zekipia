import Link from "next/link";
import { Instagram, Linkedin } from "lucide-react";
import { Container, Gap, Logo } from "@/features/site/components/shared";
import { links, offers } from "@/features/site/data/site";

const free = [
  { href: "#outils", label: "Outils gratuits" },
  { href: "#faq", label: "FAQ" },
];

const packs = offers.map((offer) => ({ href: `#${offer.id}`, label: offer.tab }));

const socials = [
  { label: "Instagram", icon: Instagram, href: links.instagram },
  { label: "LinkedIn", icon: Linkedin, href: links.linkedin },
];

const legal = [
  { href: "/mentions-legales", label: "Mentions légales" },
  { href: "/cgv", label: "CGV" },
  { href: "/confidentialite", label: "Confidentialité" },
];

const linkClass = "site-focus inline-flex min-h-11 items-center gap-2 rounded-lg transition-colors hover:text-volt";

function LinkColumn({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="font-wide-medium mb-1">{title}</p>
      <ul className="text-mist">
        {items.map((item) => (
          <li key={item.href}>
            {/* Lien natif pour les ancres : il ouvre aussi le bon onglet des packs. */}
            {item.href.startsWith("#") ? (
              <a href={item.href} className={linkClass}>
                {item.label}
              </a>
            ) : (
              <Link href={item.href} className={linkClass}>
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/15 pb-8 pt-16">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.7fr_1fr_1.2fr_1.2fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo className="h-14" />
            <p className="mt-5 max-w-xs text-pretty leading-relaxed text-mist">
              Pubs Ads, vidéos IA et tunnels de vente automatisés. Prêts à lancer.
            </p>
            <a
              href="https://extraordinaire.ai/fr/experts/jordana-justicia/"
              title="Jordana Justicia · Extraordinaire"
              target="_blank"
              rel="noopener noreferrer"
              className="site-focus mt-6 inline-block rounded-lg transition-opacity hover:opacity-85"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- badge externe fourni par Extraordinaire */}
              <img
                src="https://extraordinaire.ai/badge/extraordinaire-member-fr-dark.png"
                alt="Jordana Justicia, membre du réseau d’experts indépendants Extraordinaire"
                width={236}
                height={64}
                loading="lazy"
              />
            </a>
          </div>
          <LinkColumn title="Les packs" items={packs} />
          <LinkColumn title="Gratuit et infos" items={free} />
          <div>
            <p className="font-wide-medium mb-1">Me suivre</p>
            <ul className="text-mist">
              {socials.map(({ label, icon: Icon, href }) => (
                <li key={label}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      <Icon className="h-4 w-4" aria-hidden /> {label}
                    </a>
                  ) : (
                    <span className="flex min-h-11 flex-wrap items-center gap-x-2">
                      <Icon className="h-4 w-4" aria-hidden /> {label} <Gap />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-6 border-t border-white/15 pt-5 text-sm text-mist">
          <span>© {new Date().getFullYear()} Zekipia</span>
          {legal.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
