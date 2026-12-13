import TabBar from "@/components/TabBar";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";

import AddNewPlantModal from "@/features/plants/components/AddNewPlantModal";
import { useState } from "react";

const TabLayout = () => {
  const [isAddPlantVisible, setIsAddPlantVisible] = useState<boolean>(false);
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        tabBar={(props) => (
          <TabBar {...props} onAddPlant={() => setIsAddPlantVisible(true)} />
        )}
        screenOptions={{ headerShown: false }}
      >
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="settings" options={{ title: "Settings" }} />
      </Tabs>

      <AddNewPlantModal
        visible={isAddPlantVisible}
        onClose={() => setIsAddPlantVisible(false)}
        onSubmit={(plant) => {
          console.log("New plant has been added: ", plant);
          setIsAddPlantVisible(false);
        }}
      />
    </View>
  );
};

export default TabLayout;

const styles = StyleSheet.create({
  addButton: {
    width: 55,
    height: 55,
    borderRadius: 30,
    backgroundColor: "#2D6A4F",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
});
