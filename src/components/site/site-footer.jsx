import { Facebook } from "lucide-react";
import { RMSLogo } from "@/components/site/rms-branding";

export function SiteFooter({ company, contact }) {
  return (
    <footer className="section-shell pb-8 pt-20">
      <div className="panel overflow-hidden">
        <div className="grid gap-10 px-6 py-10 md:grid-cols-[1.4fr_0.9fr_0.9fr] md:px-10">
          <div>
            <RMSLogo className="h-auto w-[220px]" />
            <p className="mt-4 max-w-xl text-sm leading-7 text-black">
              RMS conçoit des rénovations fiables, élégantes et durables, avec une attention particulière portée à la coordination et aux finitions.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#5d82a7]">Contact</p>
            <div className="mt-4 space-y-2 text-sm text-black">
              <p>{company.address}</p>
              <p>{company.phone}</p>
              <p>{company.email}</p>
            </div>
          </div>
          <div className="flex flex-col">
            <p className="text-xs uppercase tracking-[0.3em] text-[#5d82a7]">Légal</p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-black">
              <a href="/mentions-legales">Mentions légales</a>
              <a href="/politique-confidentialite">Politique de confidentialité</a>
              <a href="/conditions-utilisation">Conditions d'utilisation</a>
            </div>
            <div className="mt-auto flex justify-end pt-6">
              <a
                href={contact?.facebook || "https://facebook.com"}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook RMS"
                className="hover-lift inline-flex border-2 border-black bg-[#5d82a7] p-3 text-white"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
