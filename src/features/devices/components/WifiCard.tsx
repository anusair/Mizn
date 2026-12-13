import { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";

// api
import socket from "@/api/socket";
import { LightColors } from "@/constants/colors";
import { useToast } from "@/hooks/useToast";
import InfoCard from "../../home/components/InfoCard";

type DeviceType = {
  deviceId: number | null;
  status: "offline" | "online" | "unknown";
};

const WifiCard = ({ colors }: { colors: typeof LightColors }) => {
  const { showToast } = useToast();
  const [isConnected, setIsConnected] = useState<DeviceType>({
    deviceId: null,
    status: "unknown",
  });

  useEffect(() => {
    const handleDeviceStatus = (data: DeviceType) => {
      console.log("Device status received:", data);
      setIsConnected(data);

      if (data.status === "online") {
        showToast("The ESP32 is connected to the server.", "success");
      } else {
        showToast("The ESP32 is disconnected from the server.", "error");
      }
    };
    socket.on("connect", () => {
      console.log("Socket connected!", socket.id);
    });

    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", reason);
    });
    socket.on("device:status", handleDeviceStatus);
    return () => {
      socket.off("device:status", handleDeviceStatus);
    };
  }, []);

  return (
    <InfoCard
      colors={colors}
      icon="wifi"
      iconColor={
        isConnected.status === "online" ? colors.primary : colors.mutedText
      }
    >
      <Text
        style={[
          {
            color:
              isConnected.status === "online"
                ? colors.primary
                : colors.mutedText,
            fontWeight: "bold",
          },
        ]}
      >
        Connected
      </Text>
    </InfoCard>
  );
};

export default WifiCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 125,

    paddingHorizontal: 8,
    paddingVertical: 16,

    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,

    backgroundColor: "#FFFFFF",
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.10)",
  },
  label: {
    fontSize: 12,
    fontWeight: 600,
  },
  textBackGround: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
});
