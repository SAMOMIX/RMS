import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";
import { SectionIntro } from "@/components/site/section-intro";
import { QuoteForm } from "@/components/site/quote-form";

export const metadata = {
  title: "Devis"
};

export const revalidate = 300;

export default async function DevisPage() {
  const { content } = await getSiteSettings();

  return (
    <SiteShell company={content.company} contact={content.contact}>
      <section className="section-shell pt-20">
        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionIntro
              eyebrow="Devis"
              title="Décrivez votre projet, RMS construit une réponse claire et rassurante."
              description="Un formulaire simple, un contact rapide et la possibilité de joindre vos plans, photos ou documents techniques."
            />
            <div className="mt-8 space-y-4">
              {["Devis gratuit", "Réponse rapide", "Possibilité de joindre des fichiers"].map((item) => (
                <div key={item} className="glass px-5 py-4 text-sm text-black">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>
    </SiteShell>
  );
}
