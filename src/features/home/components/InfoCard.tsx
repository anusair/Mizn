import { Ionicons } from "@react-native-vector-icons/ionicons";
import type { ComponentProps } from "react";
import { StyleSheet, View } from "react-native";
// api
import { LightColors } from "@/constants/colors";

type DeviceType = {
  deviceId: number | null;
  status: "offline" | "online" | "unknown";
};

type CardProps = {
  colors: typeof LightColors;
  icon: ComponentProps<typeof Ionicons>["name"];
  iconColor?: string;
  children: React.ReactNode;
};

const InfoCard = ({ colors, icon, iconColor, children }: CardProps) => {
  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <Ionicons name={icon} size={35} color={iconColor} />

      <View style={styles.content}>{children}</View>
    </View>
  );
};

export default InfoCard;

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
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
});
