import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";

export const metadata = { title: "Mentions légales" };

export const revalidate = 300;

export default async function MentionsLegalesPage() {
  const { content } = await getSiteSettings();
  const { company } = content;

  return (
    <SiteShell company={company} contact={content.contact}>
      <section className="section-shell pt-20">
        <div className="panel prose-premium p-8">
          <h1 className="text-5xl font-bold text-black">Mentions légales</h1>
          <p><strong>Nom entreprise :</strong> {company.socialName || company.name}</p>
          <p><strong>Siege social :</strong> {company.address}</p>
          <p><strong>RCS :</strong> {company.rcs}</p>
          <p><strong>SIRET :</strong> {company.siret}</p>
          <p><strong>Capital :</strong> {company.legalCapital}</p>
          <p><strong>TVA intracommunautaire :</strong> {company.vat}</p>
          <p><strong>Email :</strong> {company.email}</p>
          <p><strong>Hébergeur :</strong> {company.host}</p>
        </div>
      </section>
    </SiteShell>
  );
}
