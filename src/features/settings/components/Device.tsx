import { useDevice } from "@/features/devices/hooks/useDevice";
import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";
import SettingsCard from "./SettingsCard";
import SettingsLayout from "./SettingsLayout";
import SettingsTitle from "./SettingsTitle";

const Device = () => {
  const { colors } = useTheme();
  const { deviceStatus } = useDevice();
  return (
    <SettingsLayout>
      <SettingsTitle title="DEVICE" icon="hardware-chip" />

      <SettingsCard>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
          <Ionicons
            name="hardware-chip-outline"
            color={colors.primary}
            size={43}
          />
          <View
            style={{
              width: 2,
              height: "100%",
              backgroundColor: colors.border,
            }}
          />

          <View style={{ gap: 3 }}>
            <Text style={{ color: colors.text, fontWeight: 600 }}>
              ESP32-C6
            </Text>
            <View
              style={{ flexDirection: "row", gap: 3, alignItems: "center" }}
            >
              <View
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 6,
                  backgroundColor:
                    deviceStatus === "online"
                      ? colors.primary
                      : colors.mutedText,
                }}
              />
              <Text
                style={{
                  color:
                    deviceStatus === "online"
                      ? colors.primary
                      : colors.mutedText,
                  fontWeight: 600,
                }}
              >
                {deviceStatus === "online" ? "online" : "offline"}
              </Text>
            </View>

            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 3 }}
            >
              <Ionicons name="wifi-outline" color={colors.primary} />
              <Text style={{ color: colors.subText }}>Wi-Fi</Text>
            </View>
          </View>
        </View>
      </SettingsCard>
    </SettingsLayout>
  );
};

export default Device;
