import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/useToast";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useRef } from "react";
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import ToastMessage from "../../../components/ToastMessage";
import ModalForm from "./ModalForm";

type AddNewPlantModalProps = {
  visible: boolean;
  onClose: () => void;
  onSubmit: (plant: { name: string; location: string }) => void;
};

const AddNewPlantModal = ({
  visible,
  onClose,
  onSubmit,
}: AddNewPlantModalProps) => {
  const { toast } = useToast();
  const insets = useSafeAreaInsets();

  const { colors } = useTheme();

  const translateY = useRef(new Animated.Value(500)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const handleOpenModal = () => {
    translateY.setValue(800);
    opacity.setValue(0);

    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleCloseModal = () => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 800,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) onClose();
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      // onRequestClose={handleCloseModal}
      onShow={handleOpenModal}
      statusBarTranslucent={true}
      navigationBarTranslucent={true}
    >
      <Animated.View
        style={[
          styles.overlay,
          {
            paddingTop: insets.top,
            // paddingBottom: insets.bottom,
            opacity: opacity,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.container,
            { transform: [{ translateY }], backgroundColor: colors.background },
          ]}
        >
          <View style={styles.modalHeader}>
            <Text style={{ color: colors.text }}>Add a new plant</Text>
            <Pressable
              style={[styles.closeButton, { backgroundColor: colors.primary }]}
              onPress={handleCloseModal}
            >
              <Ionicons name="close" size={24} color={colors.background} />
            </Pressable>
          </View>

          <ModalForm handleCloseModal={handleCloseModal} />
        </Animated.View>

        <ToastMessage
          visible={toast.visible}
          message={toast.message}
          status={toast.type}
        />
      </Animated.View>
    </Modal>
  );
};

export default AddNewPlantModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  container: {
    width: "100%",
    height: "70%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: "100%",
    backgroundColor: "#2F8F5B",
    justifyContent: "center",
    alignItems: "center",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    // marginBottom: "100"
  },
});
