const express = require('express');
const router = express.Router();
const SensorData = require('../models/SensorData');

// Get latest sensor reading
router.get('/latest', async (req, res) => {
  try {
    const latest = await SensorData.findOne().sort({ timestamp: -1 });
    res.json(latest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get historical data (last 100 records)
router.get('/history', async (req, res) => {
  try {
    const history = await SensorData.find().sort({ timestamp: -1 }).limit(100);
    res.json(history.reverse());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Control fan
router.post('/fan', (req, res) => {
  const { state } = req.body;
  if (state !== 'ON' && state !== 'OFF') {
    return res.status(400).json({ error: 'State must be ON or OFF' });
  }
  
  if (global.mqttClient) {
    global.mqttClient.publish('device/fan', state);
    res.json({ success: true, state });
  } else {
    res.status(500).json({ error: 'MQTT not connected' });
  }
});

module.exports = router;
