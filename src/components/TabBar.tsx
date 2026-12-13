import { useTheme } from "@/hooks/useTheme";
import Ionicons from "@react-native-vector-icons/ionicons";
import { useState } from "react";
import { LayoutChangeEvent, Pressable, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import TabBarButton from "./TabBarButton";
type TabBarProps = {
  state: any;
  descriptors: any;
  emitter: any;
  navigateToTab: (key: string) => void;
  onAddPlant: () => void;
};

const TabBar = ({
  state,
  descriptors,
  emitter,
  navigateToTab,
  onAddPlant,
}: TabBarProps) => {
  const { colors } = useTheme();

  const [dimensions, setDimensions] = useState({
    height: 20,
    width: 100,
  });

  const buttonWidth = dimensions.width / (state.routes.length + 1);

  const onTabbarLayout = (e: LayoutChangeEvent) => {
    setDimensions({
      height: e.nativeEvent.layout.height,
      width: e.nativeEvent.layout.width,
    });
  };

  const tabPositionX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: tabPositionX.value }],
    };
  });
  return (
    <View
      onLayout={onTabbarLayout}
      style={[styles.tabbar, { backgroundColor: colors.background }]}
    >
      <Animated.View
        style={[
          animatedStyle,
          {
            position: "absolute",
            left: 8,
            backgroundColor: colors.primary,
            borderRadius: 30,
            height: dimensions.height - 15,
            width: buttonWidth - 16,
          },
        ]}
      />
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const slotIndex = index < 1 ? index : index + 1;
          tabPositionX.value = withSpring(buttonWidth * slotIndex, {
            duration: 1000,
          });
          const event = emitter.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        };

        const onLongPress = () => {
          emitter.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <>
            <View style={{ flex: 1, alignItems: "center" }}>
              <TabBarButton
                key={route.name}
                onPress={onPress}
                onLongPress={onLongPress}
                isFocused={isFocused}
                routeName={route.name}
                // color={isFocused ? "#673ab7" : colors.subText}
                label={label}
              />
            </View>
            {index === 0 && (
              <View
                style={{
                  flex: 1,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Pressable
                  style={[
                    styles.addButton,
                    { backgroundColor: colors.primary },
                  ]}
                  onPress={onAddPlant}
                >
                  <Ionicons name="add" size={35} color={colors.background} />
                </Pressable>
              </View>
            )}
          </>
        );
      })}
    </View>
  );
};

export default TabBar;

const styles = StyleSheet.create({
  tabbar: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    height: 65,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 30,
    elevation: 5,
  },
  addButton: {
    width: 65,
    height: 65,
    borderRadius: "100%",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -35,
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
});
