# NXHVOID — offizielle Website

Eigenständiges, statisches Website-Projekt für NXHVOID und UNTAMED. Es ist vom Godot-Spiel, dem Launcher und der Update-Infrastruktur getrennt und benötigt keine zusätzlichen Pakete.

## Lokal starten

Voraussetzung ist Node.js 18 oder neuer. Im Website-Ordner starten:

```powershell
node serve.mjs
```

Danach im Browser [http://localhost:4173](http://localhost:4173) öffnen. Der kleine Server verwendet nur Node.js-Bordmittel. Alternativ kann ein beliebiger statischer HTTP-Server verwendet werden. Die Seite direkt als `file://` zu öffnen funktioniert für die Navigation, aber nicht für den optionalen Release-Feed.

## Öffentliche Links eintragen

`config.js` enthält die zentralen Website-Einstellungen für den Launcher-Download und optional den News-Feed:

```js
window.NXHVOID_CONFIG = {
  downloadUrl: "https://nxhvoid.github.io/downloads/NXHVOID-Launcher-v1.0.0.exe",
  currentVersion: "1.0.0",
  downloadSize: "539 KB",
  releasesUrl: ""
};
```

- `downloadUrl`: offizieller Launcher-Download. Die Website zeigt den Button erst aktiv, wenn hier eine HTTPS-Adresse steht.
- `currentVersion`: Launcher-Version, die neben dem Download angezeigt wird.
- `downloadSize`: angezeigte Downloadgröße.
- `releasesUrl`: GitHub-Releases-API-Adresse des offiziellen Repositories, zum Beispiel dessen `/releases`-API-Endpunkt. Ein Repository oder Release wird in diesem Projekt nicht vorausgesetzt. Die Seite zeigt bis zur Konfiguration keine erfundenen Neuigkeiten an.

Der Release-Feed erwartet das übliche GitHub-Releases-JSON. Entwürfe werden ausgefiltert; Titel, Tag, Veröffentlichungsdatum und Notizen werden als Text ausgegeben.

## Inhalte und Assets

Das Landschaftsbild ist eine Konzeptillustration für die Art Direction und wird ausdrücklich nicht als bestätigter Screenshot präsentiert. Die Bereiche „The World“ und „Gameplay“ sind als Entwicklungsinhalte beziehungsweise Platzhalter gekennzeichnet. Es sind keine Teammitglieder, Kontaktdaten, Systemanforderungen, Updates oder Downloads erfunden.

Das Layout verwendet Systemschriften, HTML, CSS und JavaScript ohne externe Laufzeit-Abhängigkeiten. Es berücksichtigt Tastaturbedienung, kleine Displays und `prefers-reduced-motion`.

