# 🌍 SCAAFI - Site Web Humanitaire

> **Secours Chrétien pour la Communauté** (SCAAFI) - Plateforme web moderne pour une organisation humanitaire basée à Goma, RDC.

[![GitHub](https://img.shields.io/badge/GitHub-bnfidele%2Fscaafi-blue?logo=github)](https://github.com/bnfidele/scaafi)
[![License](https://img.shields.io/badge/License-MIT-green)]()
[![Status](https://img.shields.io/badge/Status-Active-brightgreen)]()

---

## 📋 Table des matières

- [À propos](#à-propos)
- [Démarrage rapide](#démarrage-rapide)
- [Architecture](#architecture)
- [Installation complète](#installation-complète)
- [API & Intégrations](#api--intégrations)
- [Fonctionnalités principales](#fonctionnalités-principales)
- [Personnalisation](#personnalisation)
- [Déploiement](#déploiement)
- [Dépannage](#dépannage)
- [Support](#support)

---

## À propos

SCAAFI est une plateforme web moderne dédiée aux initiatives humanitaires en Afrique Centrale et Orientale. Le site offre :

- **Présentation d'impact** : missions, projets, partenaires
- **Engagement utilisateur** : formulaires de contact, newsletter, chat en direct
- **Accessibilité** : design responsive, multi-langue prêt
- **Performance** : chargement ultra-rapide (<2s), optimisé mobile
- **Intégration backend** : APIs pour gestion de contenu et notifications

### Fondateur & Mission
- **Fondée** : 2010
- **Basée** : Goma, République Démocratique du Congo
- **Domaines** : Santé, Éducation, Eau potable, Autonomisation économique
- **Bénéficiaires** : 2000+ personnes impactées chaque année

---

## Démarrage rapide

### Prérequis
- **Node.js** 16+ et npm (pour développement)
- **Git** (optionnel, pour clonage)
- Navigateur moderne (Chrome, Firefox, Safari, Edge)

### Installation minimale

```bash
# 1. Cloner le dépôt
git clone https://github.com/bnfidele/scaafi.git
cd scaafi

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement
npm run dev

# 4. Ouvrir dans le navigateur
# → http://localhost:5173
```

### Sans Node.js (statique seulement)

```bash
# Ouvrir directement le fichier
open index.html

# Ou utiliser un serveur Python simple
python -m http.server 8000
# → http://localhost:8000
```

---

## Architecture

### Structure du projet

```
scaafi/
├── index.html                      # Shell principal (navbar + footer)
├── pages/
│   ├── home.html                   # Page d'accueil
│   ├── articles.html               # Liste des articles/missions
│   ├── article-detail.html         # Détail d'un article
│   └── propose-service.html        # Formulaire de proposition
├── components/
│   ├── navbar.html                 # Barre de navigation
│   └── footer.html                 # Pied de page
├── scripts/
│   ├── main.js                     # Entry point Vite
│   ├── app.js                      # Composants Alpine.js (550+ lignes)
│   ├── api.js                      # Client API Axios
│   └── [autres]
├── styles/
│   ├── main.css                    # Styles globaux (Tailwind)
│   └── ux-improvements.css         # Styles personnalisés
├── assets/
│   └── images/                     # Ressources statiques
├── package.json                    # Dépendances & scripts
├── vite.config.js                  # Configuration Vite
├── tailwind.config.js              # Configuration Tailwind
└── README.md                       # Vous êtes ici!
```

### Layer technique

```
┌─────────────────────────────────────────────┐
│  Frontend (HTML/CSS/JS - Navigateur)        │
│  ├─ Vite (bundler & dev server)             │
│  ├─ Tailwind CSS (styling)                  │
│  ├─ Alpine.js (interactivité)               │
│  └─ Axios (API client)                      │
├─────────────────────────────────────────────┤
│  Backend API (Node.js/Express, Python, etc) │
│  ├─ POST /api/contact → Enregistre message  │
│  ├─ POST /api/channels/message → Notif      │
│  ├─ GET /api/articles → Liste articles      │
│  └─ GET /api/missions → Liste missions      │
├─────────────────────────────────────────────┤
│  Base de données (MongoDB, PostgreSQL, etc) │
│  └─ Stockage: Contacts, Articles, Partners  │
└─────────────────────────────────────────────┘
```

### Composants principaux

| Composant | Fichier | Responsabilité |
|-----------|---------|-----------------|
| `appData()` | [app.js](scripts/app.js#L1-L100) | Données globales & routeur |
| `contactFormComponent()` | [app.js](scripts/app.js#L145-L205) | Formulaire de contact + API |
| `articleData()` | [app.js](scripts/app.js#L250-L350) | Gestion articles/filtres |
| `apiService` | [api.js](scripts/api.js) | Requêtes HTTP centralisées |

---

## Installation complète

### 1. Configuration locale

```bash
# Cloner le dépôt
git clone https://github.com/bnfidele/scaafi.git
cd scaafi

# Créer fichier .env pour variables sensibles
cp .env.example .env

# Éditer .env avec vos paramètres
# VITE_API_BASE_URL=http://localhost:3000/api
# VITE_AUTH_TOKEN=votre_token_ici
```

### 2. Installer les dépendances

```bash
npm install

# Dépendances clés :
# - vite@latest          (bundler moderne)
# - tailwindcss@3         (framework CSS)
# - alpinejs@3            (interactivité légère)
# - axios                 (client HTTP)
# - postcss               (traitement CSS)
```

### 3. Tester en développement

```bash
# Mode développement avec hot-reload
npm run dev

# Mode production (build)
npm run build

# Preview de la build
npm run preview
```

### 4. Configuration API

Éditer [scripts/api.js](scripts/api.js) pour configurer l'endpoint :

```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
```

---

## API & Intégrations

### Endpoints utilisés

#### Formulaire de contact

**POST** `/api/contact`
```javascript
{
  firstName: "Jean",
  lastName: "Dupont",
  email: "jean@example.com",
  phone: "+243700000000",
  messageType: "consultation",
  message: "Votre message...",
  preferredChannel: "email"  // email | phone | whatsapp
}
```

**Réponse attendue** : `{ success: true, id: "..." }`

#### Notification de canal

**POST** `/api/channels/message`
```javascript
{
  channel: "email",  // email | slack | discord | telegram
  text: "Nouveau contact: Jean Dupont (jean@example.com)..."
}
```

#### Articles & Missions

**GET** `/api/articles?filter=sante&page=1`
**GET** `/api/missions`
**GET** `/api/partners`

### Client API (Axios)

Tous les appels sont centralisés dans [scripts/api.js](scripts/api.js) :

```javascript
import { apiService } from './api.js'

// Utilisation dans les composants
await apiService.submitContactForm(formData)
await apiService.postChannelMessage({ channel: 'email', text: '...' })
await apiService.getArticles({ filter: 'sante' })
```

**Configuration automatique** :
- Headers de contenu-type
- Interception d'authentification (Bearer token)
- Gestion centralisée des erreurs

---

## Fonctionnalités principales

### 🏠 Page d'accueil
- Hero section avec CTA
- Statistiques animées
- Section "À propos"
- Slider partenaires infini

### 📝 Articles & Missions
- Liste filtrée par catégorie (Santé, Éducation, Urgence)
- Pagination
- Tabs accessibles (keyboard nav)
- Détail avec articles connexes

### 💬 Formulaire de contact
- Champs validation HTML5
- Choix du moyen de contact préféré
- Soumission async
- Notification vers canal (email/Slack/Discord)
- Message de succès avec feedback

### 🎯 Accordéon FAQ
- Expand/collapse smooth
- Accessibilité ARIA complète
- Icons animées

### 🤝 Slider Partenaires
- Animation infinie
- Responsive
- Logos emoji ou images

---

## Personnalisation

### Ajouter du contenu

#### Modifier les textes
Éditez directement les fichiers HTML :
- [index.html](index.html) - Navbar, hero, footer
- [pages/home.html](pages/home.html) - Accueil
- [pages/articles.html](pages/articles.html) - Articles

#### Ajouter des articles/missions
Dans [scripts/app.js](scripts/app.js), modifiez le tableau `fallbackMissions` :

```javascript
{ 
  id: 5, 
  title: 'Nouvelle mission',
  category: 'sante',
  emoji: '🏥',
  fullDescription: 'Description complète...'
}
```

#### Ajouter des partenaires
Modifiez le retour de `getPartners()` dans [scripts/app.js](scripts/app.js) :

```javascript
{ 
  id: 5, 
  name: 'Nouveau partenaire',
  logo: '🤝',  // emoji ou URL image
  description: 'Description du partenaire'
}
```

### Changer les couleurs

Éditez [tailwind.config.js](tailwind.config.js) :

```javascript
theme: {
  extend: {
    colors: {
      primary: '#1e40af',        // Bleu primaire
      'primary-dark': '#1e3a8a',
      'primary-light': '#60a5fa'
    }
  }
}
```

### Ajouter des pages
1. Créer [pages/nouvelle-page.html](pages/)
2. Ajouter une route dans [scripts/app.js](scripts/app.js) - fonction `router()`
3. Ajouter un lien dans la navbar

---

## Déploiement

### Déployer sur Vercel

```bash
# 1. Pousser le code sur GitHub
git add .
git commit -m "Prêt pour déploiement"
git push origin master

# 2. Connecter sur Vercel
# → https://vercel.com/new
# → Importer repo GitHub → Déployer

# Automatique à chaque push!
```

### Déployer sur Netlify

```bash
# 1. Build local
npm run build

# 2. Drag & drop le dossier dist sur Netlify
# Ou utiliser Netlify CLI:
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Déployer sur serveur propre (cPanel/VPS)

```bash
# 1. Build
npm run build

# 2. Copier dist/ sur serveur
scp -r dist/* user@server:/var/www/scaafi

# 3. Configurer serveur web (Nginx)
# → Pointer vers dossier dist/
```

---

## Dépannage

### Le site n'affiche rien (page blanche)

**Cause** : JavaScript non chargé ou erreur de console
```bash
# Solution:
1. Ouvrir DevTools (F12)
2. Onglet Console - Regarder les erreurs
3. Vérifier que Vite s'est démarré correctement (npm run dev)
```

### Les styles ne s'appliquent pas

**Cause** : Tailwind CSS non compilé
```bash
# Solution:
npm run dev  # Relancer Vite
# Vérifier que tailwind.config.js pointe sur les bons fichiers
```

### API répond 404

**Cause** : Backend non démarré ou mauvaise URL
```bash
# Solution:
1. Vérifier que le backend tourne sur http://localhost:3000
2. Vérifier VITE_API_BASE_URL dans .env
3. Checker les CORS (ajouter dans backend: res.header('Access-Control-Allow-Origin', '*'))
```

### Les onglets/filtres ne changent pas

**Cause** : Variables Alpine non bindées
```javascript
// Vérifier dans les composants:
x-data="{ selectedTab: missionFilter || 'all' }"
```

---

## Support & Contribution

### Signaler un bug

Créer une issue sur GitHub :
1. → https://github.com/bnfidele/scaafi/issues/new
2. Décrire le problème avec screenshot
3. Inclure: navigateur, version Node, étapes pour reproduire

### Proposer une amélioration

1. Fork le projet
2. Créer une branch : `git checkout -b feature/amélioration`
3. Commit : `git commit -m "Ajout: ..."`
4. Push : `git push origin feature/amélioration`
5. Ouvrir une Pull Request

### Contact

- **Email** : contact@scaafi.org
- **Téléphone** : +243 700 000 000
- **Site** : https://scaafi.org
- **GitHub** : [@bnfidele](https://github.com/bnfidele)  

---

## 📚 Documentation additionnelle

### Technologies principales

| Outil | Version | Rôle |
|-------|---------|------|
| **Vite** | 7.3+ | Bundler & serveur dev |
| **Tailwind CSS** | 3.x | Framework CSS |
| **Alpine.js** | 3.x | Interactivité légère |
| **Axios** | 1.x | Client HTTP |
| **Node.js** | 16+ | Runtime JavaScript |

### Performances

- ⚡ **Temps de chargement** : < 2 secondes (optimisé)
- 📦 **Taille totale** : ~500 KB (minifiée)
- 🎯 **Lighthouse** : 95+ (accessibility, performance)
- 📱 **Mobile-friendly** : 100%

### Accessibilité (WCAG 2.1)

✅ Contraste des couleurs conforme  
✅ Navigation au clavier (tabs, formulaires)  
✅ ARIA labels et roles  
✅ Images avec alt text  
✅ Lecteur d'écran compatible  

---

## 📞 Contact & Support

**Pour toute question ou problème :**

- **Email** : [contact@scaafi.org](mailto:contact@scaafi.org)
- **Téléphone** : +243 700 000 000
- **WhatsApp** : [+243 700 000 000](https://wa.me/243700000000)
- **GitHub Issues** : [bnfidele/scaafi/issues](https://github.com/bnfidele/scaafi/issues)

**Horaires de support** : Lun-Ven 8h-17h UTC+2

---

## 📄 License

Ce projet est sous **License MIT**. 
Libre d'utilisation, modification, et distribution.

```
Copyright © 2010-2026 SCAAFI
Permission is hereby granted, free of charge...
```

Voir le fichier [LICENSE](./LICENSE) complet.

---

## 🔄 Changelog

### v1.2.0 (Février 2026)
- ✨ Intégration formulaire de contact avec API backend
- ✨ Système de notification vers canaux (email, Slack, Discord)
- 🔧 Refactorisation composants Alpine.js
- 🎨 Améliorations UI/UX - onglets accessibles
- 📝 Documentation README complète

### v1.1.0 (Janvier 2026)
- 📱 Responsive design finalisé
- 🎯 Optimisation performance Lighthouse
- ♿ Accessibilité WCAG 2.1 AA

### v1.0.0 (Décembre 2025)
- 🎉 Lancement initial du site
- 🏠 Pages principales (accueil, articles, contact)
- 🎨 Design cohérent avec branding SCAAFI

---

## 🙏 Remerciements

Merci à :
- **Alpine.js** pour l'interactivité légère
- **Tailwind CSS** pour le framework CSS rapide
- **Vite** pour l'expérience de développement supérieure
- **Axios** pour le client HTTP robuste
- Tous les contributeurs et supporters de SCAAFI

---

**Dernière mise à jour** : 9 février 2026  
**Maintaineur** : [@bnfidele](https://github.com/bnfidele)  
**Repository** : [github.com/bnfidele/scaafi](https://github.com/bnfidele/scaafi)
