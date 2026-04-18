import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

export function SiteShell({ company, contact, children }) {
  return (
    <div className="pb-10">
      <SiteHeader companyName={company.shortName || company.name} />
      {children}
      <SiteFooter company={company} contact={contact} />
    </div>
  );
}
