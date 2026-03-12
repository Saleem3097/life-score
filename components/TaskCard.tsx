import { StyleSheet } from "react-native";
import { Card, Text, Checkbox } from "react-native-paper";
import { useState, useEffect } from "react";
import { completeTask, isTaskCompleted } from "../database/db";
import { getPeriodKey } from "../utils/dateUtils";

type Props = {
  taskId: number;
  title: string;
  category: string;
  frequency: string;
  points: number;
};

export default function TaskCard({
  taskId,
  title,
  category,
  frequency,
  points,
}: Props) {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const periodKey = getPeriodKey(frequency);
    const completed = isTaskCompleted(taskId, periodKey);

    if (completed) {
      setChecked(true);
    }
  }, []);

  const handleComplete = () => {
    const periodKey = getPeriodKey(frequency);

    const alreadyCompleted = isTaskCompleted(taskId, periodKey);

    if (alreadyCompleted) return;

    completeTask(taskId, new Date().toISOString(), periodKey);

    setChecked(true);
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.details}>
          {category} | {frequency} | {points} pts
        </Text>
      </Card.Content>

      <Card.Actions style={styles.actions}>
        <Checkbox
          status={checked ? "checked" : "unchecked"}
          onPress={handleComplete}
        />
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  details: {
    marginTop: 4,
    color: "gray",
  },

  actions: {
    justifyContent: "flex-end",
  },
});
