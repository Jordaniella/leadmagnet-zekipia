import { Logo, glowButton } from "@/features/site/components/shared";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-3 z-40 px-4">
      <div className="mx-auto flex max-w-[620px] items-center justify-between rounded-full border border-white/20 bg-night/80 py-2 pl-5 pr-2 backdrop-blur-xl">
        <a href="#haut" aria-label="Zekipia, retour en haut" className="site-focus rounded-lg">
          <Logo className="h-8 sm:h-9" />
        </a>
        <a href="#packs" className={cn(glowButton, "h-11 px-5 text-sm sm:px-7")}>
          Voir les packs
        </a>
      </div>
    </header>
  );
}
