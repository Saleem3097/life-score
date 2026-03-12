import { View, Text, StyleSheet, Modal, Pressable } from "react-native";
import { useState, useEffect, useCallback } from "react";
import { router, useFocusEffect } from "expo-router";
import { Card, Button, IconButton, Checkbox } from "react-native-paper";

import DailyTodo from "../components/DailyTodo";
import ResolutionButton from "../components/ResolutionButton";

import {
  getDailyTodos,
  DailyTodoRow,
  getScore,
  getLifeStats,
} from "../database/db";

export default function Dashboard() {
  const [score, setScore] = useState(0);

  const [stats, setStats] = useState({
    completedTasks: 0,
    totalTasks: 0,
    earnedPoints: 0,
    totalPoints: 0,
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [previewTodos, setPreviewTodos] = useState<DailyTodoRow[]>([]);

  const loadPreview = () => {
    const data = getDailyTodos();
    setPreviewTodos(data);
  };

  const loadDashboard = () => {
    const value = getScore();
    setScore(value);

    const lifeStats = getLifeStats();
    setStats(lifeStats);
  };

  useEffect(() => {
    loadPreview();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
      loadPreview();
    }, []),
  );

  return (
    <View style={styles.container}>
      {/* Centered Content */}

      <View style={styles.contentWrapper}>
        {/* LifeScore Card */}

        <Card style={styles.card}>
          <Card.Content style={styles.center}>
            <Text style={styles.title}>LifeScore</Text>

            <Text style={styles.score}>{score}%</Text>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{stats.completedTasks}</Text>
                <Text style={styles.statLabel}>Completed</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{stats.totalTasks}</Text>
                <Text style={styles.statLabel}>Total Tasks</Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{stats.earnedPoints}</Text>
                <Text style={styles.statLabel}>Earned Points</Text>
              </View>

              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{stats.totalPoints}</Text>
                <Text style={styles.statLabel}>Total Points</Text>
              </View>
            </View>

            <Button
              mode="contained"
              style={{ marginTop: 20 }}
              onPress={() => router.push("/tasks")}
            >
              View Tasks
            </Button>
          </Card.Content>
        </Card>

        {/* Daily Todo Card */}

        <Pressable onPress={() => setModalVisible(true)}>
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.todoTitle}>Daily Todo</Text>

              {previewTodos.length === 0 && (
                <Text style={styles.todoHint}>No tasks. Swipe up to add.</Text>
              )}

              {previewTodos.slice(0, 2).map((task) => (
                <View key={task.id} style={styles.taskRow}>
                  <Checkbox status={task.completed ? "checked" : "unchecked"} />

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

              {previewTodos.length > 2 && (
                <Text style={styles.todoHint}>
                  Swipe up to add or complete tasks
                </Text>
              )}
            </Card.Content>
          </Card>
        </Pressable>
      </View>

      {/* Daily Todo Modal */}

      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => {
          setModalVisible(false);
          loadPreview();
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.sheetTitle}>Daily Todo</Text>

            <IconButton
              icon="close"
              onPress={() => {
                setModalVisible(false);
                loadPreview();
              }}
            />
          </View>

          <DailyTodo />
        </View>
      </Modal>

      {/* Bottom Resolution Button */}

      <ResolutionButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
    paddingHorizontal: 20,
    paddingBottom: 90,
  },

  contentWrapper: {
    flex: 1,
    justifyContent: "center",
  },

  card: {
    borderRadius: 18,
    marginBottom: 20,
  },

  center: {
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
  },

  score: {
    fontSize: 60,
    marginTop: 10,
  },

  statsRow: {
    flexDirection: "row",
    marginTop: 15,
  },

  statBox: {
    flex: 1,
    alignItems: "center",
  },

  statNumber: {
    fontSize: 20,
    fontWeight: "bold",
  },

  statLabel: {
    color: "gray",
  },

  todoTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  todoHint: {
    color: "gray",
    marginTop: 8,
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

  modalContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sheetTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
});
