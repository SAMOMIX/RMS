import "./globals.css";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  icons: {
    icon: "/brand/logo-rms.png",
    shortcut: "/brand/logo-rms.png",
    apple: "/brand/logo-rms.png"
  },
  title: {
    default: "RMS | Rénovation Multi-Services",
    template: "%s | RMS"
  },
  description:
    "Rénovation Multi-Services accompagne vos projets d'électricité, plâtrerie, menuiserie et coordination de chantier partout en France.",
  openGraph: {
    title: "Rénovation Multi-Services",
    description: "Un site RMS plus rapide, plus net et pensé pour convertir les demandes de devis.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
