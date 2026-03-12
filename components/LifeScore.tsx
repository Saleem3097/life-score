import { View, Text, StyleSheet } from "react-native";
import { useState, useCallback } from "react";
import { Card, Button } from "react-native-paper";
import { router, useFocusEffect } from "expo-router";
import Svg, { Circle } from "react-native-svg";

import { getScore, getLifeStats } from "../database/db";

export default function LifeScore() {
  const [score, setScore] = useState(0);

  const [stats, setStats] = useState({
    completedTasks: 0,
    totalTasks: 0,
    earnedPoints: 0,
    totalPoints: 0,
  });

  const loadDashboard = () => {
    const value = getScore();
    setScore(value);

    const lifeStats = getLifeStats();
    setStats(lifeStats);
  };

  useFocusEffect(
    useCallback(() => {
      loadDashboard();
    }, []),
  );

  /* Progress ring math */

  const size = 160;
  const strokeWidth = 14;

  const radius = (size - strokeWidth) / 2;

  const circumference = 2 * Math.PI * radius;

  const progress = circumference - (circumference * score) / 100;

  return (
    <Card style={styles.scoreCard}>
      <Card.Content style={styles.center}>
        <Text style={styles.title}>LifeScore</Text>

        {/* Progress Ring */}

        <View style={styles.ringContainer}>
          <Svg width={size} height={size}>
            {/* Background circle */}

            <Circle
              stroke="#e6e6e6"
              fill="none"
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
            />

            {/* Progress circle */}

            <Circle
              stroke="#4CAF50"
              fill="none"
              cx={size / 2}
              cy={size / 2}
              r={radius}
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              strokeDashoffset={progress}
              strokeLinecap="round"
              rotation="-90"
              origin={`${size / 2}, ${size / 2}`}
            />
          </Svg>

          {/* Percentage inside ring */}

          <View style={styles.scoreOverlay}>
            <Text style={styles.score}>{score}%</Text>
          </View>
        </View>

        {/* Stats */}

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
            <Text style={styles.statLabel}>Earned</Text>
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
  );
}

const styles = StyleSheet.create({
  scoreCard: {
    flex: 1,
    justifyContent: "center",
    borderRadius: 18,
  },

  center: {
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },

  ringContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 15,
  },

  scoreOverlay: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },

  score: {
    fontSize: 34,
    fontWeight: "bold",
  },

  statsRow: {
    flexDirection: "row",
    marginTop: 14,
  },

  statBox: {
    flex: 1,
    alignItems: "center",
  },

  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
  },

  statLabel: {
    color: "gray",
  },
});
