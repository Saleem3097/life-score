import { View, Text, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import { TextInput, Button, Checkbox } from "react-native-paper";

import {
  getDailyTodos,
  insertDailyTodo,
  toggleDailyTodo,
  DailyTodoRow,
} from "../database/db";

export default function DailyTodo() {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState<DailyTodoRow[]>([]);

  const loadTodos = () => {
    const data = getDailyTodos();
    setTasks(data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTask = () => {
    if (!taskText.trim()) return;

    insertDailyTodo(taskText);

    loadTodos();

    setTaskText("");
  };

  const toggleTask = (task: DailyTodoRow) => {
    const newValue = task.completed ? 0 : 1;

    toggleDailyTodo(task.id, newValue);

    loadTodos();
  };

  return (
    <View>
      <View style={styles.inputRow}>
        <TextInput
          mode="outlined"
          placeholder="Add new task..."
          value={taskText}
          onChangeText={setTaskText}
          style={{ flex: 1 }}
        />

        <Button onPress={addTask}>Add</Button>
      </View>

      {tasks.map((task) => (
        <View key={task.id} style={styles.taskRow}>
          <Checkbox
            status={task.completed ? "checked" : "unchecked"}
            onPress={() => toggleTask(task)}
          />

          <Text
            style={[
              styles.taskText,
              task.completed === 1 && styles.completedTask,
            ]}
          >
            {task.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 15,
    alignItems: "center",
    gap: 10,
  },

  taskRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  taskText: {
    fontSize: 16,
  },

  completedTask: {
    textDecorationLine: "line-through",
    color: "gray",
  },
});
