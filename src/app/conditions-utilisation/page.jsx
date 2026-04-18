import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";

export const metadata = { title: "Conditions d'utilisation" };

export const revalidate = 300;

export default async function TermsPage() {
  const { content } = await getSiteSettings();
  const { company } = content;

  return (
    <SiteShell company={company} contact={content.contact}>
      <section className="section-shell pt-20">
        <div className="panel prose-premium p-8">
          <h1 className="text-5xl font-bold text-black">Conditions d'utilisation</h1>
          <p>Le présent site a pour objet de présenter les services de {company.socialName || company.name} et de faciliter les prises de contact ou demandes de devis.</p>
          <p>L'utilisateur s'engage à transmettre des informations exactes lorsqu'il utilise les formulaires du site.</p>
          <p>Les contenus, visuels, textes et éléments graphiques sont protégés et ne peuvent être réutilisés sans autorisation préalable.</p>
        </div>
      </section>
    </SiteShell>
  );
}
