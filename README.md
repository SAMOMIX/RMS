# RMS Premium Website

Site premium responsive pour **Rénovation Multi-Services (RMS)** construit avec **Next.js**, **TailwindCSS**, **Framer Motion**, **MongoDB**, **JWT**, **Nodemailer** et upload de fichiers.

## Lancer le projet

1. Copier `.env.example` vers `.env.local`
2. Renseigner `MONGODB_URI`, `JWT_SECRET`, `ADMIN_PASSWORD` et les variables SMTP
3. Installer les dépendances :

```bash
npm install
```

4. Démarrer en développement :

```bash
npm run dev
```

5. Ouvrir `http://localhost:3000`

## Accès admin

- URL : `/admin/login`
- Mot de passe : valeur de `ADMIN_PASSWORD`

## Fonctions incluses

- Pages : Accueil, Services, Infos, Actus, Devis, Contact
- Pages légales françaises
- Admin protégé par mot de passe + cookie JWT
- CRUD des actualités
- Edition des contenus principaux
- Upload local d'images pour l'admin
- Envoi de devis par email avec pièce jointe
- SEO de base : métadonnées, `robots.txt`, `sitemap.xml`

## Notes

- Si MongoDB n'est pas encore configuré, le site public fonctionne avec du contenu par défaut.
- Les opérations de sauvegarde admin et de gestion des actus nécessitent MongoDB.
