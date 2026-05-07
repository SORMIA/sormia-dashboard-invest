# SORMIA — Dashboard Investissement Immobilier v3

Simulateur interactif d'analyse patrimoniale haute performance. Une interface premium conçue pour modéliser, comparer et projeter vos investissements locatifs.

![Version](https://img.shields.io/badge/version-3.0-blueviolet) ![Design](https://img.shields.io/badge/brand-SORMIA-891FDC) ![Chart.js](https://img.shields.io/badge/Chart.js-4.5-orange) ![License](https://img.shields.io/badge/license-MIT-green)

---

## 💎 Aperçu & Design
L'outil adopte désormais la charte visuelle **SORMIA** :
- **Typographies premium** : `DM Serif Display` pour les données d'impact, `DM Sans` pour l'interface.
- **Expérience utilisateur** : Espace blanc généreux, palette violette (`#891FDC`), et feedback visuel instantané.
- **Modularité** : Code séparé (HTML/CSS/JS) pour une maintenabilité professionnelle.

---

## 🚀 Nouvelles Fonctionnalités v3

### 📊 Projection de Loyers (Nouveau)
- **Comparateur Dynamique** : Comparez votre loyer actuel avec des scénarios cibles via un slider interactif.
- **Analyse du Delta** : Visualisez l'impact immédiat d'une réévaluation de loyer sur votre cash-flow net.
- **Graphique de Projection** : Histogramme comparatif temps réel pour arbitrage rapide.

### 🏠 Dashboard Analyse Flash
- **KPIs Temps Réel** : TRI à 10 ans, Cash-flow net, Capital remboursé et Rendement Brut.
- **Bouclier Fiscal** : Comparaison optimisée entre Revenus Fonciers et **LMNP au réel** (amortissements).
- **Stress Test** : Simulation de risques (vacance locative, hausses fiscales et charges).
- **Benchmark Patrimonial** : Comparaison de la valeur nette (Immobilier vs CAC 40, Livret A, Assurance Vie).

### 📈 Fiscalité Plus-Value
- Modélisation de la revente sur 30 ans avec calcul des abattements d'impôt sur le revenu et prélèvements sociaux.
- Jalons d'exonération automatique (22 et 30 ans).

---

## 📂 Structure du Projet

Le projet est divisé en 3 fichiers pour une gestion professionnelle :

- `index.html` : Structure sémantique et imports (Google Fonts, Chart.js).
- `style.css` : Design System SORMIA complet (variables CSS, composants, layout).
- `app.js` : Moteur de calcul financier, logique de projection et gestion des graphiques.

---

## 🛠️ Utilisation

1. Téléchargez les trois fichiers (`index.html`, `style.css`, `app.js`) dans un même dossier.
2. Ouvrez simplement le fichier `index.html` dans votre navigateur Web préféré (Chrome, Firefox, Safari, Edge).

---

## ⚙️ Stack Technique

- **Langages** : HTML5, CSS3 (Flexbox/Grid), JavaScript ES6+.
- **Data Viz** : [Chart.js 4.5](https://www.chartjs.org/) (via CDN).
- **Calculs** : 
  - Formules financières d'amortissement constantes.
  - Calcul du TRI (IRR) par méthode itérative de bisection.
  - Moteur fiscal mis à jour selon les barèmes français (19% IR / 17.2% PS).

---

## 🏗️ Déploiement

### Netlify (Recommandé)
Déposez le dossier complet sur [Netlify Drop](https://app.netlify.com/drop). La détection automatique servira l'`index.html` comme point d'entrée.

### GitHub Pages
1. Poussez les fichiers sur un dépôt GitHub.
2. Dans **Settings > Pages**, choisissez la branche `main` et le dossier `/root`.

---

## ⚖️ Licence

MIT — Libre d'utilisation, de modification et de distribution.

---

*Outil propulsé par [SORMIA](https://sorm-ia.com) — Expertise en Intelligence Artificielle et Outils Décisionnels, Marseille.*
