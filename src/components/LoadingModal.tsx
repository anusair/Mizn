import { LightColors } from "@/constants/colors";
import { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  Modal,
  StyleSheet,
  View,
} from "react-native";

type LoadingModalProps = {
  visible: boolean;
  message: string;
};
const LoadingModal = ({ visible, message }: LoadingModalProps) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    opacity.setValue(0);
    translateY.setValue(20);

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [message]);
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ActivityIndicator size="large" color="#2D6A4F" />
          <Animated.Text
            style={[styles.message, { opacity, transform: [{ translateY }] }]}
          >
            {message}
          </Animated.Text>
        </View>
      </View>
    </Modal>
  );
};

export default LoadingModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    width: 240,
    height: 130,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 18,
    alignItems: "center",
    elevation: 8,
  },
  message: {
    marginTop: 18,
    fontSize: 15,
    color: LightColors.primary,
    textAlign: "center",
  },
});
