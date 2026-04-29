const AudioInput = require('./modules/audioInput');
const SpeechToText = require('./modules/speechToText');
const ChatGPT = require('./modules/chatgpt');
const TextToSpeech = require('./modules/textToSpeech');
const SmartHome = require('./modules/smartHome');
const CommandProcessor = require('./modules/commandProcessor');

class Jarvis {
  constructor() {
    this.audioInput = new AudioInput();
    this.speechToText = new SpeechToText();
    this.chatGPT = new ChatGPT();
    this.textToSpeech = new TextToSpeech();
    this.smartHome = new SmartHome();
    this.commandProcessor = new CommandProcessor(this.smartHome);
    this.isListening = false;
    this.conversationHistory = [];
  }

  async initialize() {
    console.log('📦 Initialisiere Module...');
    try {
      await this.chatGPT.initialize();
      await this.smartHome.initialize();
      await this.textToSpeech.initialize();
      console.log('✅ Alle Module initialisiert\n');
    } catch (error) {
      console.error('Initialisierungsfehler:', error);
      throw error;
    }
  }

  startListening() {
    this.isListening = true;
    console.log('👂 Höre auf Aktivierungswort...\n');
    
    this.audioInput.on('audio', async (audioBuffer) => {
      try {
        // Spracherkennung
        const text = await this.speechToText.recognize(audioBuffer);
        console.log(`🗣️ Erkannt: "${text}"`);

        // Prüfe auf Aktivierungswort
        if (text.toLowerCase().includes(process.env.JARVIS_WAKE_WORD.toLowerCase())) {
          await this.handleActivation();
        }
      } catch (error) {
        console.error('Fehler bei Spracherkennung:', error);
      }
    });

    this.audioInput.startRecording();
  }

  async handleActivation() {
    console.log('\n✨ Jarvis aktiviert!');
    await this.textToSpeech.speak('Hallo, ich höre dir zu');
    
    // Warte auf Befehl
    const commandAudio = await this.audioInput.recordUntilSilence();
    const command = await this.speechToText.recognize(commandAudio);
    console.log(`📝 Befehl: "${command}"`);

    // Verarbeite Befehl
    await this.processCommand(command);
  }

  async processCommand(userInput) {
    try {
      // Speichere im Verlauf
      this.conversationHistory.push({ role: 'user', content: userInput });

      // Prüfe auf Smart-Home-Befehle
      const smartHomeCommand = this.commandProcessor.parseCommand(userInput);
      if (smartHomeCommand) {
        console.log('🏠 Smart-Home-Befehl erkannt:', smartHomeCommand);
        const result = await this.smartHome.executeCommand(smartHomeCommand);
        await this.textToSpeech.speak(result.message);
        return;
      }

      // Ansonsten nutze ChatGPT
      console.log('🤖 Frage ChatGPT...');
      const response = await this.chatGPT.askQuestion(
        userInput,
        this.conversationHistory
      );

      this.conversationHistory.push({ role: 'assistant', content: response });
      
      console.log(`📢 Antwort: ${response}`);
      await this.textToSpeech.speak(response);
    } catch (error) {
      console.error('Fehler bei Befehlsverarbeitung:', error);
      await this.textToSpeech.speak('Entschuldigung, ich hatte einen Fehler.');
    }
  }

  async shutdown() {
    this.isListening = false;
    if (this.audioInput) {
      this.audioInput.stopRecording();
    }
    console.log('👋 Jarvis wurde heruntergefahren');
  }
}

module.exports = Jarvis;
