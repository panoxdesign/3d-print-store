# Panox Design — Claude Code Guide

## Allgemein

- Verlasse nie den Plan Modus von alleine, warte immer auf meine Zustimmung und bis die Planung vollständig beendet ist.

## Tech Stack

- **Framework**: Next.js 15 (App Router) + Payload CMS 3
- **Datenbank**: PostgreSQL 16 (via Docker)
- **Sprache**: TypeScript
- **Styling**: Tailwind CSS v4 + Radix UI
- **Testing**: Vitest (unit), Playwright (e2e)

## Code Style

- Verwende wenn möglich immer Named Exports
- Verwende wenn möglich Server Actions, statt API Routes
- API Routes sollen im Ordner app/api platziert werden
- Verwende 2 Leerzeichen zur einrückung
- Verwende einfache Anführungszeichen '|' statt doppelte "|"

## Entwicklungsumgebung starten

### 1. Datenbank starten (PostgreSQL via Docker)

```bash
docker compose -f docker-compose.dev.yml up -d
```

### 2. Dev-Server starten

```bash
npm run dev
```

App läuft auf: http://localhost:3000  
Payload Admin: http://localhost:3000/admin

### Alles stoppen

```bash
docker compose -f docker-compose.dev.yml down
```

## Wichtige Scripts

```bash
npm run dev                  # Next.js Dev-Server
npm run build                # Produktions-Build
npm run test                 # Vitest (unit tests)
npm run test:e2e             # Playwright (e2e tests)
npm run generate:types       # Payload TypeScript-Typen neu generieren
npm run generate:importmap   # Payload Importmap neu generieren
```

## Umgebungsvariablen

Kopie von `.env.example` → `.env.local`. Die Dev-Werte (Mock-Stripe, Mock-Mail) sind bereits in `.env.local` eingetragen.

Pflichtfelder:

- `DATABASE_URI` — PostgreSQL Connection String
- `PAYLOAD_SECRET` — min. 32 Zeichen, beliebiger Secret-String
- `NEXT_PUBLIC_SITE_URL` — Base URL der App

## Projektstruktur

```
src/
  app/           # Next.js App Router (pages, layouts, API routes)
  collections/   # Payload CMS Collections (Datenmodell)
  components/    # React-Komponenten
  lib/           # Utilities, Hilfsfunktionen
payload.config.ts  # Payload CMS Konfiguration
docker-compose.dev.yml  # PostgreSQL für lokale Entwicklung
```
