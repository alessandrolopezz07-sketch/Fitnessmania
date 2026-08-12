# Fitnesmania

Lokale Fitness- und Ernährungs-App (React Native + Expo SDK 57, TypeScript).
Single-User, keine Accounts, keine Cloud. Oberfläche durchgängig deutsch, metrische Einheiten.

## Expo

Expo hat sich geändert — die exakt versionierte Doku steht unter
https://docs.expo.dev/versions/v57.0.0/. Vor dem Einsatz eines Expo-Moduls dort nachsehen.

## Architektur

Drei sauber getrennte Schichten, Abhängigkeiten zeigen immer nach unten:

```
src/screens/  +  src/ui/        UI-Komponenten, kennen Repositories und Logik
src/db/repos/                   Datenzugriff, kennt nur SQL und Logik-Helfer
src/logic/                      reine Funktionen, kennen nichts anderes
```

- `src/logic/` enthält ausschließlich seiteneffektfreie Funktionen (BMR, TDEE, Makros,
  1RM, Volumen, gleitende Durchschnitte, Datumsrechnung). Alles hier ist mit Jest getestet.
  **Neue Berechnungen gehören hierher, nicht in Komponenten.**
- `src/db/` kapselt SQLite. Repositories geben Domänen-Objekte aus `src/types/models.ts`
  zurück, nie rohe Zeilen: die Umbenennung `snake_case` → `camelCase` passiert im Repository.
- `src/ui/components/` sind generische Bausteine ohne Fachlogik.
- `src/api/openfoodfacts.ts` ist die einzige Stelle mit Netzwerkzugriff.

## Konventionen

- Datumsangaben sind lokale Kalendertage als `'YYYY-MM-DD'` (`ISODate`), niemals UTC-Strings.
  Umwandlung ausschließlich über `src/logic/date.ts`.
- Geloggte Einträge (`log_entries`) speichern ihre Nährwerte als Snapshot. Wird ein
  Lebensmittel später geändert oder gelöscht, bleibt die Historie unverändert.
- Ziele werden nie überschrieben: jede Änderung legt einen neuen Datensatz in `goals` an.
  Das aktive Ziel ist der jüngste Datensatz mit `valid_from <= heute`.
- Schema-Änderungen kommen als **neue** Migration in `MIGRATIONS` (`src/db/migrations.ts`).
  Bestehende Migrationen werden nicht verändert.
- Berechnete Werte sind Vorschläge. Jedes Formular, das rechnet, muss den Wert auch
  manuell überschreibbar lassen.

## Prüfen

```
npm test           # Jest: reine Logik + SQL-Smoketest gegen node:sqlite
npm run typecheck  # tsc --noEmit
npx expo export --platform android   # prüft, dass das Bundle baut
```
