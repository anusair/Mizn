import { useTheme } from "@/hooks/useTheme";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";

const ProgressBar = ({ percentage }: { percentage: number }) => {
  const { colors } = useTheme();
  const animatedWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const time = setTimeout(() => {
      Animated.timing(animatedWidth, {
        toValue: Math.max(0, Math.min(percentage, 100)),
        duration: 1000,
        useNativeDriver: false,
      }).start();
    }, 800);

    return () => clearTimeout(time);
  }, [percentage]);

  return (
    <View style={styles.progressBar}>
      <Animated.View
        style={[
          styles.progress,
          {
            width: animatedWidth.interpolate({
              inputRange: [0, 100],
              outputRange: ["0%", "100%"],
            }),
            backgroundColor: colors.primary,
          },
        ]}
      ></Animated.View>
    </View>
  );
};

export default ProgressBar;

const styles = StyleSheet.create({
  progressBar: {
    width: "100%",
    height: 12,
    backgroundColor: "#DDE3DF",
    borderRadius: 20,
    overflow: "hidden",
  },
  progress: {
    height: "100%",
    borderRadius: 20,
  },
});
