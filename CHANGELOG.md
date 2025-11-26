# CHANGELOG.md

## Version 1.1.0

### Monorepo-Implementierung
- **npm Workspaces**: Projekt auf Monorepo-Struktur mit npm Workspaces umgestellt
- **Wurzel-package.json**: Zentrale Konfiguration für Frontend- und Backend-Workspaces
- **Skript-Optimierung**: Vereinfachte Entwicklung und Build-Skripte für parallele Ausführung

### Entwicklungsskripte
- `npm run dev` - Parallele Ausführung von Backend und Frontend mittels `concurrently`
- `npm run dev:backend` - Backend-Entwicklung mit TypeScript Watch-Modus
- `npm run dev:frontend` - Frontend-Entwicklung mit Vite Dev-Server
- `npm run build` - Paralleler Build von Backend und Frontend
- `npm run start` - Paralleler Start von Backend-Server und Frontend-Preview

### Abhängigkeiten-Management
- **Centrale TypeScript-Version**: Einheitliche TypeScript 5.9.3 Version im Root
- **Concurrently-Tool**: Parallele Prozessausführung für Entwicklungsumgebung
- **Workspace-Kommandos**: Workspace-spezifische Skriptausführung mittels `-w` Flag

## Version 1.0.0

### Backend
- **Initialversion**: Backend für Einkaufslisten-Anwendung implementiert
- **Technologie-Stack**: Express.js 5.1.0, MongoDB mit Mongoose 9.0.0, TypeScript
- **API-Endpunkte**:
    - `GET /` - Health Check Endpoint
    - `GET /items` - Alle Einträge abrufen
    - `POST /items/` - Neuen Eintrag hinzufügen
    - `PUT /items/:id` - Eintrag aktualisieren (Kaufstatus umschalten)
    - `DELETE /items/:id` - Eintrag löschen
- **Datenbank**: MongoDB-Verbindung mit Umgebungsvariable `MONGODB_URI`
- **Tests**: Jest Testkonfiguration mit Unit-Tests für Service und Validator

### Frontend
- **Initialversion**: React 19.2.0 Frontend mit TypeScript
- **Build-Tool**: Vite 7.2.4 für Entwicklung und Build-Prozess
- **Komponenten**:
    - `ShoppingList.tsx` - Hauptkomponente für die Einkaufsliste
    - `MessageModal.tsx` - Modal für Benachrichtigungen
- **Custom Hook**: `useShoppingAPI.tsx` für zentrale API-Interaktionen
- **CRUD-Operationen**:
    - Einträge laden und anzeigen
    - Neue Einträge hinzufügen
    - Kaufstatus umschalten
    - Einträge löschen
- **State-Management**: Zustandsverwaltung für Loading, Fehler und Erfolgsmeldungen

### Projektstruktur
- **Monorepo**: Getrennte Backend- und Frontend-Verzeichnisse
- **Package-Management**: npm mit getrennten package.json Dateien für Backend und Frontend
- **Umgebungsvariablen**: .env Konfiguration für Backend-Port und Datenbank

### Entwicklung
- **Backend-Entwicklung**: `npm run dev:backend` mit tsx Watch-Modus
- **Frontend-Entwicklung**: `npm run dev:frontend` mit Vite Dev-Server
- **Testing**: Jest Testrunner mit TypeScript-Unterstützung

### Autor
- Sandor Halasz