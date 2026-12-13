import { LightColors } from "@/constants/colors";
import { StyleSheet, Text } from "react-native";
import InfoCard from "./InfoCard";

const Temperature = ({ colors }: { colors: typeof LightColors }) => {
  return (
    <InfoCard colors={colors} icon="thermometer-outline" iconColor={colors.primary}>
      <Text style={[styles.text , { color: colors.primary}]}>23°C</Text>
      {/* Should come from the data base update time stamp */}
      <Text style={[styles.label , { color: colors.subText}]}>Room Temp</Text>
    </InfoCard>
  );
};

export default Temperature;

const styles = StyleSheet.create({
  text: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
  },
  textBackGround: {
    paddingHorizontal: 8,
    borderRadius: 3,
  },
  label: {
    fontSize: 12,
    textAlign: "center",
  },
});
