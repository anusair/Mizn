import { useTheme } from "@/hooks/useTheme";
import { StyleSheet, View } from "react-native";
import WifiCard from "../../devices/components/WifiCard";
import LastUpdated from "./LastUpdated";
import Temperature from "./Temperature";

const StatusCards = () => {
  const { colors } = useTheme();
  return (
    <View style={styles.wrapper}>
      {/* Wifi whether connected to the esp32 or not */}
      <WifiCard colors={colors} />
      {/* Last updated (read) */}
      <LastUpdated colors={colors} />
      <Temperature colors={colors} />
    </View>
  );
};

export default StatusCards;

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    marginTop: 20,
    flexDirection: "row",
    gap: 10,
    alignItems: "stretch",
    paddingHorizontal: 12,
  },
});
