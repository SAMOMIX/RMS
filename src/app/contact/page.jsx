import Link from "next/link";
import { getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";
import { SectionIntro } from "@/components/site/section-intro";

export const metadata = {
  title: "Contact"
};

export const revalidate = 300;

export default async function ContactPage() {
  const { content } = await getSiteSettings();
  const { company, contact } = content;

  return (
    <SiteShell company={company} contact={contact}>
      <section className="section-shell pt-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionIntro
              eyebrow="Contact"
              title="Entrer en relation avec RMS doit être simple, direct et rassurant."
              description="Toutes les informations essentielles sont regroupées ici pour lancer votre projet sans friction."
            />
            <div className="mt-8 grid gap-4">
              <div className="glass p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-[#5d82a7]">Adresse</p>
                <p className="mt-3 text-black">{company.address}</p>
              </div>
              <div className="glass p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-[#5d82a7]">Téléphone</p>
                <p className="mt-3 text-black">{company.phone}</p>
              </div>
              <div className="glass p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-[#5d82a7]">Email</p>
                <p className="mt-3 text-black">{company.email}</p>
              </div>
              <div className="glass p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-[#5d82a7]">Horaires</p>
                <p className="mt-3 text-black">{company.hours}</p>
              </div>
              <div className="glass p-5">
                <p className="text-xs uppercase tracking-[0.32em] text-[#5d82a7]">Réseaux</p>
                <Link href={contact.facebook} target="_blank" className="mt-3 inline-block text-black underline decoration-[#5d82a7]">
                  Facebook
                </Link>
              </div>
            </div>
          </div>
          <div className="panel overflow-hidden">
            <iframe
              title="Carte RMS"
              src={contact.mapsEmbed}
              className="min-h-[640px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
