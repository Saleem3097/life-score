import { View, StyleSheet } from "react-native";
import { TextInput, Button, Menu } from "react-native-paper";
import { useState } from "react";
import { router } from "expo-router";
import { insertTask } from "../database/db";

export default function AddTask() {
  const [taskName, setTaskName] = useState("");
  const [points, setPoints] = useState("");

  const [category, setCategory] = useState("");
  const [categoryMenuVisible, setCategoryMenuVisible] = useState(false);

  const [frequency, setFrequency] = useState("");
  const [frequencyMenuVisible, setFrequencyMenuVisible] = useState(false);

  const handleSave = () => {
    if (!taskName || !category || !frequency || !points) return;

    insertTask(taskName, category, frequency, Number(points));

    router.replace("/tasks");
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Task Name"
        value={taskName}
        onChangeText={setTaskName}
        style={styles.input}
        mode="outlined"
      />

      <Menu
        visible={categoryMenuVisible}
        onDismiss={() => setCategoryMenuVisible(false)}
        anchor={
          <TextInput
            label="Category"
            value={category}
            style={styles.input}
            mode="outlined"
            right={<TextInput.Icon icon="menu-down" />}
            onFocus={() => setCategoryMenuVisible(true)}
          />
        }
      >
        <Menu.Item
          onPress={() => {
            setCategory("Health");
            setCategoryMenuVisible(false);
          }}
          title="Health"
        />
        <Menu.Item
          onPress={() => {
            setCategory("Finance");
            setCategoryMenuVisible(false);
          }}
          title="Finance"
        />
        <Menu.Item
          onPress={() => {
            setCategory("Learning");
            setCategoryMenuVisible(false);
          }}
          title="Learning"
        />
        <Menu.Item
          onPress={() => {
            setCategory("Professional");
            setCategoryMenuVisible(false);
          }}
          title="Professional"
        />
        <Menu.Item
          onPress={() => {
            setCategory("Personal");
            setCategoryMenuVisible(false);
          }}
          title="Personal"
        />
      </Menu>

      <Menu
        visible={frequencyMenuVisible}
        onDismiss={() => setFrequencyMenuVisible(false)}
        anchor={
          <TextInput
            label="Frequency"
            value={frequency}
            style={styles.input}
            mode="outlined"
            right={<TextInput.Icon icon="menu-down" />}
            onFocus={() => setFrequencyMenuVisible(true)}
          />
        }
      >
        <Menu.Item
          onPress={() => {
            setFrequency("Daily");
            setFrequencyMenuVisible(false);
          }}
          title="Daily"
        />
        <Menu.Item
          onPress={() => {
            setFrequency("Weekly");
            setFrequencyMenuVisible(false);
          }}
          title="Weekly"
        />
        <Menu.Item
          onPress={() => {
            setFrequency("Monthly");
            setFrequencyMenuVisible(false);
          }}
          title="Monthly"
        />
        <Menu.Item
          onPress={() => {
            setFrequency("Yearly");
            setFrequencyMenuVisible(false);
          }}
          title="Yearly"
        />
      </Menu>

      <TextInput
        label="Points"
        keyboardType="numeric"
        value={points}
        onChangeText={setPoints}
        style={styles.input}
        mode="outlined"
      />

      <Button mode="contained" style={styles.button} onPress={handleSave}>
        Save Task
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  input: {
    marginTop: 20,
  },

  button: {
    marginTop: 30,
  },
});
