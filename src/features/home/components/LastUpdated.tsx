import { LightColors } from "@/constants/colors";
import { StyleSheet, Text } from "react-native";
import InfoCard from "./InfoCard";

const LastUpdated = ({ colors }: { colors: typeof LightColors }) => {
  return (
    <InfoCard colors={colors} icon="leaf" iconColor={colors.primary}>
      <Text style={[styles.value, { color: colors.primary }]}>12:43 AM</Text>
      {/* Should come from the data base update time stamp */}
      <Text style={[styles.label, { color: colors.subText }]}>
        Last Updated
      </Text>
    </InfoCard>
  );
};

export default LastUpdated;

const styles = StyleSheet.create({
  value: {
    fontSize: 22,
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
