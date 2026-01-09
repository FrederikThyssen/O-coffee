# O'Coffee ☕

Site de vente de café en ligne fait pendant ma formation O'clock (Novembre-Décembre 2025).

## C'est quoi ?

Projet d'école où j'ai créé un site pour vendre du café. On peut voir tous les cafés, cliquer dessus pour avoir plus d'infos (prix, pays d'origine, goût...).

## Ce que j'ai fait

- Page d'accueil avec les 3 derniers cafés
- Liste de tous les cafés
- Page détail pour chaque café
- Base de données avec plusieurs tables liées

## Technologies

- Node.js + Express (backend)
- PostgreSQL (base de données)
- EJS + CSS (pages web)

## Screenshots

### Accueil
![Accueil](screenshots/1.png)

### Liste des cafés
![Catalogue](screenshots/2.png)

### Détail d'un café
![Détail](screenshots/3.png)

### Page Boutique
![Détail](screenshots/4.png)

### Page Histoire
![Détail](screenshots/5.png)
## Installation

Il faut Node.js et PostgreSQL installés.
```bash
git clone https://github.com/FrederikThyssen/O-coffee.git
cd O-coffee
npm install

# Créer la base de données
createdb ocoffee
psql -d ocoffee -f conception/init.sql
psql -d ocoffee -f conception/seeding.sql

# Lancer
npm run dev
```

aller sur http://localhost:3000

## Ce que j'ai appris

- Organiser mon code avec le modèle MVC
- Faire des requêtes SQL avec des jointures
- Créer et gérer une base de données PostgreSQL
- Utiliser Express pour le backend

## Note

Projet d'école - fonctionne en local uniquement.

## Contact

**Frédérik Thyssen**  
En formation concepteur développeur d'applications   
fred.thyssen@gmail.com  
[GitHub](https://github.com/FrederikThyssen) | [LinkedIn](https://linkedin.com/in/frédérik-thyssen-012235365)