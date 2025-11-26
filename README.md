# 📝 Einkaufsliste – Einkaufslisten-Anwendung mit React und Express

## 📋 Übersicht
Eine schlanke Fullstack‑Webanwendung zur Verwaltung einer persönlichen Einkaufsliste. Das Frontend ist mit React und Vite gebaut, das Backend mit Express und MongoDB (Mongoose). Die App bietet CRUD‑Funktionen, einfache Validierung und ein responsives UI.

### 🔗 Inhaltsverzeichnis
- [📋 Übersicht](#-übersicht)
- [🚀 Hauptfunktionen](#-hauptfunktionen)
- [🛠️ Technologie-Stack](#️-technologie-stack)
  - [Frontend](#frontend)
  - [Backend](#backend)
  - [Entwicklungswerkzeuge](#entwicklungswerkzeuge)
- [📁 Projektstruktur](#-projektstruktur)
- [⚙️ Installation & Setup](#️-installation--setup)
  - [Voraussetzungen](#voraussetzungen)
  - [Schritt-für-Schritt Installation](#schritt-für-schritt-installation)
  - [Umgebungsvariablen konfigurieren](#umgebungsvariablen-konfigurieren)
  - [Entwicklungsumgebung starten](#entwicklungsumgebung-starten)
  - [Produktions-Build erstellen](#produktions-build-erstellen)
- [🔄 Proxy-Architektur](#-proxy-architektur)
- [📡 API-Dokumentation](#-api-dokumentation)
  - [Basis-URL](#basis-url)
  - [Endpoints](#endpoints)
  - [Datenformate](#datenformate)
  - [Fehlerantworten](#fehlerantworten)
- [🧪 Testing](#-testing)
- [🏗️ Architektur](#️-architektur)
  - [Backend-Architektur](#backend-architektur)
  - [Frontend-Architektur](#frontend-architektur)
- [📱 Responsive Design](#-responsive-design)
- [🚀 Deployment](#-deployment)
- [💡 Entwicklungshinweise & Best Practices](#-entwicklungshinweise--best-practices)
- [🐛 Bekannte Einschränkungen](#-bekannte-einschränkungen)
- [👤 Credits](#-credits)

## 🚀 Hauptfunktionen
- Vollständige CRUD‑Operationen für Einkaufsitems (Erstellen, Lesen, Aktualisieren, Löschen)
- Statusverwaltung „gekauft/nicht gekauft“ mit visuellem Feedback
- Einfache, zentrale Validierung im Backend (Name, ID, Boolean‑Felder)
- Responsives UI mit CSS‑Variablen und Medienabfragen
- Zentrale Message‑Anzeige für Erfolg/Fehler mit Auto‑Timeout

## 🛠️ Technologie-Stack
### Frontend
- React: 19.2.0
- Vite: 7.2.4
- TypeScript (via Workspace): 5.9.3
- @vitejs/plugin-react: 5.1.1
- MDX Rollup Plugin (@mdx-js/rollup): 3.1.1

### Backend
- Express: 5.1.0
- Mongoose: 9.0.0 (MongoDB ODM)
- dotenv: 17.2.3
- TypeScript (tsc): 5.9.3

### Entwicklungswerkzeuge
- npm Workspaces (Root)
- concurrently: 9.2.1 (Paralleles Starten von Frontend/Backend)
- tsx: 4.20.6 (TS‑Runner für Dev)
- jest: 30.2.0, ts-jest: 29.4.5 (Tests Backend)
- @types/* für Node/Express/React

## 📁 Projektstruktur
```
Einkaufsliste/
├── .env
├── package.json
├── package-lock.json
├── README.md
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── index.html
│   ├── public/
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── assets/
│       │   └── App.css
│       ├── components/
│       │   ├── MessageModal.tsx
│       │   └── ShoppingList.tsx
│       ├── hooks/
│       │   └── useShoppingAPI.tsx
│       └── types/
│           └── index.ts
└── backend/
    ├── package.json
    ├── tsconfig.json
    ├── jest.config.js
    ├── src/
    │   ├── server.ts
    │   └── resources/
    │       └── items/
    │           ├── items.interface.ts
    │           ├── items.model.ts
    │           ├── items.routes.ts
    │           ├── items.service.ts
    │           └── items.validator.ts
    └── tests/
        ├── items.service.test.ts
        └── items.validator.test.ts
```

## ⚙️ Installation & Setup
### Voraussetzungen
- Node.js: Nicht festgelegt (empfohlen: aktuelle LTS)
- MongoDB: Lokale Instanz oder Cloud (z. B. Atlas)
- npm (mit Node.js geliefert)

### Schritt-für-Schritt Installation
1. Repository klonen und ins Projekt wechseln
   ```bash
   git clone <REPO_URL>
   cd Einkaufsliste
   ```
2. Abhängigkeiten installieren (Root, Workspaces werden mit installiert)
   ```bash
   npm install
   ```

### Umgebungsvariablen konfigurieren
- Datei im Projektroot: `.env`
- Schlüssel (aus dem Projekt abgeleitet):
  ```env
  FRONTEND_PORT=3000
  BACKEND_PORT=3005
  MONGODB_URI=mongodb://localhost:27017/shopping-list
  ```
Hinweise:
- Das Backend lädt `.env` aus dem Backend‑Prozess (dotenv in `backend/src/server.ts`).
- Das Frontend lädt Variablen über `vite.config.ts` via `loadEnv(mode, process.cwd(), '')` relativ zum Frontend‑Verzeichnis. Liegen Variablen nur im Projektroot, werden sie im Frontend nicht automatisch geladen.

### Entwicklungsumgebung starten
- Gesamtsystem (Frontend + Backend) parallel vom Projektroot:
  ```bash
  npm run dev
  ```
  - Startet Backend: `npm run dev:backend -w backend` → Express auf `http://localhost:$BACKEND_PORT` (Default 3001, `.env` z. B. 3005)
  - Startet Frontend: `npm run dev:frontend -w frontend` → Vite Dev Server auf `http://localhost:$FRONTEND_PORT` (Default 3000)
- Alternativ getrennt:
  ```bash
  npm run dev:backend -w backend
  npm run dev:frontend -w frontend
  ```

### Produktions-Build erstellen
- Gesamtes Projekt bauen (Root):
  ```bash
  npm run build
  ```
  - Backend: `npm run build:backend -w backend` (TS → `backend/dist`)
  - Frontend: `npm run build:frontend -w frontend` (Vite Build)
- Vorschau (Frontend) + Backend parallel:
  ```bash
  npm run start
  ```
  - Startet Backend: `npm run start:backend -w backend` → `node dist/server.js`
  - Startet Frontend‑Preview: `npm run preview -w frontend`

## 🔄 Proxy-Architektur
- Konfiguration in `frontend/vite.config.ts` (nur Dev‑Server):

| Pfad | Ziel (Dev) | Rewrite | Bemerkung |
|------|------------|---------|-----------|
| `/api` | `http://localhost:$BACKEND_PORT` (Default 3001) | `^/api` → "" | Frontend ruft z. B. `/api/items` auf; Proxy entfernt Präfix und leitet an Backend `/items` weiter |

Hinweis: Für `vite preview` ist kein Proxy definiert (nur `server.proxy` für Dev). In Preview/Produktion müssen API‑Aufrufe entsprechend konfiguriert werden (z. B. absolute Backend‑URL oder eigener Reverse‑Proxy).

## 📡 API-Dokumentation
### Basis-URL
- Entwicklung (Frontend → Proxy): `http://localhost:$FRONTEND_PORT/api`
- Entwicklung (Backend direkt): `http://localhost:$BACKEND_PORT`
- Produktion/Preview: Kein Proxy konfiguriert (siehe Hinweis oben)

### Endpoints
| Method | Frontend-Endpoint | Backend-Endpoint | Beschreibung | Validierung |
|-------:|--------------------|------------------|--------------|-------------|
| GET | `/api/` | `/` | Health‑Check | – |
| GET | `/api/items` | `/items` | Liste aller Items | – |
| POST | `/api/items` | `/items` | Neues Item anlegen | Body: `{ name: string (min. 3) }` |
| PUT | `/api/items/:id` | `/items/:id` | Kaufstatus toggeln/setzen | Params: `id: string`; Body: `{ bought: boolean }` |
| DELETE | `/api/items/:id` | `/items/:id` | Item löschen | Params: `id: string` |

Validierungsregeln (Backend `items.validator.ts`):
- `isNameValid(name)`: `string` und Länge ≥ 3
- `isIdValid(id)`: `string` und nicht leer
- `isBoughtValid(bought)`: `boolean`

### Datenformate
- Erfolgsantwort (generisch, `items.routes.ts`):
  ```json
  {
    "data": { /* Objekt oder Array */ },
    "success": true
  }
  ```
- GET `/items` (200):
  ```json
  {
    "data": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Milk",
        "bought": false,
        "createdAt": "2025-01-01T12:00:00.000Z"
      }
    ],
    "success": true
  }
  ```
- POST `/items` Request:
  ```json
  { "name": "Bread" }
  ```
  Response (200):
  ```json
  {
    "data": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Bread",
      "bought": false,
      "createdAt": "2025-01-01T12:00:00.000Z"
    },
    "success": true
  }
  ```
- PUT `/items/:id` Request:
  ```json
  { "bought": true }
  ```
  Response (200):
  ```json
  {
    "data": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Milk",
      "bought": true,
      "createdAt": "2025-01-01T12:00:00.000Z"
    },
    "success": true
  }
  ```
- DELETE `/items/:id` (200):
  ```json
  {
    "data": { "message": "Entry successfully deleted" },
    "success": true
  }
  ```

### Fehlerantworten
- Einheitliches Fehlerformat (500):
  ```json
  { "message": "<Fehlermeldung>" }
  ```
Mögliche Meldungen (aus `items.service.ts`):
- `Id must be a string`
- `Name must be a string`
- `Bought id must be a boolean`
- `Item not found`

## 🧪 Testing
- Test-Framework: `jest` + `ts-jest` (Backend)
- Konfiguration: `backend/jest.config.js`
- Befehle (Root/Backend):
  ```bash
  # im Backend‑Workspace
  npm test -w backend
  npm run test:watch -w backend
  npm run test:coverage -w backend
  ```
- Tests vorhanden für:
  - Validator: `items.validator.test.ts`
  - Service (mit Mocks): `items.service.test.ts`

## 🏗️ Architektur
### Backend-Architektur
```
server.ts
└─ resources/items
   ├─ items.routes.ts     (Express Router, Response‑Formatisierung)
   ├─ items.service.ts    (Business‑Logik, Fehlerbehandlung)
   ├─ items.model.ts      (Mongoose Schema/Model)
   ├─ items.interface.ts  (Typen für Items & Service‑Antworten)
   └─ items.validator.ts  (Validierungsfunktionen)
```
- Health‑Check: `GET /`
- Items‑Routen gemountet unter `/items`
- MongoDB‑Verbindung via `mongoose.connect(MONGODB_URI)` vor Serverstart
- Response‑Konvention: Erfolg `{ data, success: true }`, Fehler `status 500` mit `{ message }`

### Frontend-Architektur
- Einstieg: `src/main.tsx` (`React.StrictMode`) → `App.tsx`
- State/Business im Hook `useShoppingAPI` (CRUD, Lade‑/Fehler‑/Erfolgzustände)
- UI‑Komponenten: `ShoppingList`, `MessageModal`
- Styling: `assets/App.css` (CSS‑Variablen, Card‑Layouts, Animationen)
- Routing: Nicht vorhanden

## 📱 Responsive Design
- Medienabfragen in `App.css`:
  - `@media (max-width: 768px)` (Mobile/Tablet)
  - `@media (min-width: 1024px)` (Desktop)
- Layout passt Abstände, Schriftgrößen und Grid/Flex‑Verhalten an

## 🚀 Deployment
- Build (Root):
  ```bash
  npm run build
  ```
- Start (Backend + Frontend‑Preview parallel):
  ```bash
  npm run start
  ```
- Ports/Umgebung:
  - Backend: `BACKEND_PORT` (Default 3001; `.env` Beispiel 3005)
  - Frontend Preview: `FRONTEND_PORT` (Default 3000)
- Hinweis: `vite preview` hat keinen Proxy; API‑Aufrufe `/api/*` funktionieren ohne zusätzlichen Reverse‑Proxy/CORS nicht „out of the box“.

## 💡 Entwicklungshinweise & Best Practices
- TypeScript Strict‑Mode: Aktiv in Frontend (`strict: true`) und Backend (`strict: true`)
- Linter/Formatter: Nicht vorhanden (kein ESLint/Prettier konfiguriert)
- Fehlerbehandlung: Zentral über `responseHandler` (Routen) und `errorMessageHandler` (Service)
- Ordnerkonventionen: Backend `resources/<domain>` mit `routes/service/model/validator/interface`
- API‑Benutzung im Frontend über relativen Pfad `/api/*` (funktioniert im Dev dank Vite‑Proxy)

## 🐛 Bekannte Einschränkungen
- Kein Proxy für `vite preview` (nur Dev‑Proxy). Produktion/Preview benötigt absolute Backend‑URLs oder Reverse‑Proxy.
- Kein CORS‑Setup im Backend (`cors` Middleware nicht konfiguriert).
- Keine Authentifizierung/Autorisierung.
- Keine Paginierung/Suche/Sortierung der Items.
- Validierung minimal (nur Typ/Länge); keine weitergehende Sanitization.
- Docker/CI/CD: Nicht vorhanden.
- Linter/Formatter: Nicht vorhanden.

## 👤 Credits
- Autor: Sandor Halasz
- Stand: November 2025
