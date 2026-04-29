FROM arm32v7/node:18-bullseye

# Installiere Systemabhängigkeiten
RUN apt-get update && apt-get install -y \
    alsa-utils \
    ffmpeg \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Kopiere package.json
COPY package*.json ./

# Installiere Dependencies
RUN npm install

# Kopiere Quellcode
COPY src ./src

# Starte Jarvis
CMD ["npm", "start"]
