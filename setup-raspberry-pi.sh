#!/bin/bash

echo "🤖 Jarvis AI Assistant - Raspberry Pi Setup"
echo "=========================================="

# Update System
echo "📦 Aktualisiere System..."
sudo apt-get update
sudo apt-get upgrade -y

# Installiere Node.js
echo "📥 Installiere Node.js..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installiere Audio-Tools
echo "🎤 Installiere Audio-Tools..."
sudo apt-get install -y alsa-utils pulseaudio ffmpeg

# Installiere Python (für Google Cloud SDK)
echo "🐍 Installiere Python..."
sudo apt-get install -y python3 python3-pip

# Installiere Google Cloud SDK
echo "☁️ Installiere Google Cloud SDK..."
curl https://sdk.cloud.google.com | bash
exec -l $SHELL
gcloud init

# Klone Repository
echo "📂 Klone Jarvis Repository..."
cd /home/pi
git clone https://github.com/jostmario/jarvis-ai-assistant.git
cd jarvis-ai-assistant

# Installiere NPM Dependencies
echo "📦 Installiere NPM Abhängigkeiten..."
npm install

# Kopiere .env
echo "⚙️ Erstelle .env Datei..."
cp .env.example .env
echo "⚠️ Bitte editiere .env mit deinen API-Keys!"
nano .env

# Setup als Systemd Service
echo "🔧 Richte Systemd Service ein..."
sudo cp systemd/jarvis.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable jarvis.service

echo ""
echo "✅ Setup abgeschlossen!"
echo ""
echo "Nächste Schritte:"
echo "1. .env Datei mit API-Keys editieren"
echo "2. Audio-Geräte konfigurieren: arecord -l && aplay -l"
echo "3. Starten: sudo systemctl start jarvis"
echo "4. Status: sudo systemctl status jarvis"
echo "5. Logs: sudo journalctl -u jarvis -f"
