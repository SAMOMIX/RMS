import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";

export const metadata = { title: "Politique de confidentialité" };

export const revalidate = 300;

export default async function PrivacyPage() {
  const { content } = await getSiteSettings();
  const { company } = content;

  return (
    <SiteShell company={company} contact={content.contact}>
      <section className="section-shell pt-20">
        <div className="panel prose-premium p-8">
          <h1 className="text-5xl font-bold text-black">Politique de confidentialité</h1>
          <p>Les données transmises via les formulaires de contact et de devis sont utilisées uniquement pour répondre aux demandes adressées à {company.socialName || company.name}.</p>
          <p>Les données collectées peuvent inclure le nom, l'email, l'objet, le message et les pièces jointes communiquées volontairement par l'utilisateur.</p>
          <p>Pour toute demande relative à l'accès, la modification ou la suppression de vos données, contactez {company.email}.</p>
          <p>L'hébergement du site est assuré par : {company.host}.</p>
        </div>
      </section>
    </SiteShell>
  );
}
