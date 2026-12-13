import mqttClient from "../config/mqtt.js";

const publishMessage = (topic: string, message: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    mqttClient.publish(topic, message, { qos: 1 }, (error) => {
      if (error) return reject(error);

      resolve();
    });
  });
};

const subscribeToTopic = (topic: string) => {
  mqttClient.subscribe(topic, { qos: 1 }, (error) => {
    if (error) console.log("Subscription error: ", error);
    else console.log(`Subscribed to ${topic}`);
  });
};

const onMessage = (
  handler: (topic: string, message: Buffer) => void
) => {
  mqttClient.on("message", handler);
};

export default {
  publishMessage,
  subscribeToTopic,
  onMessage
};
