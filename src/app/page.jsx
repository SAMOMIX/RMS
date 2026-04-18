import Image from "next/image";
import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";
import { HeroSection } from "@/components/site/hero-section";
import { SectionIntro } from "@/components/site/section-intro";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Testimonials } from "@/components/site/testimonials";
import { FAQAccordion } from "@/components/site/faq-accordion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { RMSLogo } from "@/components/site/rms-branding";

export const revalidate = 300;

export default async function HomePage() {
  const { content } = await getSiteSettings();

  return (
    <SiteShell company={content.company} contact={content.contact}>
      <HeroSection company={content.company} hero={content.hero} shortcuts={content.shortcuts} />

      <AnimatedSection id="featured" className="section-shell pt-20">
        <SectionIntro
          eyebrow="Sélection"
          title="Trois expertises, un même niveau d'exigence."
          description="RMS structure vos projets avec une esthétique maîtrisée, une exécution précise et une forte culture du service."
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {content.featuredServices.map((service) => (
            <article key={service.slug} className="group panel hover-lift overflow-hidden">
              <div className="relative min-h-[360px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/25 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <p className="text-xs uppercase tracking-[0.32em] text-[#5d82a7]">Savoir-faire</p>
                  <h3 className="mt-4 text-3xl font-semibold text-black">{service.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-7 text-black">{service.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell pt-24">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="panel p-8">
            <p className="text-xs uppercase tracking-[0.34em] text-[#5d82a7]">Méthode RMS</p>
            <h2 className="mt-4 text-5xl font-bold text-black">Une rénovation pensée pour convertir la complexité en clarté.</h2>
            <p className="mt-6 text-base leading-8 text-black">
              Nous combinons coordination technique, sens esthétique et communication fluide pour offrir une expérience chantier sereine et un résultat durable.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              "25+ ans d'experience artisanale",
              "Equipe qualifiee et reactive",
              "Materiaux de qualite",
              "Suivi client personnalise"
            ].map((item) => (
              <div key={item} className="glass p-6">
                <p className="text-3xl font-bold text-black">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell pt-20">
        <div className="panel p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.34em] text-[#5d82a7]">Signature RMS</p>
              <h2 className="mt-4 text-4xl font-bold text-black">Une identité sobre, professionnelle et immédiatement reconnaissable.</h2>
              <p className="mt-5 text-base leading-8 text-black">
                RMS : Vos travaux, Notre mission, Votre satisfaction. Une entreprise disponible, réactive et engagée pour des finitions haut de gamme.
              </p>
            </div>
            <RMSLogo className="h-auto w-[240px] shrink-0" />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell pt-24">
        <SectionIntro
          eyebrow="Confiance"
          title="Ils nous confient leurs espaces les plus exigeants."
          description="Un aperçu du ressenti client avant de passer à la demande de devis."
        />
        <div className="mt-10">
          <Testimonials items={content.testimonials} />
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell pt-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionIntro
              eyebrow="FAQ"
              title="Les réponses qui rassurent avant d'engager votre projet."
              description="Disponibilité, périmètre d'intervention, coordination et devis: l'essentiel en quelques points."
            />
          </div>
          <FAQAccordion items={content.faqs.slice(0, 3)} />
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell pt-24">
        <div className="panel px-8 py-10 text-center sm:px-12">
          <p className="text-xs uppercase tracking-[0.4em] text-[#5d82a7]">Passage à l'action</p>
          <h2 className="mt-4 text-5xl font-bold text-black">Un chantier bien préparé commence par un devis clair.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-black">
            Parlez-nous de votre besoin, partagez vos contraintes et laissez RMS construire une réponse à la hauteur du projet.
          </p>
          <div className="mt-8 flex justify-center">
            <MagneticButton href="/devis">Demander un devis</MagneticButton>
          </div>
        </div>
      </AnimatedSection>
    </SiteShell>
  );
}
