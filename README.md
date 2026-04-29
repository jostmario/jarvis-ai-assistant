# 🤖 Jarvis AI Assistant

Ein vollständiger KI-Assistent für Raspberry Pi mit Spracherkennung, ChatGPT-Integration und Smart-Home-Steuerung.

## ✨ Features

- 🎤 **Spracherkennung** - Kontinuierliches Abhören und Aktivierungswort "Hey Jarvis"
- 🤖 **ChatGPT Integration** - KI-gestützte Antworten auf Fragen
- 🏠 **Smart-Home Steuerung** - Lichter, Heizung und andere Geräte kontrollieren
- 🔊 **Text-to-Speech** - Natürliche Sprachausgabe
- 💾 **Konversationsverlauf** - Kontextbewusstsein über mehrere Befehle

## 📋 Voraussetzungen

### Hardware
- Raspberry Pi 4 oder höher (mindestens 2GB RAM)
- USB-Mikrofon
- USB-Lautsprecher oder 3.5mm Audiokabel
- Internetverbindung

### Software
- Node.js 16+ (`curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash - && sudo apt-get install -y nodejs`)
- Google Cloud SDK (für Speech-to-Text und Text-to-Speech)
- ALSA-Utilities (`sudo apt-get install alsa-utils`)
- FFmpeg (`sudo apt-get install ffmpeg`)

## 🚀 Installation

### 1. Repository klonen
```bash
git clone https://github.com/jostmario/jarvis-ai-assistant.git
cd jarvis-ai-assistant
```

### 2. Abhängigkeiten installieren
```bash
npm install
```

### 3. Google Cloud konfigurieren

Google Cloud Credentials generieren:
```bash
# 1. Projekt erstellen auf console.cloud.google.com
# 2. APIs aktivieren: Speech-to-Text, Text-to-Speech
# 3. Service Account erstellen
# 4. JSON-Key herunterladen
mkdir config
cp ~/Downloads/your-credentials.json config/google-credentials.json
```

### 4. Umgebungsvariablen konfigurieren
```bash
cp .env.example .env
```

Bearbeite `.env`:
```bash
OPENAI_API_KEY=sk-...
GOOGLE_APPLICATION_CREDENTIALS=./config/google-credentials.json
SMART_HOME_API_URL=http://192.168.1.100:8123  # Home Assistant
SMART_HOME_API_TOKEN=...
JARVIS_WAKE_WORD=hey jarvis
```

### 5. Audio-Geräte konfigurieren

**Mikrofon testen:**
```bash
arecord -l  # Aufgezeichnete Geräte anzeigen
arecord -D plughw:1,0 test.wav  # Mit Device aufnehmen
```

**Lautsprecher testen:**
```bash
aplay -l  # Wiedergabe-Geräte anzeigen
aplay test.wav
```

## 🎯 Verwendung

### Starten
```bash
npm start
```

### Entwicklungsmodus (mit auto-reload)
```bash
npm run dev
```

### Erste Schritte
1. Warten Sie auf "👂 Höre auf Aktivierungswort..."
2. Sagen Sie: **"Hey Jarvis"**
3. Warten Sie auf die Bestätigung "✨ Jarvis aktiviert!"
4. Stellen Sie Ihre Frage oder geben Sie einen Befehl

## 💬 Beispiel-Befehle

### Fragen
- "Wie ist das Wetter heute?"
- "Was ist die Hauptstadt von Frankreich?"
- "Erzähl mir einen Witz"

### Smart-Home Befehle
- "Schalte die Lichter im Wohnzimmer an"
- "Licht im Schlafzimmer ausschalten"
- "Stelle die Temperatur auf 22 Grad"

## 🔧 Konfiguration

### Wake-Word anpassen
In `.env`:
```
JARVIS_WAKE_WORD=hey jarvis
```

### Sprache ändern
In `.env`:
```
JARVIS_LANGUAGE=en-US  # Englisch
JARVIS_LANGUAGE=de-DE  # Deutsch
JARVIS_LANGUAGE=fr-FR  # Französisch
```

### Smart-Home Integration

#### Home Assistant
1. Home Assistant installieren: https://www.home-assistant.io/
2. Long-Lived Access Token erstellen
3. In `.env` API-URL und Token eintragen

#### Andere Systeme
`smartHome.js` anpassen für:
- IFTTT
- OpenHAB
- Domoticz
- Eigene API

## 📁 Projektstruktur

```
.
├── src/
│   ├── index.js                 # Einstiegspunkt
│   ├── jarvis.js               # Hauptlogik
│   └── modules/
│       ├── audioInput.js        # Mikrofon-Eingabe
│       ├── speechToText.js      # Google Speech-to-Text
│       ├── textToSpeech.js      # Google Text-to-Speech
│       ├── chatgpt.js           # OpenAI Integration
│       ├── smartHome.js         # Smart-Home API
│       └── commandProcessor.js  # Befehlsverarbeitung
├── config/
│   └── google-credentials.json  # Google Cloud Credentials
├── .env                         # Umgebungsvariablen
└── package.json
```

## 🐛 Troubleshooting

### Mikrofon wird nicht erkannt
```bash
arecord -l
# Notiere das Device
# Bearbeite audioInput.js: device: 'hw:1,0'
```

### Google Cloud Fehler
```bash
# Credentials nicht gefunden?
export GOOGLE_APPLICATION_CREDENTIALS=./config/google-credentials.json
```

### OpenAI API-Fehler
```bash
# API-Key ungültig?
echo $OPENAI_API_KEY
# API-Kontingent überschritten? Auf console.openai.com überprüfen
```

### Audio-Qualität schlecht
- Besseres USB-Mikrofon verwenden
- Hintergrundlärm reduzieren
- `threshold` in `audioInput.js` anpassen

## 📜 Lizenz

MIT

## 🤝 Beiträge

Contributions sind willkommen! Bitte erstelle einen Pull Request.

## 📧 Support

Bei Fragen oder Problemen bitte ein Issue erstellen.
