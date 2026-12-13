import { useTheme } from "@/hooks/useTheme";
import { View } from "react-native";

const Divider = () => {
  const { colors } = useTheme();
  return (
    <View
      style={{
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 15,
      }}
    />
  );
};

export default Divider;
