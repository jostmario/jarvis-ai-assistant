const speech = require('@google-cloud/speech');
const fs = require('fs');

class SpeechToText {
  constructor() {
    this.client = null;
  }

  async initialize() {
    try {
      this.client = new speech.SpeechClient();
      console.log('✅ Google Cloud Speech-to-Text initialisiert');
    } catch (error) {
      console.error('Fehler beim Initialisieren von Speech-to-Text:', error);
      throw error;
    }
  }

  async recognize(audioBuffer) {
    if (!this.client) {
      throw new Error('Speech-to-Text Client nicht initialisiert');
    }

    try {
      const audio = {
        content: audioBuffer.toString('base64')
      };

      const config = {
        encoding: 'LINEAR16',
        sampleRateHertz: 16000,
        languageCode: process.env.JARVIS_LANGUAGE || 'de-DE',
        model: 'default'
      };

      const request = {
        audio: audio,
        config: config
      };

      const [response] = await this.client.recognize(request);
      const transcription = response.results
        .map(result => result.alternatives[0].transcript)
        .join('\n');

      console.log(`📝 Transkribiert: "${transcription}"`);
      return transcription;
    } catch (error) {
      console.error('Fehler bei Spracherkennung:', error);
      return '';
    }
  }
}

module.exports = SpeechToText;
