# Fitnesmania

All-in-One Fitness- und Ernährungs-App für iOS und Android.
Ein Nutzer, kein Konto, keine Registrierung — **alle Daten bleiben auf dem Gerät.**

## Starten

```bash
npm install
npm start
```

Danach den QR-Code mit der **Expo Go**-App scannen (Android/iOS) oder `npm run android`
bzw. `npm run ios` verwenden.

```bash
npm test           # 125 Tests: Berechnungslogik + SQL-Smoketest
npm run typecheck  # TypeScript prüfen
```

## Die fünf Seiten

| Seite | Inhalt |
|---|---|
| **Home** | Kalorienring, Makro-Balken, Wasser mit Schnell-Buttons, Wochenkalender mit geplantem Training, Gewichtsverlauf mit Ø 7 Tage, Schnell-Eingabe fürs Tagesgewicht. Karten sind ein-/ausblendbar und sortierbar. |
| **Ernährung** | Tagebuch nach Mahlzeiten, manuelles Loggen, Barcode-Scan, eigene Lebensmittel-Datenbank, Rezepte/Meal-Prep, Portionsrechner, Wasserzufuhr, Mahlzeit oder ganzen Tag kopieren. |
| **Training** | Tagesplan, eigene Trainingspläne mit Wochentagen und Zielvorgaben, Übungsdatenbank, aktives Training mit Vorbelegung aus der letzten Einheit, Pausen-Timer, Progressive-Overload-Diagramme, Historie. |
| **Statistik** | Tagesfortschritt, Gewichts-, Ernährungs- und Trainingsstatistik, Volumen pro Muskelgruppe, Streak, Fortschrittsbilder mit Vergleichsansicht, Körpermaße. Alles mit Zeitraumfilter. |
| **Profil** | Körperdaten, Ziele (direkt überschreibbar), Home-Karten, Mahlzeiten-Namen, Wasser-Schnellmengen, Einheiten, Wochenstart, Hell/Dunkel/System, Erinnerungen, Datenexport/-import, App-Sperre. |

Die **Ziele-Seite** (Kalorienrechner) ist über Profil und über die Home-Seite erreichbar:
BMR nach Mifflin-St Jeor oder Harris-Benedict, TDEE über den Aktivitätsfaktor,
Defizit/Überschuss in kcal oder %, Zielgewicht mit Realismus-Prüfung, Makros per Preset,
Prozent, g/kg oder frei in Gramm. Jede Zieländerung wird mit Datum im Verlauf gespeichert.

## Offline & Datenschutz

Die App funktioniert vollständig ohne Internet. Die **einzige** Netzwerkfunktion ist der
Barcode-Scan: unbekannte Codes werden gegen die offene Datenbank
[Open Food Facts](https://world.openfoodfacts.org) geprüft, wobei nur die Barcode-Nummer
übertragen wird. Treffer werden lokal gespeichert und sind danach auch offline verfügbar.
Wird ein Code nicht gefunden, legst du das Produkt einmalig selbst an.

Sicherung und Umzug laufen über **Profil → Daten & Datenschutz**: vollständiger JSON-Export,
CSV-Export einzelner Bereiche, Import einer Sicherung und „Alle Daten löschen" mit doppelter
Sicherheitsabfrage. Optional lässt sich die App per Geräte-PIN/Biometrie sperren.

## Technik

- **React Native + Expo SDK 57**, TypeScript, React Navigation (Bottom-Tabs + Stack)
- **expo-sqlite** als lokale Datenbank mit versionierten Migrationen
- **react-native-svg** für alle Diagramme — keine kostenpflichtigen Bibliotheken oder APIs
- Berechnungen (BMR, TDEE, Makros, Portionsskalierung, 1RM, Volumen, Statistik) liegen als
  reine, getestete Funktionen in `src/logic/`

Aufbau und Konventionen des Projekts stehen in [AGENTS.md](AGENTS.md).

## Hinweis zu Erinnerungen

Lokale Benachrichtigungen sind in der Expo-Go-App eingeschränkt. In einem eigenen
Development- oder Release-Build (`npx expo run:android` / `eas build`) funktionieren sie
vollständig.
