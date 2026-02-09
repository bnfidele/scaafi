# SolidAire - Organisation Humanitaire

## 📁 Structure du Projet

```
/ocs
├── index.html                  # Fichier HTML principal (allégé)
├── styles/
│   └── main.css               # Tous les styles CSS (glassmorphism + animations)
├── scripts/
│   ├── config.js              # Configuration Tailwind personnalisée
│   └── app.js                 # Tous les composants Alpine.js
└── README.md                  # Vous êtes ici!
```

## 🎯 Avantages de cette structure

✅ **Séparation des préoccupations** - HTML, CSS, JS dans des fichiers dédiés  
✅ **Maintenance facile** - Retrouvez rapidement ce que vous cherchez  
✅ **Scalabilité** - Ajoutez de nouvelles pages rapidement  
✅ **Performance** - CSS et JS en cache navigateur  
✅ **Collaboration** - Plusieurs développeurs peuvent travailler en parallèle  

## 📋 Fichiers expliqués

### `index.html` (27 KB)
- Structure HTML sémantique
- Navigation fixe avec liens
- 6 sections complètes: Accueil, Partenaires, FAQ, Missions, Équipe, Footer
- Référence les ressources externes: Tailwind, Alpine.js, Lucide

### `styles/main.css` (3.5 KB)
- Classes personnalisées: `.glassmorphism`, `.hover-glass`, `.gradient-blue`
- Animations: `typing`, `fadeIn`, `slideIn`
- Styling des composants réutilisables
- Pas de dépendances externes

### `scripts/config.js` (0.8 KB)
- Configuration Tailwind complète
- Palette de couleurs primaires (bleu)
- Extensions de couleurs personnalisées
- Configuration du blur backdrop

### `scripts/app.js` (12 KB)
- 6 composants Alpine.js réutilisables:
  - `statsCounter()` - Compteur animé
  - `partnersSlider()` - Slider horizontal
  - `partnersGrid()` - Grille avec filtres
  - `chatBot()` - Chat assistant 24/7
  - `faqAccordion()` - Accordéon FAQ
  - `missionsPortfolio()` - Portfolio missions
  - `teamSection()` - Section équipe

## 🚀 Comment utiliser

1. **Ouvrire le projet:**
   ```bash
   cd /home/fidelebauma/Bureau/ocs
   ```

2. **Servir le site (si Live Server installé):**
   ```bash
   # Clic-droit index.html → Open with Live Server
   ```

3. **Ou ouvrir directement:**
   - Double-cliquez `index.html` pour aperçu local

## ✨ Personnalisations faciles

### Changer les couleurs
Éditez [scripts/config.js](scripts/config.js#L5-L15) - Modifiez la palette `primary`

### Ajouter du contenu
- **Partenaires** - Modifiez `allPartners` dans [scripts/app.js](scripts/app.js#L73-L124)
- **FAQ** - Ajoutez au tableau `faqs` dans [scripts/app.js](scripts/app.js#L180-L205)
- **Missions** - Éditez le tableau `missions` dans [scripts/app.js](scripts/app.js#L224-L264)
- **Équipe** - Mettez à jour `teamMembers` dans [scripts/app.js](scripts/app.js#L277-L300)

### Ajouter une nouvelle section
1. Créez un **nouveau `x-data` component** dans [scripts/app.js](scripts/app.js)
2. Ajoutez le HTML dans [index.html](index.html)
3. Importez les styles si nécessaire dans [styles/main.css](styles/main.css)

## 🎨 Technologies utilisées

| Tech | Usage |
|------|-------|
| **HTML5** | Structure sémantique |
| **Tailwind CSS** | Framework CSS ultra-rapide |
| **Alpine.js** | Interactivité légère (14KB) |
| **CSS personnalisé** | Glassmorphism + animations |
| **Lucide Icons** | Iconographie SVG |

## 📱 Responsive Design

✅ Mobile-first  
✅ Breakpoints: `sm:`, `md:`, `lg:`  
✅ Chat flottant adapté mobile  
✅ Grilles fluides 1-2-3 colonnes  

## 🔧 Développement

**Pour un environnement de développement complet:**

```bash
# Créer package.json pour Node
npm init -y

# Installer dépendances dev (optionnel)
npm install -D tailwindcss @tailwindcss/typography

# Lancer un serveur local
npm install -g http-server
http-server
```

## 📊 Stats du Projet

- **Total lines:** ~1200
- **HTML:** 750+ lignes
- **CSS:** 110+ lignes
- **JavaScript:** 350+ lignes
- **Temps de chargement:** < 2s (tout en CDN)

## 🎯 Prochaines étapes suggérées

1. ✏️ Remplacer les logos partenaires par vos images réelles
2. 🖼️ Ajouter votre logo dans la navigation
3. 📧 Intégrer Formspree/EmailJS pour le formulaire contact
4. 🗺️ Intégrer Google Maps pour la localisation
5. 📱 Tester sur tous les appareils
6. ♿ Audit a11y (accessibilité)

## 📝 License & Crédit

Créé pour une organisation humanitaire - 2026

---

**Besoin d'aide?** - Consultez la documentation:
- [Tailwind CSS](https://tailwindcss.com)
- [Alpine.js](https://alpinejs.dev)
- [Lucide Icons](https://lucide.dev)
