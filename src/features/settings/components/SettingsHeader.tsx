import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { StyleSheet, Text, View } from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

const SettingsHeader = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      <View style={styles.wrapper}>
        <View
          style={[styles.iconContainer, { backgroundColor: colors.primary }]}
        >
          <Ionicons
            name="settings-outline"
            color={colors.background}
            size={32}
          />
        </View>

        <View>
          <Text style={{ color: colors.text, fontSize: 34, fontWeight: "600" }}>
            Settings
          </Text>
          <Text style={{ color: colors.subText, fontSize: 16 }}>
            Customize your app experience.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default SettingsHeader;

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  content: {
    marginTop: 100,
    zIndex: 1,
  },

  subtitle: {
    color: "#D8F3DC",
    fontSize: 18,
    marginTop: 12,
  },
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  iconContainer: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
  },
});
