import { Plant } from "@/features/plants/types/Plant";
import { useTheme } from "@/hooks/useTheme";
import { getTimeDifference } from "@/utils/date";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Text, View } from "react-native";

type BottomPlantDetailsType = {
  plant: Plant | null;
  text: string;
};

const BottomPlantDetails = ({ plant, text }: BottomPlantDetailsType) => {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
      <Ionicons name="thermometer-outline" size={36} color={colors.subText} />
      <View>
        <Text
          style={{
            color: colors.text,
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          {text}
        </Text>
        <Text style={{ color: colors.subText }}>
          {getTimeDifference(plant?.updated_at ?? "")}
        </Text>
      </View>
    </View>
  );
};

export default BottomPlantDetails;
