import Paho from 'paho-mqtt';

// Use a free public broker via WebSockets
const BROKER = "broker.hivemq.com";
const PORT = 8000;

// Unique ID for your app instance
const clientId = `SmartParkApp_${Math.random().toString(16).slice(2, 8)}`;

export const mqttClient = new Paho.Client(BROKER, PORT, clientId);

// In-memory list to track slots the ESP32 says are currently full
export let occupiedSlots: string[] = [];

export const connectMQTT = (onSensorTrigger?: (slotId: string) => void) => {
  mqttClient.onConnectionLost = (responseObject) => {
    console.log("MQTT Disconnected:", responseObject.errorMessage);
    // Reconnect after 3 seconds
    setTimeout(() => connectMQTT(onSensorTrigger), 3000);
  };

  mqttClient.onMessageArrived = (message) => {
    const topic = message.destinationName;
    const payload = message.payloadString;
    
    // Example Topic: smartpark/sensor/A-01
    const slotId = topic.split('/').pop(); 

    if (slotId) {
      if (payload === "OCCUPIED") {
        if (!occupiedSlots.includes(slotId)) occupiedSlots.push(slotId);
        // Trigger the popup in the app if someone just parked!
        if (onSensorTrigger) onSensorTrigger(slotId);
      } else if (payload === "FREE") {
        occupiedSlots = occupiedSlots.filter(id => id !== slotId);
      }
    }
  };

  mqttClient.connect({
    onSuccess: () => {
      console.log("Connected to MQTT Broker!");
      // Subscribe to all sensors in the parking lot
      mqttClient.subscribe("smartpark/sensor/#");
    },
    onFailure: (err) => {
      console.log("MQTT Connection Failed:", err.errorMessage);
    }
  });
};