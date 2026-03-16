const mqtt = require('mqtt');
const SensorData = require('../models/SensorData');

const DUST_THRESHOLD = 150;

module.exports = (io) => {
  const client = mqtt.connect(process.env.MQTT_BROKER);

  client.on('connect', () => {
    console.log('MQTT connected');
    client.subscribe('sensor/data');
  });

  client.on('message', async (topic, message) => {
    if (topic === 'sensor/data') {
      try {
        const data = JSON.parse(message.toString());
        const record = new SensorData(data);
        await record.save();
        io.emit('newSensorData', data);
        
        if (data.dust > DUST_THRESHOLD) {
          console.log('Dangerous dust level!', data.dust);
          // We'll add email later
        }
      } catch (err) {
        console.error('Error:', err);
      }
    }
  });

  return client;
};