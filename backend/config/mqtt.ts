import dotenv from "dotenv";
import mqtt from "mqtt";

dotenv.config();

const mqttClient = mqtt.connect(process.env.MQTT_URL!);

mqttClient.on("connect", () => {
  ("Connected to MQTT broker!");
});

mqttClient.on("error", () => {
  console.log("Something went wrong while trying to connect to MQTT broker!");
});

mqttClient.on("reconnect", () => {
  console.log("Reconnecting to MQTT broker...");
});

export default mqttClient;
