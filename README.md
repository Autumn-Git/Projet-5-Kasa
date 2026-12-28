# Kasa – Location d'appartements entre particuliers

Application web de location d'appartements entre particuliers, développée en **React** pour l'entreprise Kasa.

Projet réalisé dans le cadre de la formation **Développeur Web d'OpenClassrooms** (projet 5).

---

## Fonctionnalités

- **Page d'accueil** : bannière et liste des logements sous forme de cartes cliquables.
- **Fiche logement** : carrousel de photos, titre, localisation, tags, hôte, note en étoiles, description et équipements.
- **Page À propos** : bannière et valeurs de Kasa présentées dans des menus déroulants.
- **Page 404** : affichée pour toute URL inexistante, y compris pour un identifiant de logement inconnu.
- **Responsive** : mobile, tablette et desktop, d'après les maquettes Figma.

### Composants réutilisables

| Composant | Rôle |
|---|---|
| `Header` / `Footer` | En-tête avec navigation et pied de page, communs à toutes les pages |
| `Banner` | Bannière avec image de fond et titre facultatif |
| `Card` | Carte d'un logement, avec lien vers sa fiche |
| `Collapse` | Menu déroulant animé, qui affiche un texte ou une liste |
| `Slideshow` | Carrousel de photos, qui boucle de la dernière à la première image et inversement (sans flèches ni compteur s'il n'y a qu'une seule photo) |
| `Tags` | Liste des étiquettes d'un logement |
| `Host` | Nom et photo de l'hôte |
| `Rating` | Note sur 5 étoiles |
| `Router` | Toutes les routes de l'application, regroupées dans un seul fichier |

---

## Technologies

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- [React Router](https://reactrouter.com/) 7 (mode déclaratif)
- [Sass](https://sass-lang.com/) (variables, mixins, partials avec `@use`)
- [ESLint](https://eslint.org/)

Aucune librairie React externe n'est utilisée pour les composants.

---

## Prérequis

- [Node.js](https://nodejs.org/) version **20.19** ou **22.12** (ou plus récente), car Vite 8 l'exige
- npm (installé avec Node.js)

Pour vérifier votre version de Node.js :

```bash
node -v
```

---

## Installation

1. **Cloner le dépôt**

   ```bash
   git clone https://github.com/Autumn-Git/Projet-5-Kasa.git
   cd Projet-5-Kasa
   ```

2. **Installer les dépendances**

   ```bash
   npm install
   ```

3. **Lancer le serveur de développement**

   ```bash
   npm run dev
   ```

   L'application est ensuite accessible à l'adresse affichée dans le terminal (par défaut : [http://localhost:5173](http://localhost:5173)).

---

## Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement, avec rechargement automatique |
| `npm run build` | Crée la version de production dans le dossier `dist/` |
| `npm run preview` | Affiche localement la version de production |
| `npm run lint` | Analyse le code avec ESLint |

---

## Routes

| URL | Page |
|---|---|
| `/` | Accueil |
| `/about` | À propos |
| `/housing/:id` | Fiche d'un logement (`id` = identifiant du logement) |
| `*` | Page 404 (toute autre URL) |

Si l'identifiant d'un logement n'existe pas, l'utilisateur est redirigé vers la page 404.

---

## Structure du projet

```
src/
├── assets/          Images (logos, flèches, étoiles, photos des bannières)
├── components/      Composants réutilisables (un dossier par composant : .jsx + .scss)
├── data/            Données JSON (logements, textes de la page À propos)
├── pages/           Pages de l'application (Home, About, HousingDetail, Error404)
├── styles/          Fichiers Sass partagés (_variables.scss, _mixins.scss)
├── App.jsx          Composant principal (Header, Router, Footer)
├── main.jsx         Point d'entrée de l'application
└── index.scss       Styles globaux
```

---

## Données

En l'absence de back-end, les logements proviennent du fichier `src/data/housingList.json`, qui contient les 20 dernières annonces fournies par Kasa.

---

## Auteur

Projet réalisé par **Mayline Duchant** ([Autumn-Git](https://github.com/Autumn-Git)) dans le cadre de la formation Développeur Web d'OpenClassrooms.