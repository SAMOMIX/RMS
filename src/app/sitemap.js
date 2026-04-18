const routes = [
  "",
  "/services",
  "/infos",
  "/actus",
  "/devis",
  "/contact",
  "/mentions-legales",
  "/politique-confidentialite",
  "/conditions-utilisation"
];

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date()
  }));
}
