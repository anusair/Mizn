let deviceStatus = "unkown";

const handleStatusUpdate = (topic: string, message: Buffer) => {
  const status = message.toString();

  if (status !== "offline" && status !== "online") {
    console.log("Invalid device status: ", status);
    return;
  }

  deviceStatus = status;

  console.log("ESP32 status updated: ", deviceStatus);
};

const getDeviceStatus = () => {
  return deviceStatus;
};

export default {
  handleStatusUpdate,
  getDeviceStatus,
};
