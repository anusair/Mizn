import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

type ToastMessageProps = {
  message: string;
  status: "success" | "error" | "warning";
  visible: boolean;
};

const ToastMessage = ({ message, status, visible }: ToastMessageProps) => {
  // default values
  const translateY = useRef(new Animated.Value(-50)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -50,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const icon =
    status === "success"
      ? "checkmark-circle"
      : status === "error"
      ? "close-circle"
      : "alert-circle";

  const colors = {
    success: {
      background: "#E8F5EE",
      icon: "#2D6A4F",
      text: "#1B4332",
    },
    error: {
      background: "#FDECEC",
      icon: "#DC2626",
      text: "#991B1B",
    },
    warning: {
      background: "#FFF7E6",
      icon: "#D97706",
      text: "#92400E",
    },
  };

  const theme = colors[status];

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          opacity,
          transform: [{ translateY }],
        },
      ]}
    >
      <View style={styles.wrapper}>
        <Ionicons name={icon} size={18} color={theme.icon} />
        <Text style={[styles.text, { color: theme.text }]}>{message}</Text>
      </View>
    </Animated.View>
  );
};

export default ToastMessage;

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 60,
    zIndex: 1000,
    elevation: 10,
    width: "90%",
    alignSelf: "center",
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 14,
    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.08)",
    transform: "translateY(0)",
  },
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  text: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
  },
});
