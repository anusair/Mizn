import socket from "@/api/socket";
import { createContext, useEffect, useState } from "react";

type DeviceStatus = "online" | "offline" | "unknown";

type DeviceContextType = {
  deviceStatus: DeviceStatus;
};

export const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

export const DeviceProvider = ({ children }: { children: React.ReactNode }) => {
  const [deviceStatus, setDeviceStatus] = useState<DeviceStatus>("unknown");

  useEffect(() => {
    const handleDeviceStatus = (data: {
      deviceId: number;
      status: DeviceStatus;
    }) => {
      if (data.deviceId === 1) {
        setDeviceStatus(data.status);
      }
    };

    socket.on("device:status", handleDeviceStatus);

    return () => {
      socket.off("device:status", handleDeviceStatus);
    };
  }, []);

  return (
    <DeviceContext.Provider value={{ deviceStatus }}>
      {children}
    </DeviceContext.Provider>
  );
};
