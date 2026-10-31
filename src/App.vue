<script setup>
import { onMounted, ref } from "vue";
import NavBar from "./components/NavBar.vue";
import KanbanColumn from "./components/KanbanColumn.vue";
import AddTaskModal from "./components/AddTaskModal.vue";
import FunToast from "./components/FunToast.vue";
import Celebration from "./components/Celebration.vue";
import { useKanban } from "./composables/useKanban.js";
import { useToast } from "./composables/useToast.ts";
import { useTheme } from "./composables/useTheme.ts";
import { getRandomToast } from "./config/toastMessages.ts";

const {
  columns,
  tasks,
  stats,
  categories,
  tasksByColumn,
  addTask,
  removeTask,
  toggleFlag,
  moveTask,
  resetBoard,
} = useKanban();
const { show } = useToast();
const { initTheme } = useTheme();

const showModal = ref(false);
const defaultColumn = ref("todo");
const celebrationVisible = ref(false);
const celebrationEffect = ref("confetti");
const effects = ["confetti", "stars", "hearts"];

onMounted(initTheme);

function openModal(columnId = "todo") {
  defaultColumn.value = columnId;
  showModal.value = true;
}

function handleSubmit(payload) {
  const task = addTask(payload);
  if (!task) return;
  showModal.value = false;
  show(getRandomToast("add"), "success");
}

function handleMove(taskId, columnId, index) {
  const task = tasks.value.find((item) => item.id === taskId);
  const wasDone = task?.columnId === "done";
  if (!moveTask(taskId, columnId, index)) return;
  if (columnId === "done" && !wasDone) {
    celebrationEffect.value =
      effects[Math.floor(Math.random() * effects.length)];
    celebrationVisible.value = true;
    show(getRandomToast("move"), "success");
  } else {
    show(getRandomToast("move"), "info");
  }
}

function handleToggle(id, flag) {
  const next = toggleFlag(id, flag);
  if (next === null) return;
  const action =
    flag === "starred"
      ? next
        ? "star"
        : "unstar"
      : next
        ? "urgent"
        : "unurgent";
  show(getRandomToast(action), next && flag === "urgent" ? "error" : "info");
}

function handleRemove(id) {
  if (!removeTask(id)) return;
  show(getRandomToast("remove"), "info");
}

function handleReset() {
  resetBoard();
  show(getRandomToast("reset"), "success");
}

function handleCelebrationComplete() {
  celebrationVisible.value = false;
}
</script>

<template>
  <div class="app-shell">
    <NavBar :tasks="tasks" @add-task="openModal('todo')" @reset="handleReset" />

    <main class="kanban-board">
      <KanbanColumn
        v-for="column in columns"
        :key="column.id"
        :column="column"
        :task-list="tasksByColumn(column.id)"
        @move="handleMove"
        @toggle="handleToggle"
        @remove="handleRemove"
        @add="openModal"
      />
    </main>

    <footer class="app-footer">
      <span>任务数据自动保存在浏览器 localStorage</span>
      <span>把任务拖进「已完成」会有小惊喜 🎉</span>
    </footer>

    <AddTaskModal
      v-if="showModal"
      :columns="columns"
      :existing-categories="categories"
      :default-column-id="defaultColumn"
      @submit="handleSubmit"
      @close="showModal = false"
    />

    <FunToast />

    <Celebration
      :visible="celebrationVisible"
      :effect="celebrationEffect"
      @complete="handleCelebrationComplete"
    />
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  padding: 0 var(--space-6) var(--space-6);
  max-width: 1500px;
  margin: 0 auto;
}

.kanban-board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-5);
  align-items: start;
  flex: 1;
  padding-top: var(--space-2);
}

.app-footer {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
  padding: var(--space-5) var(--space-2) 0;
  color: var(--color-text-muted);
  font-size: 12.5px;
}

@media (max-width: 960px) {
  .app-shell {
    padding: 0 var(--space-4) var(--space-4);
  }

  .kanban-board {
    grid-template-columns: 1fr;
    gap: var(--space-4);
  }
}
</style>
