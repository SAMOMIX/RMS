import { ArrowRight, ChevronDown } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function HeroSection({ company, hero, shortcuts }) {
  return (
    <section className="section-shell relative overflow-hidden pt-10">
      <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="panel relative overflow-hidden px-6 pb-10 pt-24 sm:px-10 sm:pt-28">
          <div className="relative">
            <p className="text-xs uppercase tracking-[0.42em] text-[#5d82a7]">
              Excellence chantier · Confiance · Détail
            </p>
            <h1 className="mt-6 max-w-4xl text-5xl font-bold leading-none text-black sm:text-6xl xl:text-7xl">
              <span className="text-gradient">{company.name}</span>
              <span className="mt-4 block text-[0.58em] font-medium leading-[1.15] text-black">
                {hero.title}
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-8 text-black sm:text-lg">{hero.subtitle}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <MagneticButton href="/devis" className="gap-2">
                {hero.cta}
                <ArrowRight size={16} />
              </MagneticButton>
              <a
                href="#featured"
                className="inline-flex items-center gap-2 text-sm font-medium text-black transition hover:text-[#5d82a7]"
              >
                Explorer l'univers RMS
                <ChevronDown size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="grid gap-5 self-end">
          {shortcuts.map((shortcut) => (
            <a key={shortcut.href} href={shortcut.href} className="glass hover-lift group p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm uppercase tracking-[0.3em] text-[#5d82a7]">Accès rapide</span>
                <ArrowRight className="text-[#5d82a7] transition group-hover:translate-x-1" size={18} />
              </div>
              <p className="mt-5 text-2xl font-semibold text-black">{shortcut.label}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
