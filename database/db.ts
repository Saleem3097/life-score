import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("taskmanager.db");

/* ---------- Types ---------- */

type ScoreRow = {
  score: number | null;
};

type TotalRow = {
  total: number | null;
};

type CompletionRow = {
  id: number;
  task_id: number;
  completed_at: string;
  period_key: string;
};

export type TaskRow = {
  id: number;
  title: string;
  category: string;
  frequency: string;
  points: number;
};

export type DailyTodoRow = {
  id: number;
  text: string;
  completed: number;
  created_at: string;
};

/* ---------- Database Init ---------- */

export const initDatabase = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      category TEXT,
      frequency TEXT,
      points INTEGER
    );

    CREATE TABLE IF NOT EXISTS task_completions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER,
      completed_at TEXT,
      period_key TEXT
    );

    CREATE TABLE IF NOT EXISTS daily_todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT,
      completed INTEGER,
      created_at TEXT
    );
  `);
};

/* ---------- Insert Task ---------- */

export const insertTask = (
  title: string,
  category: string,
  frequency: string,
  points: number,
) => {
  db.runSync(
    "INSERT INTO tasks (title, category, frequency, points) VALUES (?, ?, ?, ?)",
    [title, category, frequency, points],
  );
};

/* ---------- Fetch Tasks ---------- */

export const getTasks = (): TaskRow[] => {
  return db.getAllSync("SELECT * FROM tasks") as TaskRow[];
};

/* ---------- Complete Task ---------- */

export const completeTask = (
  taskId: number,
  completedAt: string,
  periodKey: string,
) => {
  db.runSync(
    "INSERT INTO task_completions (task_id, completed_at, period_key) VALUES (?, ?, ?)",
    [taskId, completedAt, periodKey],
  );
};

/* ---------- Check Completion ---------- */

export const isTaskCompleted = (taskId: number, periodKey: string): boolean => {
  const result = db.getAllSync(
    "SELECT * FROM task_completions WHERE task_id = ? AND period_key = ?",
    [taskId, periodKey],
  ) as CompletionRow[];

  return result.length > 0;
};

/* ---------- LifeScore Calculation ---------- */

export const getScore = (): number => {
  const completed = db.getAllSync(`
    SELECT SUM(tasks.points) as score
    FROM task_completions
    JOIN tasks ON tasks.id = task_completions.task_id
  `) as ScoreRow[];

  const total = db.getAllSync(`
    SELECT SUM(points) as total
    FROM tasks
  `) as TotalRow[];

  const completedScore = completed[0]?.score ?? 0;
  const totalScore = total[0]?.total ?? 0;

  if (totalScore === 0) return 0;

  return Math.round((completedScore / totalScore) * 100);
};

/* ========================================================= */
/* ================= DAILY TODO SYSTEM ===================== */
/* ========================================================= */

/* ---------- Insert Daily Todo ---------- */

export const insertDailyTodo = (text: string) => {
  db.runSync(
    "INSERT INTO daily_todos (text, completed, created_at) VALUES (?, ?, ?)",
    [text, 0, new Date().toISOString()],
  );
};

/* ---------- Get Daily Todos ---------- */

export const getDailyTodos = (): DailyTodoRow[] => {
  return db.getAllSync(
    "SELECT * FROM daily_todos ORDER BY id DESC",
  ) as DailyTodoRow[];
};

/* ---------- Toggle Todo Completion ---------- */

export const toggleDailyTodo = (id: number, completed: number) => {
  db.runSync("UPDATE daily_todos SET completed = ? WHERE id = ?", [
    completed,
    id,
  ]);
};

/* ---------- Delete Todo ---------- */

export const deleteDailyTodo = (id: number) => {
  db.runSync("DELETE FROM daily_todos WHERE id = ?", [id]);
};

// for lifescore

export const getLifeStats = () => {
  const completedTasks = db.getAllSync(`
    SELECT COUNT(*) as count
    FROM task_completions
  `) as { count: number }[];

  const totalTasks = db.getAllSync(`
    SELECT COUNT(*) as count
    FROM tasks
  `) as { count: number }[];

  const earnedPoints = db.getAllSync(`
    SELECT SUM(tasks.points) as points
    FROM task_completions
    JOIN tasks ON tasks.id = task_completions.task_id
  `) as { points: number | null }[];

  const totalPoints = db.getAllSync(`
    SELECT SUM(points) as points
    FROM tasks
  `) as { points: number | null }[];

  return {
    completedTasks: completedTasks[0]?.count ?? 0,
    totalTasks: totalTasks[0]?.count ?? 0,
    earnedPoints: earnedPoints[0]?.points ?? 0,
    totalPoints: totalPoints[0]?.points ?? 0,
  };
};
