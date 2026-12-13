import Divider from "@/components/Divider";
import { ColorsType } from "@/constants/colors";
import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { ComponentProps, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import SettingsCard from "./SettingsCard";
import SettingsLayout from "./SettingsLayout";
import SettingsTitle from "./SettingsTitle";

const NotificationSetting = ({
  colors,
  icon,
  title,
  subTitle,
  value,
  onValueChange,
}: {
  colors: ColorsType;
  icon: ComponentProps<typeof Ionicons>["name"];
  title: string;
  subTitle: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
}) => {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
      }}
    >
      <Ionicons name={icon} color={colors.primary} size={23} />
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.text, fontWeight: 600 }}>{title}</Text>
        <Text style={{ color: colors.subText, fontSize: 12 }}>{subTitle}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: colors.mutedText,
          true: colors.primary,
        }}
        thumbColor={colors.secondary}
      />
    </View>
  );
};

const Notifications = () => {
  const { colors } = useTheme();

  const [plantNotification, setPlantNotification] = useState(false);
  const [deviceNotification, setDeviceNotification] = useState(false);

  return (
    <SettingsLayout>
      <SettingsTitle title="NOTIFICATIONS" icon="notifications" />

      <SettingsCard>
        <NotificationSetting
          colors={colors}
          title="Plants needs watering"
          subTitle="Get notified when a plant needs water"
          icon="water-outline"
          value={plantNotification}
          onValueChange={setPlantNotification}
        />
        <Divider />
        <NotificationSetting
          colors={colors}
          title="Device connection"
          subTitle="Get notified if your device goes offline"
          icon="wifi"
          value={deviceNotification}
          onValueChange={setDeviceNotification}
        />
      </SettingsCard>
    </SettingsLayout>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  card: {
    padding: 15,
    borderRadius: 20,
  },
  nestedCard: {
    backgroundColor: "#292F2B",
    flex: 1,
    borderRadius: 8,
    padding: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
});
