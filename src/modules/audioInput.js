const record = require('node-record-lpcm16');
const { EventEmitter } = require('events');

class AudioInput extends EventEmitter {
  constructor() {
    super();
    this.recording = null;
    this.audioChunks = [];
    this.silenceThreshold = 30; // ms Stille zum Stoppen
  }

  startRecording() {
    this.recording = record.start({
      sampleRateHertz: 16000,
      threshold: 0.5,
      verbose: false,
      recordProgram: 'arecord',
      device: null
    });

    console.log('🎤 Aufnahme gestartet');
    this.audioChunks = [];

    this.recording.on('data', (chunk) => {
      this.audioChunks.push(chunk);
      this.emit('audio', chunk);
    });

    this.recording.on('error', (error) => {
      console.error('Audio Input Fehler:', error);
      this.emit('error', error);
    });
  }

  stopRecording() {
    if (this.recording) {
      record.stop();
      console.log('⏹️ Aufnahme gestoppt');
    }
  }

  async recordUntilSilence(timeout = 5000) {
    return new Promise((resolve) => {
      const chunks = [];
      let silenceTimer;

      const resetSilenceTimer = () => {
        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(() => {
          console.log('⏱️ Stille erkannt, Aufnahme beendet');
          rec.stop();
          resolve(Buffer.concat(chunks));
        }, this.silenceThreshold);
      };

      const rec = record.start({
        sampleRateHertz: 16000,
        threshold: 0.5,
        verbose: false,
        recordProgram: 'arecord'
      });

      rec.on('data', (chunk) => {
        chunks.push(chunk);
        resetSilenceTimer();
      });

      resetSilenceTimer();

      setTimeout(() => {
        rec.stop();
        resolve(Buffer.concat(chunks));
      }, timeout);
    });
  }
}

module.exports = AudioInput;
