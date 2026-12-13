import { Plant } from "@/features/plants/types/Plant";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/useToast";
import Ionicons from "@react-native-vector-icons/ionicons";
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
import PlantDetails from "./PlantDetails";

type PlantDetailsModalType = {
  visible: boolean;
  plant: Plant | null;
  onClose: () => void;
  onPlantUpdate: (updatePlant: Plant) => void;
};

const PlantDetailsModal = ({
  visible,
  plant,
  onClose,
  onPlantUpdate,
}: PlantDetailsModalType) => {
  const insets = useSafeAreaInsets();

  const translateY = useRef(new Animated.Value(500)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  const { toast } = useToast();
  const { colors } = useTheme();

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
      onRequestClose={handleCloseModal}
      onShow={handleOpenModal}
      statusBarTranslucent={true}
      navigationBarTranslucent={true}
    >
      <Animated.View
        style={[
          styles.overlay,
          {
            paddingTop: insets.top,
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
            <Text
              style={{ fontSize: 23, fontWeight: 600, color: colors.primary }}
            >
              {plant?.name}
            </Text>
            <Pressable
              style={[styles.closeButton, { backgroundColor: colors.primary }]}
              onPress={handleCloseModal}
            >
              <Ionicons name="close" size={24} color={colors.background} />
            </Pressable>
          </View>

          <PlantDetails plant={plant} onPlantUpdate={onPlantUpdate} />
        </Animated.View>
        <ToastMessage
          visible={toast.visible}
          status={toast.type}
          message={toast.message}
        />
      </Animated.View>
    </Modal>
  );
};

export default PlantDetailsModal;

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
    backgroundColor: "#2D6A4F",
    justifyContent: "center",
    alignItems: "center",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    // marginBottom: "100"
  },
});
