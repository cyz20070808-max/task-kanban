import { computed, reactive, watch } from "vue";
import { createTaskId, loadState, saveState } from "../utils/storage.js";

const VALID_FLAGS = ["starred", "urgent"];

export const DEFAULT_COLUMNS = [
  { id: "todo", title: "待办", color: "#6366f1", icon: "📋" },
  { id: "doing", title: "进行中", color: "#f59e0b", icon: "⚡" },
  { id: "done", title: "已完成", color: "#10b981", icon: "✅" },
];

function createInitialState() {
  return {
    columns: DEFAULT_COLUMNS.map((column) => ({ ...column })),
    tasks: [],
  };
}

const state = reactive(loadState() ?? createInitialState());

let watching = false;

function persist() {
  saveState({ columns: state.columns, tasks: state.tasks });
}

export function useKanban() {
  if (!watching) {
    watching = true;
    watch(state, persist, { deep: true });
  }

  const tasksByColumn = (columnId) =>
    state.tasks.filter((task) => task.columnId === columnId);

  const stats = computed(() => ({
    total: state.tasks.length,
    todo: tasksByColumn("todo").length,
    doing: tasksByColumn("doing").length,
    done: tasksByColumn("done").length,
  }));

  const categories = computed(() => {
    const seen = new Set();
    state.tasks.forEach((task) => {
      const category = (task.category || "").trim();
      if (category) seen.add(category);
    });
    return [...seen];
  });

  function addTask(payload = {}) {
    const title = (payload.title || "").trim();
    if (!title) return null;
    const columnId = state.columns.some(
      (column) => column.id === payload.columnId,
    )
      ? payload.columnId
      : "todo";
    const task = {
      id: createTaskId(),
      title,
      description: (payload.description || "").trim(),
      category: (payload.category || "").trim(),
      columnId,
      starred: Boolean(payload.starred),
      urgent: Boolean(payload.urgent),
      createdAt: Date.now(),
    };
    state.tasks.push(task);
    return task;
  }

  function removeTask(id) {
    const index = state.tasks.findIndex((task) => task.id === id);
    if (index === -1) return false;
    state.tasks.splice(index, 1);
    return true;
  }

  function toggleFlag(id, flag) {
    const task = state.tasks.find((item) => item.id === id);
    if (!task || !VALID_FLAGS.includes(flag)) return null;
    task[flag] = !task[flag];
    return task[flag];
  }

  function moveTask(taskId, columnId, index = -1) {
    const task = state.tasks.find((item) => item.id === taskId);
    if (!task || !state.columns.some((column) => column.id === columnId))
      return false;
    const currentIndex = state.tasks.indexOf(task);
    state.tasks.splice(currentIndex, 1);
    task.columnId = columnId;
    const siblings = state.tasks.filter((item) => item.columnId === columnId);
    let insertAt = state.tasks.length;
    if (index >= 0 && index < siblings.length) {
      insertAt = state.tasks.indexOf(siblings[index]);
    } else if (siblings.length > 0) {
      insertAt = state.tasks.indexOf(siblings[siblings.length - 1]) + 1;
    }
    state.tasks.splice(insertAt, 0, task);
    return true;
  }

  function resetBoard() {
    state.tasks.splice(0, state.tasks.length);
  }

  return {
    columns: computed(() => state.columns),
    tasks: computed(() => state.tasks),
    stats,
    categories,
    tasksByColumn,
    addTask,
    removeTask,
    toggleFlag,
    moveTask,
    resetBoard,
  };
}
