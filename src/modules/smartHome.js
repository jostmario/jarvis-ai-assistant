const axios = require('axios');

class SmartHome {
  constructor() {
    this.apiUrl = process.env.SMART_HOME_API_URL;
    this.apiToken = process.env.SMART_HOME_API_TOKEN;
    this.devices = {};
  }

  async initialize() {
    try {
      if (!this.apiUrl || !this.apiToken) {
        console.warn('⚠️ Smart-Home API nicht konfiguriert');
        return;
      }
      
      await this.getDevices();
      console.log('✅ Smart-Home verbunden');
    } catch (error) {
      console.error('Smart-Home Verbindungsfehler:', error);
    }
  }

  async getDevices() {
    try {
      const response = await axios.get(`${this.apiUrl}/api/states`, {
        headers: {
          Authorization: `Bearer ${this.apiToken}`,
          'Content-Type': 'application/json'
        }
      });
      
      this.devices = response.data.reduce((acc, entity) => {
        acc[entity.entity_id] = entity;
        return acc;
      }, {});
      
      console.log(`🏠 ${Object.keys(this.devices).length} Geräte gefunden`);
    } catch (error) {
      console.error('Fehler beim Abrufen der Geräte:', error);
    }
  }

  async executeCommand(command) {
    try {
      const { service, domain, data } = command;
      
      const response = await axios.post(
        `${this.apiUrl}/api/services/${domain}/${service}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${this.apiToken}`,
            'Content-Type': 'application/json'
          }
        }
      );

      return {
        success: true,
        message: `${command.friendlyName || 'Befehl'} ausgeführt`,
        data: response.data
      };
    } catch (error) {
      console.error('Fehler bei Smart-Home Befehl:', error);
      return {
        success: false,
        message: 'Fehler beim Ausführen des Befehls'
      };
    }
  }

  // Spezifische Befehle
  async turnOnLight(entityId) {
    return this.executeCommand({
      domain: 'light',
      service: 'turn_on',
      data: { entity_id: entityId },
      friendlyName: 'Licht einschalten'
    });
  }

  async turnOffLight(entityId) {
    return this.executeCommand({
      domain: 'light',
      service: 'turn_off',
      data: { entity_id: entityId },
      friendlyName: 'Licht ausschalten'
    });
  }

  async setTemperature(entityId, temperature) {
    return this.executeCommand({
      domain: 'climate',
      service: 'set_temperature',
      data: { entity_id: entityId, temperature: temperature },
      friendlyName: `Temperatur auf ${temperature} Grad gesetzt`
    });
  }
}

module.exports = SmartHome;
