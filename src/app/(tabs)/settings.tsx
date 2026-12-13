import About from "@/features/settings/components/About";
import Appearance from "@/features/settings/components/Appearance";
import Device from "@/features/settings/components/Device";
import Notifications from "@/features/settings/components/Notifications";
import SettingsHeader from "@/features/settings/components/SettingsHeader";
import { useTheme } from "@/hooks/useTheme";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const settings = () => {
  const { colors } = useTheme();

  const insets = useSafeAreaInsets();
  return (
    <View style={[{ backgroundColor: colors.background, flex: 1 }]}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 110 + insets.bottom,
        }}
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={[styles.screen]}>
          <SettingsHeader />
          <Appearance />
          <Notifications />
          <Device />
          <About />
        </View>
      </ScrollView>
    </View>
  );
};

export default settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screen: {
    flex: 1,
    paddingHorizontal: 25,
    gap: 30
  },
});
