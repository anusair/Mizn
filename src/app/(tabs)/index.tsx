import ToastMessage from "@/components/ToastMessage";
import Header from "@/features/home/components/Header";
import StatusCards from "@/features/home/components/StatusCards";
import Plants from "@/features/plants/components/Plants";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/useToast";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const { toast } = useToast();
  const { colors, isDark, setThemePreference } = useTheme();

  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: 110 + insets.bottom,
        }}
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
          <Header />
          <StatusCards />
          <Plants />
        </View>
      </ScrollView>

      <ToastMessage
        visible={toast.visible}
        status={toast.type}
        message={toast.message}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },
  screen: {
    flex: 1,
    backgroundColor: "#F7F9F5",
  },
  heroWrapper: {
    // marginHorizontal: 20,
    marginTop: -150,
    zIndex: 10,
  },
});
