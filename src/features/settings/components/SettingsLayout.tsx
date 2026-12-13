import { ReactNode } from "react";
import { View } from "react-native";

const SettingsLayout = ({ children }: { children: ReactNode }) => {
  return <View style={{ gap: 8 }}>{children}</View>;
};

export default SettingsLayout;
