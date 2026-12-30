# Portfolio de Christian ADIKPETO

Portfolio personnel construit le 30 décembre 2026 à partir des données du dossier
`F:\retour\portfolio` sur le PC de Christian (textes, projets, parcours, photos),
dans l'esprit du portfolio de Wilfried POLORIGNI
(https://wilfriedpolorigni.pages.dev/) : accueil avec projet signature, sections
numérotées, projets cliquables avec fiche détail, compétences reliées aux projets,
parcours, galerie et contact. Aucun texte ni design exact n'a été copié.

## Contenu

- Accueil : disponibilité, portrait, chiffres, carte Gangstar Bénin jouable
- 01 À propos · 02 Projets (8 réalisations, fiches détail) · 03 Services
  (avec les prix connus) · 04 Contenu & montage · 05 Compétences
- 06 Parcours (IMI, IOAI 2025/2026, TINIMA, FLL, objectif IFRI)
- 07 Galerie terrain · 08 Contact (formulaire WhatsApp / email, sans serveur)
- Mode clair / sombre, menu mobile, animations discrètes

Corrections appliquées par rapport à l'ancien portfolio du dossier :
WhatsApp CA Technology actuel (+229 01 67 46 38 64, l'ancien numéro a été retiré),
horaires avec fermeture les jours de fête, IFRI présenté comme préinscription
en cours, projets récents ajoutés (Gangstar Bénin, site CA Technology, sites de vœux).

## Ouvrir directement (sans terminal)

Ouvrir `F:\retour\index.html` sur le PC et cliquer sur la carte
« Portfolio Christian » : elle ouvre directement `site/index.html`,
la version statique du portfolio. Aucune installation, aucun serveur.

## Lancer en local (développement)

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Vérifier avant mise en ligne

```bash
npm run lint
npm run build
```

## Technique

Next.js (App Router) + React + TypeScript, Tailwind CSS, shadcn/ui,
Motion et Lucide — selon l'instruction permanente de Christian pour les
nouveaux sites modernes.

État au 30 décembre 2026 : construit et vérifié en local (build, captures
ordinateur et mobile), **pas encore publié en ligne**. Mise en ligne possible
sur GitHub + Vercel après validation de Christian.
