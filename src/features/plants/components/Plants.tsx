import { useTheme } from "@/hooks/useTheme";
import { StyleSheet, Text, View } from "react-native";
import ListOfPlants from "./ListOfPlants";

const Plants = () => {
  const { colors } = useTheme();

  const handlePressViewAll = () => {
    return;
  };
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={[styles.text, { color: colors.primary }]}>
          Your Plants
        </Text>
      </View>

      <ListOfPlants />
    </View>
  );
};

export default Plants;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: 20,
    paddingHorizontal: 12,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  text: {
    fontSize: 22,
    fontWeight: "bold",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "transparent",
  },
});
