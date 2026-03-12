import { View, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import TaskCard from "../components/TaskCard";
import { getTasks } from "../database/db";

type Task = {
  id: number;
  title: string;
  category: string;
  frequency: string;
  points: number;
};

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTasks = () => {
    const data = getTasks() as Task[];
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <View style={styles.container}>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          taskId={task.id}
          title={task.title}
          category={task.category}
          frequency={task.frequency}
          points={task.points}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});
