# ✨ Zinnli – Silvester-Orakel

Eine installierbare **Progressive Web App (PWA)** fürs Zinngießen an Silvester: Foto knipsen, Umrisse automatisch erkennen und sofort eine **witzige** oder **mystische** Vorhersage fürs neue Jahr erhalten – **100 % lokal im Browser, offlinefähig und ohne Build-Step**.

![Zinnli Logo](./icon-192.png)

## Features

- 📸 **Foto-Scanner:** Native Kamera (`capture="environment"`), Live-Kamera-Vorschau (`getUserMedia`) und Galerie-Upload (inkl. sauberer EXIF-Orientierung).
- 🫧 **Automatische Umriss-Erkennung (HTML5 Canvas):** Otsu-Kontrast, morphologisches Schließen, Glanzloch-Korrektur, exakte Moore-Neighbor-Konturverfolgung, **Live-Schwellenwert-Regler**, Invertieren, Masken-Ansicht & 90°-Drehen.
- 🔮 **Form-Matching gegen 48 Symbole:** Hu-Momente, Fourier-Deskriptoren, Solidity, Circularity, Aspect Ratio, Rauigkeit & echte Öffnungs-/Locherkennung gegen die rasterisierten SVG-Silhouetten aus `data/symbols.json`.
- 😄 **Zwei Deutungs-Modi:** *Witzig / Party* (Standard) & *Mystisch* – live umschaltbar.
- 🧩 **Echte Guss-Merkmale:** Erkennt z. B. Öffnungen (*„Durchbruch!“*), wilde Zacken oder kleine Nebentropfen und baut sie direkt in die Deutung ein.
- 🎲 **Rorschach-Auswahl:** Top-5 ähnliche Formen zum Antippen (*„Was siehst du noch?“*) plus Zufalls-Orakel.
- ✨ **Demo-Guss:** Realistische Zinnguss-Testfotos direkt im Browser, um alles schon vor Silvester zu testen.
- 📤 **Share-Card (PNG):** Erstellt eine teilbare 1080×1350-Ergebniskarte für WhatsApp/Instagram (Web Share API + Download-Fallback).
- 📜 **Gieß-Protokoll:** Speichert eure Silvester-Runde lokal auf dem Handy (`localStorage`).
- 🌍 **Auto-Translate nach Handysprache:** Erkennt automatisch die Sprache des Smartphones (`navigator.languages`). **DE, EN, FR, IT, ES und RU** sind komplett offline & mit eigenem Wortwitz eingebaut; alle weiteren Sprachen werden automatisch online übersetzt (MyMemory API mit lokalem Cache & Englisch-Fallback). In der Kopfzeile lässt sich die Sprache auch manuell umschalten.
- 📲 **Offline-PWA:** Service Worker + Web App Manifest + iOS- & Android-Icons.

## Lokal testen

```bash
cd /home/ods/projekte/Zinnli
python3 -m http.server 8000
```

Dann im Browser öffnen: `http://localhost:8000` (Kamera-/Installations-Features testen am besten über HTTPS auf GitHub Pages).

## Auf GitHub ablegen & publizieren (GitHub Pages)

Der Workflow `.github/workflows/deploy.yml` veröffentlicht die App automatisch ohne npm/Build-Step:

```bash
gh repo create Zinnli --public --source=. --remote=origin --push
```

Danach im GitHub-Repository unter **Settings → Pages → Build and deployment → Source** auf **GitHub Actions** stellen. Kurz darauf ist Zinnli unter `https://<dein-username>.github.io/Zinnli/` erreichbar.

## Auf dem Handy installieren

- **iPhone / iPad (Safari):** Link öffnen → *Teilen* (□↑) → **„Zum Home-Bildschirm“**.
- **Android (Chrome):** Link öffnen → Install-Banner tippen (oder *⋮ → „App installieren“*).

## Optionales V2-Upgrade (KI-Poetik)

In `js/config.js` ist `optionalAiProxyUrl` vorbereitet. Falls du später einen eigenen **Cloudflare Worker Proxy** (z. B. mit Workers AI oder Gemini Free Tier) ergänzen möchtest, kannst du die URL dort eintragen – **niemals API-Keys direkt im Frontend speichern!**
