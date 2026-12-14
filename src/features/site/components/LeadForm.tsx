"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Gap, glowButton } from "@/features/site/components/shared";
import { links } from "@/features/site/data/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "done" | "error";

/** Émis quand un contact est envoyé : le cadeau flottant n'a plus lieu d'être. */
export const LEAD_SENT_EVENT = "zekipia:lead-sent";

const inputClass =
  "site-focus mt-1.5 w-full rounded-2xl border border-white/35 bg-black/50 px-4 text-base font-medium text-white";
const buttonClass = `${glowButton} w-full px-5 text-base disabled:opacity-60`;

export function LeadForm({ source, compact = false }: { source: string; compact?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const height = compact ? "h-12" : "h-14";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setStatus("sending");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, email, source }),
      });
      setStatus(response.ok ? "done" : "error");
      if (response.ok) window.dispatchEvent(new Event(LEAD_SENT_EVENT));
    } catch {
      setStatus("error");
    }
  };

  return (
    <div aria-live="polite">
      {status === "done" ? (
        <div className="rounded-2xl border border-volt/50 bg-volt/10 p-5">
          <p className="text-base font-extrabold">C&apos;est bon, {firstName.trim()}.</p>
          {links.tools ? (
            <a href={links.tools} className={cn(buttonClass, height, "mt-4")}>
              Ouvrir les 45 outils <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          ) : (
            <p className="mt-2">
              Ta liste est ici : <Gap>[LIEN DES 45 OUTILS]</Gap>
            </p>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className={cn("grid", compact ? "gap-3" : "gap-4 sm:grid-cols-2")}>
            <label className="text-sm font-bold">
              Prénom
              <input
                name="firstName"
                required
                maxLength={80}
                pattern=".*\S.*"
                autoComplete="given-name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                className={cn(inputClass, height)}
              />
            </label>
            <label className="text-sm font-bold">
              Email
              <input
                name="email"
                type="email"
                required
                maxLength={254}
                pattern="\S+@\S+\.\S+"
                title="Une adresse complète, par exemple toi@exemple.com"
                autoComplete="email"
                className={cn(inputClass, height)}
              />
            </label>
          </div>
          <button type="submit" disabled={status === "sending"} className={cn(buttonClass, height, compact ? "mt-4" : "mt-5")}>
            {status === "sending" ? "Envoi en cours…" : compact ? "Recevoir mon cadeau" : "Accéder aux 45 outils gratuits"}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
          {status === "error" && (
            <p className="mt-3 text-sm font-semibold text-alert">
              L&apos;envoi n&apos;a pas marché. Réessaie, ou écris à {links.email}.
            </p>
          )}
          <p className="mt-3 text-center text-sm text-mist">
            Ce que je fais de tes données :{" "}
            <Link href="/confidentialite" className="underline underline-offset-2">
              confidentialité
            </Link>
          </p>
        </form>
      )}
    </div>
  );
}
