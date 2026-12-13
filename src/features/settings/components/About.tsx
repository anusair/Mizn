import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { View , Text } from "react-native";
import SettingsCard from "./SettingsCard";
import SettingsLayout from "./SettingsLayout";
import SettingsTitle from "./SettingsTitle";
import Divider from "@/components/Divider";

const About = () => {
  const { colors } = useTheme();
  return (
    <SettingsLayout>
      <SettingsTitle title="ABOUT" icon="information-circle" />

      <SettingsCard>
        <View>
          <View style={{ flexDirection: "row" , alignItems: "center", justifyContent: "space-between" , gap: 20}}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: colors.primary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="leaf" color={colors.background} size={20}/>
            </View>

            <Text style={{ color: colors.text , fontWeight: 600 , flex: 1}}>App Version</Text>
            <Text style={{ color: colors.subText}}>1.0.0</Text>
          </View>
          <Divider />
          <View style={{ flexDirection: "row" , alignItems: "center", justifyContent: "space-between" , gap: 20}}>
            <View
              style={{
                width: 26,
                height: 26,
                borderRadius: 13,
                borderWidth: 2,
                borderColor: colors.primary,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="information" color={colors.primary} size={16}/>
            </View>
            
            <Text style={{ color: colors.text , fontWeight: 600 , flex: 1}}>About Application</Text>
            <Ionicons name="chevron-forward" color={colors.subText} size={16}/>
          </View>
        </View>
      </SettingsCard>
    </SettingsLayout>
  );
};

export default About;
