import { Stack } from "expo-router";
import { PaperProvider } from "react-native-paper";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";
import { initDatabase } from "../database/db";

export default function RootLayout() {
  useEffect(() => {
    initDatabase();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider>
        <Stack screenOptions={{ headerTitleAlign: "center" }}>
          <Stack.Screen name="index" options={{ title: "Dashboard" }} />
          <Stack.Screen name="tasks" options={{ title: "Tasks" }} />
          <Stack.Screen name="addTask" options={{ title: "Add Task" }} />
        </Stack>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
