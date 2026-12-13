import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import SettingsCard from "./SettingsCard";
import SettingsLayout from "./SettingsLayout";
import SettingsTitle from "./SettingsTitle";

const Appearance = () => {
  const { colors, isDark, setThemePreference, preference } = useTheme();

  return (
    <SettingsLayout>
      <SettingsTitle title="APPEARANCE" icon="leaf" />

      <SettingsCard>

          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Ionicons name="sunny" color={colors.primary} size={43} />
            <View>
              <Text
                style={{ color: colors.text, fontSize: 15, fontWeight: 600 }}
              >
                Theme
              </Text>
              <Text style={{ color: colors.subText }}>
                Choose your preferred theme
              </Text>
            </View>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              gap: 5,
              marginTop: 20,
            }}
          >
            <Pressable
              style={[
                styles.nestedCard,
                {
                  backgroundColor:
                    preference === "light" ? colors.primary : colors.nestedCard,
                },
              ]}
              onPress={() => {
                setThemePreference("light");
              }}
            >
              <Ionicons
                name="sunny"
                color={
                  preference === "light" ? colors.secondary : colors.mutedText
                }
                size={23}
              />
              <Text
                style={{
                  color:
                    preference === "light"
                      ? colors.secondary
                      : colors.mutedText,
                  fontWeight: 600,
                }}
              >
                Light
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.nestedCard,
                {
                  backgroundColor:
                    preference === "dark" ? colors.primary : colors.nestedCard,
                },
              ]}
              onPress={() => {
                setThemePreference("dark");
              }}
            >
              <Ionicons
                name="moon"
                color={
                  preference === "dark" ? colors.secondary : colors.mutedText
                }
                size={23}
              />
              <Text
                style={{
                  color:
                    preference === "dark" ? colors.secondary : colors.mutedText,
                  fontWeight: 600,
                }}
              >
                Dark
              </Text>
            </Pressable>
          </View>
      </SettingsCard>
    </SettingsLayout>
  );
};

export default Appearance;

const styles = StyleSheet.create({
  nestedCard: {
    backgroundColor: "#292F2B",
    flex: 1,
    borderRadius: 8,
    padding: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
});
