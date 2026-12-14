import { Check, X } from "lucide-react";
import { Container, SectionTitle } from "@/features/site/components/shared";
import { fit } from "@/features/site/data/site";
import { cn } from "@/lib/utils";

const columns = [
  { title: "Oui.", items: fit.yes, icon: Check, positive: true },
  { title: "Non.", items: fit.no, icon: X, positive: false },
];

export function Fit() {
  return (
    <section aria-labelledby="fit-titre" className="py-20 sm:py-24">
      <Container>
        <SectionTitle id="fit-titre" className="reveal">
          C&apos;est fait pour toi&nbsp;?
        </SectionTitle>
        <div className="mx-auto mt-12 grid max-w-[920px] gap-5 md:grid-cols-2">
          {columns.map(({ title, items, icon: Icon, positive }) => (
            <div
              key={title}
              className={cn(
                "reveal rounded-[1.75rem] border p-7 sm:p-9",
                positive ? "border-volt/50 bg-panel-sheen" : "border-white/15 bg-panel/60",
              )}
            >
              <h3 className={cn("font-wide text-3xl uppercase", positive ? "text-glow text-volt" : "text-alert")}>{title}</h3>
              <ul className="mt-5 divide-y divide-white/15">
                {items.map((item) => (
                  <li key={item} className={cn("flex gap-4 py-4 leading-snug", positive ? "font-medium" : "text-mist")}>
                    <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", positive ? "text-volt" : "text-alert")} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
