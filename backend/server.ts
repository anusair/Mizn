// Libraries
import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import mqttClient from "./config/mqtt.js";

// Services
import devicesService from "./features/devices/device.service.js";
import sensorReadingService from "./features/sensor_readings/sensor_reading.service.js";
import mqttService from "./services/mqtt.service.js";

// Routes
import deviceRoutes from "./features/devices/device.route.js";
import plantRoutes from "./features/plants/plant.routes.js";
import sensorReadingRoutes from "./features/sensor_readings/sensor_reading.routes.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/plants", plantRoutes);
app.use("/api/sensor-readings", sensorReadingRoutes);
app.use("/api/devices", deviceRoutes);

const httpServer = createServer(app);

const io = new Server(httpServer);

mqttService.onMessage(sensorReadingService.handleIncomingReading);

mqttService.onMessage((topic, message) => {
  devicesService.handleStatusUpdate(topic, message);

  console.log(topic);
  if (topic === "soil-moisture/device-1/status") {
    io.emit("device:status", {
      deviceId: 1,
      status: devicesService.getDeviceStatus(),
    });
  }
});

mqttClient.on("connect", () => {
  console.log("Connected to MQTT broker!");

  // Subscribe to ESP32 readings
  mqttService.subscribeToTopic("soil-moisture/device-1/readings");

  mqttService.subscribeToTopic("soil-moisture/device-1/status");
});

io.on("connection", (socket) => {

  console.log("Client connected: ", socket.id);

  socket.emit("device:status", {
    deviceId: 1,
    status: devicesService.getDeviceStatus(),
  });
  
  socket.on("disconnect", () => {
    console.log("Client disconnected: ", socket.id);
  });
});

httpServer.listen(port, "0.0.0.0", () => {
  console.log(`Server running at http://localhost:${port}/`);
});
