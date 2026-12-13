import { useTheme } from "@/hooks/useTheme";
import React, { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

const SettingsCard = ({ children }: { children: ReactNode }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.card }]}>
      {children}
    </View>
  );
};

export default SettingsCard;

const styles = StyleSheet.create({
  card: {
    padding: 15,
    borderRadius: 20,
  },
});
