import db from '../config/db.js';

export const getFleetDiagnostics = async (req, res) => {
  try {
    // In a full production rollout, query your IoT telemetry table:
    // const { rows } = await db.query('SELECT * FROM device_telemetry ORDER BY last_sync DESC');
    
    // Diagnostic state response matching frontend FleetTracker fields:
    const mockDevices = [
      { deviceId: 'ESP32-BAND-01', status: 'Online', assignedTo: 'Aarav Sharma', battery: 88, lastSync: '1 min ago', calibration: 'Valid' },
      { deviceId: 'ESP32-BAND-02', status: 'Charging', assignedTo: 'Ananya Verma', battery: 42, lastSync: '5 mins ago', calibration: 'Valid' },
      { deviceId: 'ESP32-BAND-03', status: 'Offline', assignedTo: 'Rohan Gupta', battery: 12, lastSync: '2 hours ago', calibration: 'Needs Recalibration' }
    ];

    res.status(200).json(mockDevices);
  } catch (err) {
    console.error('Hardware Diagnostics Error:', err);
    res.status(500).json({ error: 'Failed to retrieve hardware fleet diagnostics' });
  }
};

export const receiveTelemetry = async (req, res) => {
  const { deviceId, heartRate, spo2, batteryLevel } = req.body;

  if (!deviceId) {
    return res.status(400).json({ error: 'Device ID is required' });
  }

  try {
    // Log telemetry stream from ESP32 wearable
    console.log(`[Telemetry Received] Device: ${deviceId} | HR: ${heartRate} bpm | SpO2: ${spo2}% | Battery: ${batteryLevel}%`);
    res.status(200).json({ status: 'ACK', timestamp: new Date() });
  } catch (err) {
    console.error('Telemetry Error:', err);
    res.status(500).json({ error: 'Failed to log device telemetry' });
  }
};