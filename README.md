# Mizn 🌱
### Smart Plant Monitoring System
Mizn is an IoT-based system designed to help users monitor soil moisture levels and keep track of their plants in real time.

The system uses an ESP32 microcontroller equipped with a capacitive soil moisture sensor to collect soil moisture readings. These readings are transmitted through MQTT to a Node.js backend, processed, and stored in a PostgreSQL database.

A mobile application built with React Native and Expo allows users to monitor their plants, view moisture levels, and request new measurements.

> [!NOTE]
> I built this project to explore IoT and mobile application development while strengthening my backend development and system design skills.

---

### ✨ Features
- **Real Time Monitoring:** Receive soil moisture readings and device status updates in real time. The system uses **MQTT** for communication between the ESP32 and backend, and **Socket.IO (WebSockets)** to deliver real-time updates from the backend to the mobile application.
- **Plant Management:** Add and Manage multiple Plants.
- **Moisture Tracking:** Monitor soil moisture levels and identify plants that need attention.
- **On Demand Measurement:** Request a new soil moisture reading directly from the mobile application.
- **Device Status:** Monitor the ESP32 connection status. The system uses MQTT's Last Will and Testament (LWT) mechanism to detect unexpected disconnections and MQTT status messages to keep track of whether the device is online or offline.
- **Modern UI:** Enjoy a clean, intuitive, and responsive mobile interface with light and dark theme support, designed to provide a smooth user experience.
- **Persistent Data:** Store plant information and sensor readings in PostgreSQL.

---

### 🏗️ System Architecture
Mizn consists of three main components 

1. Hardware: ESP32-C6 and a capacitive soil moisture sensor.
2. Backend: Node.js, Express, PostgreSQL, MQTT, and Socket.IO.
3. Frontend: React Native and Expo

**Communicaion Flow**
- **REST API:** Handles plant management and application data requests.
- **MQTT:** Enables communication between the ESP32 and backend.
- **Socket.IO:** Delivers real-time device status and sensor updates to the mobile application.
- **PostgreSQL:** Stores plant information and historical sensor readings.

---

### 🛠️ Technologies Used

| Component | Technologies |
|---|---|
| Mobile Application | React Native, Expo, TypeScript |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL |
| IoT Communication | MQTT, Mosquitto |
| Real-Time Communication | Socket.IO |
| Hardware | ESP32-C6, Capacitive Soil Moisture Sensor |
| Containerization | Docker, Docker Compose |

--- 

### 📸 Screenshots

<p align="center">
  <img src="screenshots/darktheme-home.png" width="250" />
  <img src="screenshots/settings-drak.png" width="250" />
  <img src="screenshots/settings2-dark.png" width="250" />
  <img src="screenshots/toastmessage.png" width="250" />
  <img src="screenshots/addnewplant.png" width="250" />
  <img src="screenshots/PlantDetails.png" width="250" />
</p>

---

### 🔮 Future Improvements

**Some planned improvements include:**

- Historical soil moisture charts and statistics.
- Push notifications for plants that need watering.
- Improved sensor calibration and fault detection.
- Support for multiple IoT devices.
- Cloud deployment and remote device access.
- More detailed plant health insights.

---

### 📄 License

This project is currently under development.
