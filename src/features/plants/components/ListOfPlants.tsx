import api from "@/api/axios";
import { statusColors } from "@/constants/StatusColors";
import { usePlants } from "@/features/plants/hooks/usePlants";
import { useTheme } from "@/hooks/useTheme";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import PlantDetailsModal from "./PlantDetailsModal";

const ListOfPlants = () => {
  const [isVisibleModal, setIsVisibleModal] = useState<boolean>(false);
  const [selectedPlantId, setSelectedPlantId] = useState<number | null>(null);

  const { colors } = useTheme();
  const { plants, setPlants } = usePlants();

  const selectedPlant = plants.find((plant) => plant.id === selectedPlantId);

  useEffect(() => {
    const getAllPlants = async () => {
      try {
        const result = await api.get("/plants/info");
        setPlants(result.data.result);
      } catch (error) {
        console.log("Error while retrieving plants!", error);
      }
    };

    getAllPlants();
  }, []);

  if (!plants) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {plants?.map(
        ({ id, name, location, moisture, status, moisturePercentage }, i) => (
          <Pressable
            key={id}
            style={[styles.cardContainer, { backgroundColor: colors.card }]}
            onPress={() => {
              setIsVisibleModal(true);
              setSelectedPlantId(id);
            }}
          >
            <View style={styles.wrapper}>
              {/* image */}
              <Image
                source={require("../../../../assets/images/Monstera.jpg")}
                style={styles.img}
              />
              {/* name and moisture */}
              <View style={styles.info}>
                <Text style={[styles.plantName, { color: colors.primary }]}>
                  {name}
                </Text>
                <View style={styles.moisture}>
                  <Text style={[{ color: colors.subText }]}>
                    Soil Moisture:{" "}
                  </Text>
                  <Text style={[styles.value, { color: colors.secondary }]}>
                    {moisturePercentage}%
                  </Text>
                </View>
              </View>
              {/* status */}

              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      statusColors[status ?? "default"].backgroundColor,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: statusColors[status ?? "default"].color },
                  ]}
                >
                  {status}
                </Text>
              </View>
            </View>
          </Pressable>
        )
      )}

      <PlantDetailsModal
        visible={isVisibleModal}
        plant={selectedPlant ?? null}
        onClose={() => setIsVisibleModal(false)}
        onPlantUpdate={(updatedPlant) => {
          setPlants((currentPlants) =>
            currentPlants.map((plant) =>
              plant.id === updatedPlant.id ? updatedPlant : plant
            )
          );
        }}
      />
    </View>
  );
};

export default ListOfPlants;

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    gap: 26,
  },
  cardContainer: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.10)",
  },
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  img: {
    width: 55,
    height: 55,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    justifyContent: "center",
    gap: 4,
  },
  plantName: {
    fontSize: 15,
    fontWeight: "600",
  },
  value: {
    fontSize: 13,
    fontWeight: "600",
  },
  statusBadge: {
    minWidth: 75,
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: "#D8F3DC",
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2D6A4F",
  },
  moisture: {
    flexDirection: "row",
    alignItems: "center",
  },
});
