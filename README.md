# Stages Maroc — Site statique

Site statique pour la recherche de stages au Maroc, avec filtrage par **ville** et **domaine**. Pas de base de données, données mises à jour directement dans `offers.js`.

## Démarrer en local

- Prérequis: Node.js installé
- Lancer un serveur local:
  - `npx serve -l 8000`
  - Ouvrir: `http://localhost:8000`

## Mettre à jour les offres

- Éditer `offers.js` pour modifier `CITIES`, `DOMAINS` et `OFFERS`.

## Publier sur GitHub

1. Initialiser le dépôt (dans ce dossier):
   - `git init`
   - `git add .`
   - `git commit -m "Initial static site"`
2. Créer un dépôt sur GitHub (via l’interface web) nommé par exemple `stages-maroc`.
3. Connecter le remote et pousser:
   - `git remote add origin https://github.com/<votre-username>/<votre-repo>.git`
   - `git branch -M main`
   - `git push -u origin main`

## Activer GitHub Pages

- Aller dans `Settings` > `Pages`.
- Source: `Deploy from a branch`.
- Branch: `main` et dossier `/root`.
- Enregistrer; l’URL publique sera `https://<votre-username>.github.io/<votre-repo>/`.

## Personnalisation

- Styles: `styles.css`
- Comportement: `script.js`
- Structure: `index.html`