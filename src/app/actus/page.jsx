import { getSitePosts, getSiteSettings } from "@/lib/site-content";
import { SiteShell } from "@/components/site/site-shell";
import { SectionIntro } from "@/components/site/section-intro";
import { PostsFeed } from "@/components/site/posts-feed";

export const metadata = {
  title: "Actus"
};

export const revalidate = 300;

export default async function ActusPage() {
  const [{ content }, { posts }] = await Promise.all([getSiteSettings(), getSitePosts()]);

  return (
    <SiteShell company={content.company} contact={content.contact}>
      <section className="section-shell pt-20">
        <SectionIntro
          eyebrow="Actus"
          title="Un flux éditorial vivant, pensé comme une vitrine de chantier."
          description="Actualités, avant/après, avancées de projets et prises de parole de l'entreprise dans un format direct et visuel."
        />
        <div className="mt-10">
          <PostsFeed posts={posts} />
        </div>
      </section>
    </SiteShell>
  );
}
