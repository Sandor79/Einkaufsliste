# 📝 Einkaufsliste - Fullstack Web Application

## 📋 Übersicht

Eine moderne Fullstack-Webanwendung zur Verwaltung Ihrer persönlichen Einkaufsliste. Die App kombiniert React mit
TypeScript im Frontend und Express.js mit MongoDB im Backend.

## 🚀 Hauptfunktionen

- ✅ **Vollständige CRUD-Operationen**: Erstellen, Lesen, Aktualisieren und Löschen von Einkaufsitems
- ✅ **Statusverwaltung**: Markieren von Items als gekauft/nicht gekauft mit visueller Unterscheidung
- ✅ **Echtzeit-Statistiken**: Dynamische Anzeige von Gesamtitems, erledigten und ausstehenden Positionen
- ✅ **Responsives Design**: Optimierte Darstellung für Desktop, Tablet und Mobile
- ✅ **Moderne Benutzeroberfläche**: Attraktives Design mit CSS-Variablen und Gradienten
- ✅ **Robustes Error Handling**: Umfassende Fehlerbehandlung mit Benutzerfeedback
- ✅ **TypeScript Integration**: Vollständige Type-Safety in Frontend und Backend
- ✅ **Automatisches Message-Timeout**: Selbstschließende Erfolgs-/Fehlermeldungen

## 🛠️ Technologie-Stack

### Frontend

- **React**: 19.2.0
- **TypeScript**: 5.9.3
- **Vite**: 7.2.4 (Build Tool)
- **CSS3** mit modernen Features (CSS-Variablen, Flexbox, Grid)

### Backend

- **Node.js** mit **Express.js**: 5.1.0
- **TypeScript**: 5.9.3
- **Mongoose**: 9.0.0 (MongoDB ODM)
- **Jest**: 30.2.0 (Testing Framework)
- **dotenv**: 17.2.3 (Umgebungsvariablen)

### Entwicklungswerkzeuge

- **npm** (Package Manager)
- **ts-node**: 10.9.2
- **ts-jest**: 29.4.5

## 📁 Projektstruktur

```
Einkaufsliste/
├── .env                               # Umgebungsvariablen
├── frontend/                          # React Frontend
│   ├── public/
│   │   └── favicon.svg                # Favicon der Applikation
│   ├── src/
│   │   ├── components/
│   │   │   ├── MessageModal.tsx       # Nachrichten-Komponente
│   │   │   └── ShoppingList.tsx       # Einkaufslisten-Komponente
│   │   ├── hooks/
│   │   │   └── useShoppingAPI.tsx     # Custom Hook für API-Kommunikation
│   │   ├── types/
│   │   │   └── index.ts               # TypeScript-Definitionen
│   │   ├── App.tsx                    # Hauptkomponente
│   │   ├── App.css                    # Styling
│   │   └── main.tsx                   # App-Einstiegspunkt
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
└── backend/                           # Express.js Backend
    ├── src/
    │   ├── resources/items/
    │   │   ├── items.interface.ts     # TypeScript-Interfaces
    │   │   ├── items.model.ts         # MongoDB-Modell
    │   │   ├── items.routes.ts        # API-Routen
    │   │   ├── items.service.ts       # Business-Logik
    │   │   └── items.validator.ts     # Datenvalidierung
    │   └── server.ts                  # Server-Einstiegspunkt
    ├── tests/                         # Test-Dateien
    │   └── items.service.test.ts      # Unit-Tests für Service
    ├── jest.config.js                 # Jest-Konfiguration
    ├── package.json
    └── tsconfig.json
```

## ⚙️ Installation & Setup

### Voraussetzungen

- **Node.js**: Version 18 oder höher
- **MongoDB**: Lokale Installation oder Cloud-Instanz (MongoDB Atlas)
- **npm**: Package Manager (wird mit Node.js mitgeliefert)

### Schritt-für-Schritt Installation

1. **Projekt klonen und Verzeichnis wechseln**

```bash
    git clone <repository-url>
    cd Einkaufsliste
```

1. **Backend einrichten**

```bash
    cd backend
    npm install
```

1. **Frontend einrichten**

```bash
    cd ../frontend
    npm install
```

### Umgebungsvariablen konfigurieren

Die Datei im Hauptverzeichnis anpassen: `.env`

``` 
# MongoDB Verbindung
MONGODB_URI=mongodb://localhost:27017/shopping-list

# Port-Konfiguration
BACKEND_PORT=3001
FRONTEND_PORT=3000

# Optional: MongoDB Atlas Cloud Verbindung
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopping-list
```

### Entwicklungsumgebung starten

**Terminal 1 - Backend starten:**

```bash
    cd backend
    npm run dev
```

_Backend läuft auf: [http://localhost:3001](http://localhost:3001)_
**Terminal 2 - Frontend starten:**

```bash
    cd frontend
    npm run dev:frontend
```

_Frontend läuft auf: [http://localhost:3000](http://localhost:3000)_

### Produktions-Build erstellen

**Frontend Build:**

```bash
    cd frontend
    npm run build:frontend
```

**Backend Build:**

```bash 
    cd backend
    npx tsc
```

### 3. Entwicklungsserver starten

**Terminal 1 - Backend starten:**

```bash
    cd backend
    npm run dev
```

Backend läuft auf: `http://localhost:3001`

**Terminal 2 - Frontend starten:**

```bash
    cd frontend
    npm run dev
```

Frontend läuft auf: `http://localhost:3000`

## 🔄 Proxy-Architektur

Die Anwendung verwendet eine intelligente Proxy-Konfiguration für vereinfachte API-Kommunikation:

| Frontend Request | → | Backend Target                    |
|------------------|---|-----------------------------------|
| `/api/items`     | → | `http://localhost:3001/items`     |
| `/api/items/:id` | → | `http://localhost:3001/items/:id` |

**Vorteile dieser Architektur:**

- ✅ **Keine CORS-Probleme** in der Entwicklung
- ✅ **Vereinfachte URL-Struktur** für Frontend-Entwickler
- ✅ **Transparente Weiterleitung** ohne zusätzliche Konfiguration
- ✅ **Produktions-ready** mit minimalen Änderungen

## 📡 API-Dokumentation

### Basis-URL

- **Entwicklung**: `http://localhost:3001`
- **Produktion**: `https://your-domain.com`

### Endpoints-Backend

| Method   | Endpoint     | Beschreibung         | Validierung              |
|----------|--------------|----------------------|--------------------------|
| `GET`    | `/items`     | Alle Items abrufen   | -                        |
| `POST`   | `/items`     | Neues Item erstellen | Name ≥ 3 Zeichen         |
| `PUT`    | `/items/:id` | Item aktualisieren   | ID + Boolean-Validierung |
| `DELETE` | `/items/:id` | Item löschen         | ID-Validierung           |

**Wichtig**: Der Endpoint `GET /items/:id` ist **nicht implementiert** und entfällt bewusst.

### Endpoints-Frontend

| Method   | Endpoint         | Beschreibung         | Validierung              |
|----------|------------------|----------------------|--------------------------|
| `GET`    | `/api/items`     | Alle Items abrufen   | -                        |
| `POST`   | `/api/items`     | Neues Item erstellen | Name ≥ 3 Zeichen         |
| `PUT`    | `/api/items/:id` | Item aktualisieren   | ID + Boolean-Validierung |
| `DELETE` | `/api/items/:id` | Item löschen         | ID-Validierung           |

**Wichtig**: Der Endpoint `GET /api/items/:id` ist **nicht implementiert** und entfällt bewusst.

### Datenformate

#### GET `/api/items`

**Beschreibung**: Alle Einkaufsitems abrufen
**Response:**

``` json
{
  "success": true,
  "data": [
    {
      "_id": "12345",
      "name": "Milch",
      "bought": false,
      "createdAt": "2024-01-01T10:00:00.000Z"
    }
  ]
}
```

#### POST `/api/items`

**Beschreibung**: Neues Einkaufsitem erstellen
**Request Body:**

``` json
{
  "name": "Brot"
}
```

**Response:**

``` json
{
  "success": true,
  "data": {
    "_id": "12345",
    "name": "Brot",
    "bought": false,
    "createdAt": "2024-01-01T10:00:00.000Z"
  }
}
```

#### PUT `/api/items/:id`

**Beschreibung**: Item-Status aktualisieren (gekauft/nicht gekauft)
**Request Body:**

``` json
{
  "bought": true
}
```

#### DELETE `/api/items/:id`

**Beschreibung**: Item löschen
**Response:**

``` json
{
  "success": true,
  "message": "Item erfolgreich gelöscht"
}
```

### Fehlerantworten

``` json
{
  "success": false,
  "error": "Fehlerbeschreibung",
  "details": "Zusätzliche Fehlerinformationen"
}
```

## 🧪 Testing

Das Backend enthält Unit-Tests mit Jest:

- Service-Logik Tests in `items.service.test.ts`
- Ausführung: `npm test` im backend-Verzeichnis

### Backend-Tests ausführen

```bash
    cd backend
    npm test          # Unit-Tests ausführen
    npm run test:cov  # Tests mit Coverage-Bericht
```

### Test-Coverage

Die Jest-Konfiguration umfasst:

- TypeScript-Unterstützung via `ts-jest`
- Umfassende Unit-Tests für alle Service-Funktionen
- Mocking von Datenbank-Operationen
- Error-Handler-Tests

**Test-Struktur:**

- `getAll()` - Alle Items abrufen
- `findUnique()` - Einzelnes Item finden
- `update()` - Item aktualisieren
- `delete()` - Item löschen
- `errorMessageHandler()` - Fehlerbehandlung

## 🏗️ Architektur

### Backend-Architektur

Das Backend folgt einer schichtbasierten Architektur:

```
Client Request
    ↓
Routes Layer (items.routes.ts)
    ↓
Validator Layer (items.validator.ts)
    ↓
Service Layer (items.service.ts)
    ↓
Model Layer (items.model.ts)
    ↓
MongoDB Database
```

**Validierungsregeln:**

- `isNameValid()`: Name muss String ≥ 3 Zeichen sein
- `isIdValid()`: ID muss nicht-leerer String sein
- `isBoughtValid()`: Bought muss Boolean sein

### Frontend-Architektur

Das Frontend verwendet eine komponentenbasierte React-Architektur:

```
App.tsx (Root Component)
    ├── useShoppingAPI Hook (API-Kommunikation)
    ├── MessageModal (Nachrichten-Anzeige)
    └── ShoppingList (Listen-Darstellung)
```

**Custom Hook Pattern:**

- `useShoppingAPI` kapselt alle API-Operationen
- Zentrale Error-Handling-Logik
- TypeScript-Typisierung für volle Type-Safety

## 📱 Responsive Design

Die Anwendung ist für alle Gerätegrößen optimiert:

- **Desktop** (> 1024px): Volle Breite mit Sidebar-ähnlichem Layout
- **Tablet** (768px - 1024px): Kompakte Darstellung mit optimierten Abständen
- **Mobile** (< 768px): Vertikales Layout mit touch-freundlichen Buttons

**CSS-Features:**

- CSS Custom Properties für konsistentes Styling
- Flexbox/Grid für flexible Layouts
- Media Queries für Breakpoint-Anpassungen
- Smooth Transitions für bessere UX

## 🚀 Deployment

- Build für Produktion: `npm run build:frontend` im frontend-Verzeichnis
- Backend Build: TypeScript-Kompilierung mit `tsc`

### Produktions-Build erstellen

**Backend:**

```bash
    cd backend
    npm run build    # TypeScript kompilieren
    npm start        # Produktionsserver starten
```

**Frontend:**

```bash
    cd frontend
    npm run build    # Vite-Build erstellen
```

### Umgebungsvariablen für Produktion

**Backend (.env.production):**

```
BACKEND_PORT=3001
MONGODB_URI=mongodb://your-production-db:27017/shoppinglist
NODE_ENV=production
```

**Frontend (Build-time Variablen):**
Über Vite's Environment Variables konfigurierbar.

## 💡 Entwicklungshinweise & Best Practices

### Code-Qualität

- **TypeScript strikt mode** für volle Type-Safety
- **ESLint/Prettier** Integration empfohlen
- **Komponenten-Tests** mit React Testing Library
- **API-Interface-Definitionen** für konsistente Datenstrukturen

### Entwicklungsworkflow

1. **Backend zuerst**: API-Endpoints implementieren und testen
2. **Frontend-Integration**: Custom Hook für API-Kommunikation
3. **Proxy-Konfiguration** prüfen: `/api/` → Backend-Port
4. **Responsive Testing** auf verschiedenen Geräten

### Debugging-Tipps

- **Frontend-Console**: API-Requests über Proxy verfolgen
- **Backend-Logs**: Mongoose-Queries und Validierung prüfen
- **Network Tab**: CORS- und Proxy-Probleme identifizieren

## 🐛 Bekannte Einschränkungen

- **GET /items/:id** Endpoint ist nicht implementiert (bewusste Entscheidung)
- **Offline-Funktionalität** aktuell nicht verfügbar
- **Multi-User-Support** benötigt zusätzliche Authentifizierung und aktuell nicht verfügbar

## 🤝 Beitragen

1. Fork das Repository
2. Feature-Branch erstellen: `git checkout -b feature/neue-funktion`
3. Änderungen committen: `git commit -am 'Neue Funktion hinzufügen'`
4. Branch pushen: `git push origin feature/neue-funktion`
5. Pull Request erstellen

## 📄 Lizenz

Dieses Projekt steht unter der MIT-Lizenz.