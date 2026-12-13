import api from "@/api/axios";
import { LightColors } from "@/constants/colors";
import { statusColors } from "@/constants/StatusColors";
import { useDevice } from "@/features/devices/hooks/useDevice";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/useToast";

import { Plant } from "@/features/plants/types/Plant";

import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import LoadingModal from "../../../components/LoadingModal";
import ProgressBar from "../../../components/ProgressBar";
import BottomPlantDetails from "./BottomPlantDetails";
type PlantDetailsType = {
  plant: Plant | null;
  onPlantUpdate: (updatePlant: Plant) => void;
};

const PlantDetails = ({ plant, onPlantUpdate }: PlantDetailsType) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [messages, setMessages] = useState<string>("");

  const { deviceStatus } = useDevice();
  const { colors } = useTheme();

  const status = plant?.status ?? "default";
  const statusColor = statusColors[status];

  const { toast, showToast } = useToast();
  const handleScanPress = async () => {
    // Check whether the ESP32 is connected and ready to scan.
    if (deviceStatus !== "online") {
      showToast("Device is offline. Please check the connection.", "error");
      return;
    }

    const randomMessage = [
      "Scanning the plant...",
      "Please keep the sensor in the soil for accurate readings.",
      "Measuring soil moisture...",
    ];

    let index = 0;

    setIsLoading(true);
    setMessages(randomMessage[0]);

    const messageInterval = setInterval(() => {
      index = (index + 1) % randomMessage.length;
      setMessages(randomMessage[index]);
    }, 2000);

    const plantId = plant?.id;
    try {
      await api.post("/sensor-readings/measure", { plantId });

      const result = await api.get(`/plants/info/${plantId}`);
      onPlantUpdate(result.data.result);

      showToast("Measurement completed successfully!", "success");
    } catch (error) {
      console.log("Measurement failed:", error);
      showToast("Measurement failed. Please try again.", "error");
    } finally {
      clearInterval(messageInterval);
      setIsLoading(false);
    }
  };
  return (
    <View style={{ marginTop: 20 }}>
      <View style={{ gap: 50 }}>
        <View style={{ gap: 15 }}>
          {/* Loaction */}
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
            <Ionicons name="location-sharp" color={colors.subText} size={20} />
            <Text
              style={{
                color: colors.subText,
                fontSize: 18,
                fontWeight: 500,
              }}
            >
              {plant?.location}
            </Text>
          </View>

          {/* Moisture info section */}
          <View style={{ flexDirection: "row", gap: 20, alignItems: "center" }}>
            <Image
              source={require("../../../../assets/images/Monstera.jpg")}
              style={styles.img}
            />

            <View style={styles.moistureInfo}>
              <View style={styles.moistureHeader}>
                <Ionicons name="water" size={20} color="#00FFF0" />
                <Text style={[styles.title, { color: colors.text }]}>
                  Soil Moisture
                </Text>
              </View>

              <Text style={[styles.percentage, { color: colors.primary }]}>
                {plant?.moisturePercentage}%
              </Text>

              <ProgressBar percentage={plant?.moisturePercentage ?? 0} />

              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      statusColors[plant?.status ?? "default"].backgroundColor,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: statusColors[plant?.status ?? "default"].color },
                  ]}
                >
                  {plant?.status}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Bottom section */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            backgroundColor: colors.card,
            borderRadius: 20,
            padding: 10,
          }}
        >
          {plant?.updated_at === null ? (
            <View
              style={{ flexDirection: "row", gap: 5, alignItems: "center" }}
            >
              <Ionicons name="hourglass-outline" size={23} color={"#fff"} />
              <Text
                style={{
                  color: LightColors.text,
                  fontSize: 16,
                  fontWeight: 600,
                }}
              >
                No readings yet
              </Text>
            </View>
          ) : (
            <>
              <BottomPlantDetails plant={plant} text="Last update" />

              <View
                style={{
                  width: 1,
                  height: "100%",
                  backgroundColor: colors.subText,
                }}
              />

              <BottomPlantDetails plant={plant} text="Last watered" />
            </>
          )}
        </View>

        {/* Scan button section */}

        <View>
          <Text
            style={{
              color: colors.text,
              fontSize: 16,
              fontWeight: 600,
              marginBottom: 10,
            }}
          >
            Scan the plant
          </Text>
          <Pressable
            style={{
              backgroundColor:
                deviceStatus === "online"
                  ? colors.primary
                  : colors.disabledBackground,
              paddingVertical: 10,
              borderRadius: 10,
              alignItems: "center",
            }}
            onPress={handleScanPress}
            // disabled={deviceStatus !== "online"}
          >
            <Text
              style={{
                color:
                  deviceStatus === "online"
                    ? colors.background
                    : colors.mutedText,
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              Scan Now
            </Text>
          </Pressable>

          <LoadingModal visible={isLoading} message={messages} />
        </View>
      </View>
    </View>
  );
};

export default PlantDetails;

const styles = StyleSheet.create({
  img: {
    width: 160,
    height: 160,
    borderRadius: 14,
  },
  moistureInfo: {
    flex: 1,
    justifyContent: "space-between",
    gap: 8,
  },
  moistureHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: 600,
  },
  percentage: {
    fontSize: 40,
    fontWeight: 600,
  },
  statusBadge: {
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 600,
  },
});
