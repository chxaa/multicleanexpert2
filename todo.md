# MultiClean Expert - Site Web Professionnel

## Directives de Design

### Références de Design
- **Style**: Moderne, Professionnel, Écologique
- **Inspiration**: Sites de services résidentiels premium avec une touche écologique
- **Approche**: Clean, Rassurant, Accessible

### Palette de Couleurs
- **Primaire**: #059669 (Vert émeraude - écologique, confiance)
- **Secondaire**: #0ea5e9 (Bleu ciel - professionnalisme, propreté)
- **Accent**: #10b981 (Vert vif - action, nature)
- **Neutre Foncé**: #1f2937 (Gris anthracite - texte principal)
- **Neutre Clair**: #f9fafb (Gris très clair - arrière-plans)
- **Blanc**: #ffffff (Sections, cartes)

### Typographie
- **Titres H1**: Plus Jakarta Sans font-weight 800 (48px desktop, 36px mobile)
- **Titres H2**: Plus Jakarta Sans font-weight 700 (36px desktop, 28px mobile)
- **Titres H3**: Plus Jakarta Sans font-weight 600 (24px)
- **Corps**: Plus Jakarta Sans font-weight 400 (16px)
- **Emphase**: Plus Jakarta Sans font-weight 600 (16px)
- **Navigation**: Plus Jakarta Sans font-weight 600 (15px)

### Styles des Composants Clés
- **Boutons Primaires**: Fond vert (#059669), texte blanc, coins arrondis 8px, hover: éclaircir 10%, transition 300ms
- **Boutons Secondaires**: Bordure verte, texte vert, fond transparent, hover: fond vert léger
- **Cartes Services**: Fond blanc, bordure subtile (#e5e7eb), ombre douce, hover: élévation 8px, transition 300ms
- **Formulaire**: Inputs avec bordure grise, focus: bordure verte, coins arrondis 6px

### Layout & Espacement
- **Section Hero**: Hauteur viewport complète avec image de fond
- **Grille Services**: 3 colonnes desktop, 2 tablette, 1 mobile, gap 24px
- **Padding Sections**: 80px vertical desktop, 48px mobile
- **Container Max Width**: 1280px
- **Animations**: Fade-in au scroll, hover effects subtils

### Images à Générer
1. **hero-maison-maurice.jpg** - Belle villa mauricienne avec jardin bien entretenu, ciel bleu, style professionnel (Style: photorealistic, bright, welcoming)
2. **service-nettoyage.jpg** - Terrasse propre et moderne avec pression washer, résultat impeccable (Style: photorealistic, clean, professional)
3. **service-jardinage.jpg** - Jardin tropical mauricien luxuriant, plantes taillées, haies parfaites (Style: photorealistic, lush, vibrant)
4. **service-peinture.jpg** - Mur fraîchement peint en blanc, finition professionnelle, lumière naturelle (Style: photorealistic, clean, modern)
5. **service-electricite.jpg** - Installation électrique moderne, propre, sécurisée (Style: photorealistic, technical, safe)
6. **service-plomberie.jpg** - Robinetterie moderne chromée, installation propre (Style: photorealistic, clean, modern)
7. **service-maconnerie.jpg** - Travaux de maçonnerie soignés, mur en construction (Style: photorealistic, professional, quality)
8. **about-team.jpg** - Équipe professionnelle en uniforme, souriant, outils de maintenance (Style: photorealistic, friendly, professional)
9. **contact-support.jpg** - Service client accueillant, téléphone, assistance (Style: photorealistic, welcoming, helpful)
10. **logo-multiclean.png** - Logo moderne avec feuille verte et maison, design épuré (Style: vector-style, modern, clean)

---

## Plan de Développement

### 1. Configuration Initiale
- [x] Template shadcn-ui initialisé
- [ ] Générer toutes les images avec ImageCreator
- [ ] Mettre à jour index.html (titre, meta tags SEO en français)
- [ ] Configurer les couleurs dans tailwind.config.ts

### 2. Composants Réutilisables
- [ ] src/components/Navbar.tsx - Navigation responsive avec menu mobile
- [ ] src/components/Footer.tsx - Footer avec informations de contact
- [ ] src/components/ServiceCard.tsx - Carte pour afficher un service
- [ ] src/components/WhatsAppButton.tsx - Bouton WhatsApp flottant
- [ ] src/components/ContactForm.tsx - Formulaire Web3Forms intégré

### 3. Pages
- [ ] src/pages/Index.tsx - Page d'accueil (Hero, Présentation, Services aperçu)
- [ ] src/pages/Services.tsx - Page services détaillée
- [ ] src/pages/About.tsx - Page à propos
- [ ] src/pages/Contact.tsx - Page contact avec formulaire

### 4. Routing
- [ ] Mettre à jour src/App.tsx avec toutes les routes

### 5. Styles Globaux
- [ ] src/index.css - Styles globaux, animations, scrollbar personnalisée

### 6. SEO
- [ ] public/robots.txt
- [ ] Générer sitemap.xml via script
- [ ] Meta tags optimisés dans chaque page

### 7. Tests & Optimisation
- [ ] Vérifier responsive (mobile, tablette, desktop)
- [ ] Tester formulaire de contact
- [ ] Tester bouton WhatsApp
- [ ] Vérifier navigation
- [ ] Lint et build final