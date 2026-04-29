const { OpenAI } = require('openai');

class ChatGPT {
  constructor() {
    this.client = null;
    this.model = 'gpt-3.5-turbo';
  }

  async initialize() {
    try {
      this.client = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY
      });
      console.log('✅ OpenAI ChatGPT initialisiert');
    } catch (error) {
      console.error('Fehler beim Initialisieren von ChatGPT:', error);
      throw error;
    }
  }

  async askQuestion(question, conversationHistory = []) {
    if (!this.client) {
      throw new Error('ChatGPT Client nicht initialisiert');
    }

    try {
      const systemMessage = {
        role: 'system',
        content: 'Du bist Jarvis, ein hilfreicher und freundlicher KI-Assistent. Du antwortest kurz und prägnant (max. 3 Sätze). Du kannst auch Smart-Home-Geräte kontrollieren.'
      };

      const messages = [
        systemMessage,
        ...conversationHistory,
        { role: 'user', content: question }
      ];

      const response = await this.client.chat.completions.create({
        model: this.model,
        messages: messages,
        temperature: 0.7,
        max_tokens: 150
      });

      const answer = response.choices[0].message.content.trim();
      console.log('🤖 ChatGPT antwortet:', answer);
      return answer;
    } catch (error) {
      console.error('Fehler bei ChatGPT:', error);
      throw error;
    }
  }
}

module.exports = ChatGPT;
