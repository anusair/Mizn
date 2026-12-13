import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { ComponentProps } from "react";
import { Text, View } from "react-native";

const SettingsTitle = ({
  title,
  icon,
}: {
  title: string;
  icon: ComponentProps<typeof Ionicons>["name"];
}) => {
  const { colors } = useTheme();

  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Ionicons name={icon} color={colors.primary} size={23} />
      <Text style={{ color: colors.primary, fontWeight: 500, fontSize: 16 }}>
        {title}
      </Text>
    </View>
  );
};

export default SettingsTitle;
