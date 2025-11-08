# Make it happen todo-applicatie

Een moderne To-Do applicatie gebouwd met Node.js en Express, waarmee gebruikers hun taken en categorieën kunnen beheren met volledige authenticatie en autorisatie.

## 📋 Inhoudsopgave

- [Introduction](#introduction)
- [Installation](#installation)
- [Features](#features)
- [Technologieën](#technologieën)
- [API Endpoints](#api-endpoints)
- [Project Structuur](#project-structuur)
- [Author](#author)

## Introduction

Deze applicatie is een eenvoudige To-Do applicatie waarin gebruikers zich kunnen registreren, inloggen en hun persoonlijke taken beheren. Elke gebruiker kan categorieën en taken aanmaken, bewerken en verwijderen (CRUD-operaties). De gegevens zijn uitsluitend zichtbaar voor de ingelogde gebruiker.

Gebruikers kunnen zich ook uitloggen wanneer ze klaar zijn, waarna hun sessie wordt beëindigd en ze niet meer toegang hebben tot de beveiligde delen van de applicatie zonder opnieuw in te loggen.

## Installation

### Vereisten

- **Node.js** (versie 18 of hoger aanbevolen)
- **npm** (Node Package Manager)

### Installatie-instructies

1. **Clone de repository:**
   ```sh
   git clone <repository-url>
   cd <repository-map>
   ```

2. **Installeer de afhankelijkheden:**
   ```sh
   npm install
   ```

3. **Configureer de omgevingsvariabelen:**
   
   Maak een `.env` bestand aan in de root van het project en kopieer de inhoud van `.env-defaults`:
   ```sh
   cp .env-defaults .env
   ```
   
   Pas indien nodig de waarden aan in het `.env` bestand. Standaard configuratie:
   - `PORT=3000` - Poort waarop de applicatie draait
   - `DATABASE_TYPE=sqlite` - Database type
   - `DATABASE_NAME=make-it-happen.sqlite3` - Database bestandsnaam
   - `NODE_ENV=development` - Omgeving (development/production)
   - `SESSION_SECRET` - Secret voor sessie encryptie

4. **Voer de database-migraties uit:**
   ```sh
   npx knex migrate:latest
   ```

5. **Start de applicatie:**
   ```sh
   npm run start:dev
   ```

6. **Open je browser:**
   
   De applicatie is nu beschikbaar op `http://localhost:3000` (of de poort die je hebt geconfigureerd).

## Features

### 🔐 Authenticatie

- Gebruikers kunnen zich registreren en inloggen
- Wachtwoorden worden veilig opgeslagen met **bcrypt** hashing
- Sessiebeheer met `express-session` en cookies
- Automatische redirect naar login bij niet-geauthenticeerde gebruikers

### 🛡️ Autorisatie

De `sessionAuth` middleware zorgt ervoor dat een gebruiker geauthenticeerd is voordat zij toegang krijgen tot gevoelige routes zoals het beheren van taken of categorieën. Deze middleware wordt toegepast op alle routes die vereisen dat de gebruiker ingelogd is.

**Werking van `sessionAuth`**: 
- De middleware controleert of er een geldige sessie bestaat voor de gebruiker
- Als de gebruiker niet ingelogd is, wordt toegang tot de route geweigerd en wordt de gebruiker doorgestuurd naar de loginpagina
- Bij ongeldige of niet-bestaande gebruikers wordt de sessie vernietigd

### ✅ Taken- en Categorieënbeheer

- **CRUD-operaties**: Gebruikers kunnen taken en categorieën aanmaken, bewerken, verwijderen en bekijken
- **Gebruikersisolatie**: Zowel taken als categorieën worden aan de juiste gebruiker gekoppeld, zodat gebruikers alleen toegang hebben tot hun eigen gegevens
- **Categorie-organisatie**: Taken kunnen aan specifieke categorieën worden toegevoegd en worden per categorie weergegeven
- **Statusbeheer**: Taken kunnen worden bijgewerkt met verschillende statussen

### 📝 Validatie

- Invoervalidatie met `express-validator` voor alle gebruikersinvoer
- Validatie van registratie- en loginformulieren
- Validatie van taak- en categoriegegevens

## Technologieën

### Back-end
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Knex.js** - SQL query builder
- **Objection.js** - ORM voor databasebeheer
- **SQLite3** - Database engine

### Front-end
- **EJS** - Template engine voor dynamische HTML-rendering
- **express-ejs-layouts** - Layout systeem voor EJS templates

### Security & Middleware
- **bcrypt** - Wachtwoord hashing
- **express-session** - Sessiebeheer
- **cookie-parser** - Cookie parsing
- **express-validator** - Invoervalidatie
- **dotenv** - Omgevingsvariabelen beheer

### Development Tools
- **nodemon** - Automatische server herstart bij wijzigingen

## API Endpoints

### 🔑 Authenticatie Routes

| Methode | Endpoint | Beschrijving | Authenticatie |
|---------|----------|--------------|---------------|
| `POST` | `/register` | Registreer een nieuwe gebruiker | ❌ Niet vereist |
| `POST` | `/login` | Log in met gebruikersgegevens | ❌ Niet vereist |
| `POST` | `/logout` | Log uit en beëindig sessie | ✅ Vereist |

### 📁 Categorieën API

| Methode | Endpoint | Beschrijving | Authenticatie |
|---------|----------|--------------|---------------|
| `GET` | `/categories` | Haal alle categorieën op voor de ingelogde gebruiker | ✅ Vereist |
| `GET` | `/categories/:slug` | Haal een specifieke categorie op | ✅ Vereist |
| `POST` | `/categories` | Maak een nieuwe categorie aan | ✅ Vereist |
| `PUT` | `/categories/:slug` | Werk een bestaande categorie bij | ✅ Vereist |
| `DELETE` | `/categories/:slug` | Verwijder een categorie | ✅ Vereist |

### ✅ Taken API

| Methode | Endpoint | Beschrijving | Authenticatie |
|---------|----------|--------------|---------------|
| `GET` | `/tasks` | Haal alle taken op voor de ingelogde gebruiker | ✅ Vereist |
| `GET` | `/tasks/:slug` | Haal taken op per categorie | ✅ Vereist |
| `POST` | `/tasks` | Maak een nieuwe taak aan | ✅ Vereist |
| `PUT` | `/tasks/:id` | Werk een bestaande taak bij | ✅ Vereist |
| `DELETE` | `/tasks/:id` | Verwijder een taak | ✅ Vereist |
| `PUT` | `/api/tasks/update-status` | Werk de status van een taak bij | ✅ Vereist |

### 📄 Pagina Routes

| Methode | Endpoint | Beschrijving | Authenticatie |
|---------|----------|--------------|---------------|
| `GET` | `/` | Weergave van de startpagina | ❌ Niet vereist |
| `GET` | `/login` | Weergave van de loginpagina | ❌ Niet vereist |
| `GET` | `/register` | Weergave van de registratiepagina | ❌ Niet vereist |
| `GET` | `/:slug` | Dynamische paginaweergave | ✅ Vereist |

## Project Structuur

```
make-it-happen/
├── src/
│   ├── controllers/        # Route controllers
│   │   ├── api/           # API controllers
│   │   ├── AuthController.js
│   │   ├── PageController.js
│   │   └── ErrorController.js
│   ├── middleware/         # Express middleware
│   │   ├── validation/    # Validatie middleware
│   │   └── sessionAuth.js
│   ├── models/            # Objection.js models
│   ├── views/             # EJS templates
│   ├── public/            # Statische bestanden
│   ├── app.js             # Express app configuratie
│   └── consts.js          # Constantes
├── migrations/             # Knex database migraties
├── .env-defaults          # Standaard omgevingsvariabelen
├── knexfile.js            # Knex configuratie
├── package.json           # Project dependencies
└── README.md              # Deze file
```

## Author

Gemaakt door **Zeger Schaeverbeke** als onderdeel van schoolproject Make IT Happen voor PGM-3.

---

**License:** ISC
