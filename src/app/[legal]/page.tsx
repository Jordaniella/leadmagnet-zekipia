import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container, Logo, TextWithGaps } from "@/features/site/components/shared";
import { legalPages, links } from "@/features/site/data/site";

type Props = { params: { legal: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legalPages).map((legal) => ({ legal }));
}

export function generateMetadata({ params }: Props): Metadata {
  return { title: `${legalPages[params.legal]?.title} | Zekipia`, robots: { index: false } };
}

export default function LegalPage({ params }: Props) {
  const page = legalPages[params.legal];

  return (
    <main className="min-h-screen bg-night py-12 font-archivo text-white">
      <Container className="max-w-[720px]">
        <Logo className="mb-10 h-11" />
        <Link href="/" className="site-focus inline-flex items-center gap-2 rounded-lg text-sm font-semibold">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Retour au site
        </Link>
        <h1 className="font-wide mt-8 text-balance text-3xl">{page.title}</h1>
        {page.sections.map((section) => (
          <section key={section.title} className="mt-8">
            <h2 className="text-lg font-bold">{section.title}</h2>
            <p className="mt-2 leading-7 text-mist">
              <TextWithGaps text={section.text} />
            </p>
          </section>
        ))}
        <p className="mt-10 border-t border-white/15 pt-6 text-mist">
          Contact :{" "}
          <a href={`mailto:${links.email}`} className="font-semibold text-white underline underline-offset-4">
            {links.email}
          </a>
        </p>
      </Container>
    </main>
  );
}
