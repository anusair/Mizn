import { randomUUID } from "crypto";
import mqttService from "../../services/mqtt.service.js";
import sensorReadingModel from "./sensor_reading.model.js";

type PendingMeasurement = {
  plantId: number;
  resolve: (reading: unknown) => void;
  reject: (error: Error) => void;
  timeout: NodeJS.Timeout;
};

const pendingMeasurements = new Map<string, PendingMeasurement>();

const addOrUpadteReading = async (plant_id: number, moisture: number) => {
  return sensorReadingModel.add(plant_id, moisture);
};

const handleIncomingReading = async (topic: string, message: Buffer) => {
  if (topic !== "soil-moisture/device-1/readings") {
    return;
  }
  let commandId: string | undefined;
  let pending: PendingMeasurement | undefined;

  try {
    const data = JSON.parse(message.toString());

    const { commandId, moisture } = data;

    if (!commandId || !moisture) {
      console.error("Invalid sensor reading");
      return;
    }

    const pending = pendingMeasurements.get(commandId);
    if (!pending) {
      console.log("No pending measurement found:", commandId);

      throw new Error("No pending measurement found");
    }

    const result = await sensorReadingModel.add(pending.plantId, moisture);

    clearTimeout(pending.timeout);
    pendingMeasurements.delete(commandId);

    pending.resolve(result);
  } catch (error) {
    console.log("Failed to process sensor reading: ", error);

    if (pending && commandId) {
      clearTimeout(pending.timeout);
      pendingMeasurements.delete(commandId);

      pending.reject(
        error instanceof Error
          ? error
          : new Error("Failed to save sensor reading.")
      );
    }
  }
};

const registerPendingMeasurement = (
  commandId: string,
  plantId: number
): Promise<unknown> => {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      pendingMeasurements.delete(commandId);

      reject(new Error("ESP32 measurement timed out."));
    }, 10000);

    pendingMeasurements.set(commandId, {
      plantId,
      resolve,
      reject,
      timeout,
    });
  });
};

const measurePlant = async (plantId: number) => {
  const commandId = randomUUID();

  // Register the pending measurement first
  const responsePromise = registerPendingMeasurement(commandId, plantId);

  try {
    // Send measurement command to ESP32
    await mqttService.publishMessage(
      "soil-moisture/device-1/commands",
      JSON.stringify({
        action: "measure",
        commandId,
      })
    );

    console.log("Measurement command published!");
    console.log("Command ID:", commandId);
  } catch (error) {
    const pending = pendingMeasurements.get(commandId);

    if (pending) {
      clearTimeout(pending.timeout);
      pendingMeasurements.delete(commandId);

      pending.reject(
        error instanceof Error
          ? error
          : new Error("Failed to publish measurement command.")
      );
    }
  }

  // Wait for the ESP32 response and database insertion
  return await responsePromise;
};

export default {
  addOrUpadteReading,
  handleIncomingReading,
  registerPendingMeasurement,
  measurePlant,
};
