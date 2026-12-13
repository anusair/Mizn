import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";

import { DarkColors, LightColors } from "@/constants/colors";
import { createContext, useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

type ThemeContextType = {
  preference: Theme;
  colors: typeof LightColors;
  isDark: boolean;
  isThemeLoaded: boolean;
  setThemePreference: (theme: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemColorScheme = useColorScheme();
  const [preference, setPreference] = useState<Theme>("system");
  const [isThemeLoaded, setIsThemeLoaded] = useState<boolean>(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme");

        if (
          savedTheme === "light" ||
          savedTheme === "dark" ||
          savedTheme === "system"
        ) {
          setPreference(savedTheme);
        }
      } catch (error) {
        console.log("Error loading theme:", error);
      } finally {
        setIsThemeLoaded(true);
      }
    };

    loadTheme();
  }, []);

  const setThemePreference = async (theme: Theme) => {
    setPreference(theme);

    try {
      await AsyncStorage.setItem("theme", theme);
    } catch (error) {
      console.log("Error saving theme:", error);
    }
  };

  const activeTheme =
    preference === "system" ? systemColorScheme ?? "light" : preference;

  const isDark = activeTheme === "dark";

  const colors = isDark ? DarkColors : LightColors;

  return (
    <ThemeContext.Provider
      value={{
        preference,
        colors,
        isDark,
        isThemeLoaded,
        setThemePreference,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
