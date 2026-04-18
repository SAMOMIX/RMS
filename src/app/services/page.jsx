import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";
import { SectionIntro } from "@/components/site/section-intro";
import { ServiceGrid } from "@/components/site/service-grid";
import { GalleryGrid } from "@/components/site/gallery-grid";
import { FAQAccordion } from "@/components/site/faq-accordion";
import { Testimonials } from "@/components/site/testimonials";

export const metadata = {
  title: "Services"
};

export const revalidate = 300;

export default async function ServicesPage() {
  const { content } = await getSiteSettings();

  return (
    <SiteShell company={content.company} contact={content.contact}>
      <div className="section-shell pt-20">
        <SectionIntro
          eyebrow="Savoir-faire"
          title="Electricité générale, plâtrerie et menuiserie au service d'une rénovation complète."
          description="Des prestations transversales pour des projets cohérents, élégants et techniquement maîtrisés."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {["Electricité générale", "Plâtrerie", "Menuiserie"].map((label) => (
            <div key={label} className="glass p-5 text-lg font-medium text-black">
              {label}
            </div>
          ))}
        </div>
      </div>

      <section className="section-shell pt-16">
        <ServiceGrid services={content.services} />
      </section>

      <section className="section-shell pt-24">
        <SectionIntro
          eyebrow="Réalisations"
          title="Une galerie pensée comme un portfolio de confiance."
          description="Volumes, matières, lumière et précision: RMS raconte ses interventions par l'image."
        />
        <div className="mt-10">
          <GalleryGrid images={content.gallery.slice(0, 4)} />
        </div>
      </section>

      <section id="faq" className="section-shell pt-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionIntro
            eyebrow="Questions fréquentes"
            title="Des réponses claires pour cadrer votre projet."
            description="Avant devis ou avant chantier, chaque point clé peut être abordé simplement."
          />
          <FAQAccordion items={content.faqs} />
        </div>
      </section>

      <section className="section-shell pt-24">
        <SectionIntro
          eyebrow="Avis clients"
          title="La qualité perçue compte autant que la qualité livrée."
          description="Quelques retours clients qui mettent en avant le sérieux, la coordination et les finitions."
          align="center"
        />
        <div className="mt-10">
          <Testimonials items={content.testimonials} />
        </div>
      </section>
    </SiteShell>
  );
}
