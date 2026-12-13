import { useTheme } from "@/hooks/useTheme";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const HeroCard = () => {
  const { colors } = useTheme();
  const [value, setValue] = useState<number | null>(0);
  return (
    <LinearGradient
      colors={["#E3F2E9", "#F2F8F4"]}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
      style={[styles.container]}
    >
      <BlurView intensity={30} tint="light" style={StyleSheet.absoluteFill} />
      <View style={styles.content}>
        <View style={styles.info}>
          <View style={styles.glass}>
            <Ionicons name="water" size={35} color="#2D6A4F" />
          </View>
          <View>
            <Text style={styles.text}>Soil Moisture</Text>
            <Text style={styles.value}>
              62
              <Text style={styles.percent}>%</Text>
            </Text>
          </View>
        </View>

        <View style={styles.progressBackground}>
          <LinearGradient
            colors={["#2F8F5B", "#4CA672"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={[styles.progress, { width: `${value}%` }]}
          ></LinearGradient>
        </View>

        <View style={styles.statusRow}>
          <Ionicons name="checkmark-circle" size={26} color={"#2F8F5B"} />
          <Text style={styles.statusText}>Soil looks healthy!</Text>
        </View>
      </View>
    </LinearGradient>
  );
};

export default HeroCard;

const styles = StyleSheet.create({
  container: {
    width: "90%",
    minHeight: 200,
    alignSelf: "center",
    borderRadius: 25,
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.12)",
    overflow: "hidden",
    padding: 30,
  },
  info: {
    flexDirection: "row",
  },
  text: {
    fontSize: 22,
    color: "#2B3A33",
    fontWeight: "500",
  },
  value: {
    fontSize: 64,
    fontWeight: "700",
    color: "#1E2327",
    lineHeight: 72,
  },
  percent: {
    fontSize: 40,
    fontWeight: "400",
  },
  glass: {
    width: 63,
    height: 63,
    borderRadius: 38,
    backgroundColor: "rgba(190, 230, 205, 0.6)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  progressBackground: {
    height: 8,
    backgroundColor: "#D4EBDD",
    borderRadius: 8,
    marginTop: 12,
    marginBottom: 20,
    overflow: "hidden",
  },
  progress: {
    backgroundColor: "#2D6A4F",
    height: "100%",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  statusText: {
    fontSize: 18,
    color: "#2F8F5B",
    fontWeight: "500",
  },
});
