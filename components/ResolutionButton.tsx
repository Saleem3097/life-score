import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";

export default function ResolutionButton() {
  return (
    <View style={styles.wrapper}>
      <Pressable style={styles.button} onPress={() => router.push("/addTask")}>
        <MaterialIcons name="emoji-events" size={22} color="white" />

        <Text style={styles.text}>SET RESOLUTION</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 20,
  },

  button: {
    width: "70%", // aligns visually with cards
    height: 55,
    backgroundColor: "#6750A4", // same violet as View Tasks
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,

    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
