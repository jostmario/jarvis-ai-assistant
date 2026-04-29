#!/usr/bin/env node

require('dotenv').config();
const Jarvis = require('./jarvis');

const jarvis = new Jarvis();

console.log('\n🤖 Jarvis AI Assistant wird gestartet...');
console.log(`⏳ Höre auf Aktivierungswort: "${process.env.JARVIS_WAKE_WORD}"`)
console.log('🎤 Spracherkennung aktiviert...\n');

// Starten
jarvis.initialize()
  .then(() => {
    console.log('✅ Jarvis ist bereit!');
    jarvis.startListening();
  })
  .catch(err => {
    console.error('❌ Fehler beim Initialisieren:', err);
    process.exit(1);
  });

// Graceful Shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Fahre Jarvis herunter...');
  await jarvis.shutdown();
  process.exit(0);
});
