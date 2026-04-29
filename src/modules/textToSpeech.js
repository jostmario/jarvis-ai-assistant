const textToSpeech = require('@google-cloud/text-to-speech');
const Speaker = require('speaker');
const fs = require('fs');

class TextToSpeech {
  constructor() {
    this.client = null;
  }

  async initialize() {
    try {
      this.client = new textToSpeech.TextToSpeechClient();
      console.log('✅ Google Cloud Text-to-Speech initialisiert');
    } catch (error) {
      console.error('Fehler beim Initialisieren von Text-to-Speech:', error);
      throw error;
    }
  }

  async speak(text) {
    if (!this.client) {
      throw new Error('Text-to-Speech Client nicht initialisiert');
    }

    try {
      const request = {
        input: { text: text },
        voice: {
          languageCode: process.env.JARVIS_LANGUAGE || 'de-DE',
          name: 'de-DE-Neural2-A'
        },
        audioConfig: {
          audioEncoding: 'LINEAR16',
          pitch: 0.0,
          speakingRate: 1.0
        }
      };

      const [response] = await this.client.synthesizeSpeech(request);
      const audioContent = response.audioContent;

      // Spiele Audio ab
      await this.playAudio(audioContent);
      console.log('🔊 Audio abgespielt');
    } catch (error) {
      console.error('Fehler bei Text-to-Speech:', error);
    }
  }

  playAudio(audioContent) {
    return new Promise((resolve, reject) => {
      try {
        const speaker = new Speaker({
          channels: 1,
          bitDepth: 16,
          sampleRate: 24000
        });

        speaker.on('error', (error) => {
          console.error('Speaker Fehler:', error);
          reject(error);
        });

        speaker.on('finish', () => {
          resolve();
        });

        const buffer = Buffer.from(audioContent, 'binary');
        speaker.write(buffer);
        speaker.end();
      } catch (error) {
        reject(error);
      }
    });
  }
}

module.exports = TextToSpeech;
