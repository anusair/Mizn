import { PlantsProvider } from "@/features/plants/contexts/PlantsContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ToastProvider } from "@/contexts/ToastContext";
import { DeviceProvider } from "@/features/devices/contexts/DeviceContext";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <PlantsProvider>
        <ToastProvider>
          <DeviceProvider>
            <SafeAreaProvider>
              <Stack screenOptions={{ headerShown: false }} />
            </SafeAreaProvider>
          </DeviceProvider>
        </ToastProvider>
      </PlantsProvider>
    </ThemeProvider>
  );
}
