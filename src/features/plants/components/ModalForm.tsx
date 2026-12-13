import api from "@/api/axios";
import { usePlants } from "@/features/plants/hooks/usePlants";
import { useTheme } from "@/hooks/useTheme";
import { useToast } from "@/hooks/useToast";
import Ionicons from "@react-native-vector-icons/ionicons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const ModalForm = ({ handleCloseModal }: { handleCloseModal: () => void }) => {
  const [name, setName] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [image, setImage] = useState<string | null>(null);

  const { showToast } = useToast();
  const { plants, setPlants } = usePlants();
  const { colors } = useTheme();

  const pickImage = () => {
    const result = ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      console.log(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (name === "") {
      console.log("name should't be empty!");
      // a toast meassage should appears and the border color should be red
      return;
    }
    try {
      const plant = await api.post("/plants", {
        name,
        location,
      });

      showToast("Plant added successfully!", "success");
      // close the modal
      handleCloseModal();

      setPlants((prev) => [...prev, plant.data.data]);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputsWrapper}>
        <Pressable
          style={[
            styles.uploadButton,
            { backgroundColor: colors.background, borderColor: colors.primary },
          ]}
          onPress={pickImage}
        >
          <Ionicons
            name="cloud-upload-outline"
            size={28}
            color={colors.primary}
          />
          <Text style={[styles.uploadText, { color: colors.primary }]}>
            Upload plant image
          </Text>
          <Text style={[styles.uploadSubText, { color: colors.subText }]}>
            Tap to browse your gallery
          </Text>
        </Pressable>
        <TextInput
          placeholder="Plant name"
          placeholderTextColor={colors.mutedText}
          value={name}
          onChangeText={setName}
          style={[
            styles.textInput,
            { color: colors.text, borderColor: colors.primary },
          ]}
        />
        <TextInput
          placeholder="Plant location"
          placeholderTextColor={colors.mutedText}
          value={location}
          onChangeText={setLocation}
          style={[
            styles.textInput,
            { color: colors.text, borderColor: colors.primary },
          ]}
        />
      </View>

      <Pressable style={[styles.submitForm, { backgroundColor: colors.primary}]} onPress={handleSubmit}>
        <Text style={{ color: colors.background , fontWeight: 500 }}>Add</Text>
      </Pressable>
    </View>
  );
};

export default ModalForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  submitForm: {
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 16,
  },
  inputsWrapper: {
    flex: 1,
    justifyContent: "center",
    gap: 20,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 5,
  },

  uploadButton: {
    width: "100%",
    height: 150,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  uploadText: {
    fontSize: 15,
    fontWeight: "600",
  },

  uploadSubText: {
    fontSize: 12,
  },
});
