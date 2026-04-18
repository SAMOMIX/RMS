import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";
import { SectionIntro } from "@/components/site/section-intro";
import { GalleryGrid } from "@/components/site/gallery-grid";

export const metadata = {
  title: "Infos"
};

export const revalidate = 300;

export default async function InfosPage() {
  const { content } = await getSiteSettings();
  const company = content.company;

  return (
    <SiteShell company={company} contact={content.contact}>
      <section className="section-shell pt-20">
        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionIntro
              eyebrow="Qui sommes-nous"
              title="RMS, une structure agile pour des rénovations complètes et bien pilotées."
              description={content.about.presentation}
            />
            <div className="prose-premium mt-8 space-y-5">
              <p><strong>Date de création :</strong> {company.foundedAt}</p>
              <p><strong>Expérience :</strong> {company.experience}</p>
              <p><strong>Équipe :</strong> {content.about.team}</p>
              <p><strong>Garanties :</strong> {content.about.guarantees}</p>
              <p><strong>Zone d'intervention :</strong> {company.zone}</p>
            </div>
          </div>
          <aside className="space-y-4">
            {content.benefits.map((benefit) => (
              <div key={benefit} className="glass p-6">
                <p className="text-xs uppercase tracking-[0.32em] text-[#5d82a7]">Engagement</p>
                <p className="mt-3 text-2xl font-semibold text-black">{benefit}</p>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <section className="section-shell pt-24">
        <SectionIntro
          eyebrow="Interventions"
          title="Des projets suivis avec présence, méthode et sens du détail."
          description="La zone d'intervention reste flexible selon la typologie du chantier et l'organisation nécessaire."
        />
        <div className="mt-10">
          <GalleryGrid images={content.gallery.slice(0, 5)} />
        </div>
      </section>
    </SiteShell>
  );
}
