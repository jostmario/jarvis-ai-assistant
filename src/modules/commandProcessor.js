class CommandProcessor {
  constructor(smartHome) {
    this.smartHome = smartHome;
    this.commands = {
      light: {
        on: ['licht an', 'schalte das licht an', 'licht einschalten'],
        off: ['licht aus', 'schalte das licht aus', 'licht ausschalten']
      },
      temperature: {
        set: ['temperatur', 'heizung', 'temperatur setzen']
      },
      general: {
        help: ['hilfe', 'was kannst du', 'befehle'],
        status: ['status', 'wie geht es dir']
      }
    };
  }

  parseCommand(input) {
    const lowerInput = input.toLowerCase();

    // Lichter-Befehle
    if (this.matchesCommand(lowerInput, this.commands.light.on)) {
      const room = this.extractRoom(input);
      return {
        type: 'light',
        action: 'on',
        room: room,
        entityId: this.getEntityId('light', room),
        friendlyName: `${room} Licht einschalten`
      };
    }

    if (this.matchesCommand(lowerInput, this.commands.light.off)) {
      const room = this.extractRoom(input);
      return {
        type: 'light',
        action: 'off',
        room: room,
        entityId: this.getEntityId('light', room),
        friendlyName: `${room} Licht ausschalten`
      };
    }

    // Temperatur-Befehle
    if (this.matchesCommand(lowerInput, this.commands.temperature.set)) {
      const temp = this.extractTemperature(input);
      if (temp) {
        return {
          type: 'temperature',
          action: 'set',
          temperature: temp,
          entityId: 'climate.thermostat',
          friendlyName: `Temperatur auf ${temp} Grad gesetzt`
        };
      }
    }

    return null;
  }

  matchesCommand(input, commands) {
    return commands.some(cmd => input.includes(cmd));
  }

  extractRoom(input) {
    const rooms = ['wohnzimmer', 'schlafzimmer', 'küche', 'badezimmer', 'flur'];
    for (const room of rooms) {
      if (input.toLowerCase().includes(room)) {
        return room;
      }
    }
    return 'wohnzimmer'; // Standard
  }

  extractTemperature(input) {
    const match = input.match(/(\d+)\s*(?:grad|°)/i);
    return match ? parseInt(match[1]) : null;
  }

  getEntityId(type, room) {
    const roomMap = {
      wohnzimmer: 'light.wohnzimmer',
      schlafzimmer: 'light.schlafzimmer',
      küche: 'light.küche',
      badezimmer: 'light.badezimmer',
      flur: 'light.flur'
    };
    return roomMap[room] || `${type}.${room}`;
  }
}

module.exports = CommandProcessor;
