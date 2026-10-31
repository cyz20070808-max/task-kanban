<script setup>
import { ref } from "vue";
import TaskCard from "./TaskCard.vue";
import EmptyState from "./EmptyState.vue";

const props = defineProps({
  column: {
    type: Object,
    required: true,
  },
  taskList: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["move", "toggle", "remove", "add"]);

const isOver = ref(false);
let dragDepth = 0;

function onDragEnter() {
  dragDepth += 1;
  isOver.value = true;
}

function onDragLeave(event) {
  dragDepth = Math.max(dragDepth - 1, 0);
  if (dragDepth === 0 || !event.currentTarget?.contains(event.relatedTarget)) {
    isOver.value = false;
    dragDepth = 0;
  }
}

function onDragOver(event) {
  if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
  isOver.value = true;
}

function onDrop(event) {
  isOver.value = false;
  dragDepth = 0;
  const taskId = event.dataTransfer?.getData("text/plain");
  if (!taskId) return;
  const cards = [
    ...(event.currentTarget?.querySelectorAll("[data-task-id]") ?? []),
  ];
  let index = cards.length;
  for (let i = 0; i < cards.length; i += 1) {
    const rect = cards[i].getBoundingClientRect();
    const middle = rect.top + rect.height / 2;
    if (event.clientY < middle) {
      index = i;
      break;
    }
  }
  emit("move", taskId, props.column.id, index);
}
</script>

<template>
  <section
    class="kanban-column"
    :class="{ 'is-over': isOver }"
    :data-column-id="column.id"
    :style="{ '--column-color': column.color }"
    @dragenter.prevent="onDragEnter"
    @dragleave="onDragLeave"
    @dragover.prevent="onDragOver"
    @drop.prevent="onDrop"
  >
    <header class="column-head">
      <span class="column-dot" />
      <h2 class="column-title">{{ column.icon }} {{ column.title }}</h2>
      <span class="column-count">{{ taskList.length }}</span>
      <button
        class="column-add"
        type="button"
        aria-label="在此列新增任务"
        @click="emit('add', column.id)"
      >
        ＋
      </button>
    </header>

    <div class="column-body">
      <div v-if="taskList.length" class="column-tasks">
        <TaskCard
          v-for="task in taskList"
          :key="task.id"
          :task="task"
          @toggle="(id, flag) => emit('toggle', id, flag)"
          @remove="(id) => emit('remove', id)"
        />
      </div>
      <EmptyState
        v-else
        :icon="isOver ? '🎯' : '🌱'"
        :title="isOver ? '松手放到这里' : '这一列还是空的'"
        :hint="
          isOver
            ? '任务会移动到「' + column.title + '」'
            : '新增任务，或把卡片拖进来'
        "
        action-text="新增任务"
        action-icon="＋"
        @action="emit('add', column.id)"
      />
    </div>
  </section>
</template>

<style scoped>
.kanban-column {
  display: flex;
  flex-direction: column;
  background: var(--color-column-bg);
  border: 1px solid transparent;
  border-radius: var(--radius-lg);
  min-height: 320px;
  transition:
    background var(--transition-base),
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

.kanban-column.is-over {
  background: var(--color-column-hover);
  border-color: var(--column-color);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--column-color) 18%, transparent);
}

.column-head {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-4) var(--space-3);
  position: sticky;
  top: 0;
  border-bottom: 1px solid
    color-mix(in srgb, var(--color-border) 65%, transparent);
}

.column-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--column-color);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--column-color) 18%, transparent);
}

.column-title {
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.2px;
}

.column-count {
  min-width: 24px;
  padding: 1px 8px;
  border-radius: var(--radius-full);
  font-size: 11.5px;
  font-weight: 700;
  text-align: center;
  color: var(--column-color);
  background: color-mix(in srgb, var(--column-color) 14%, transparent);
}

.column-add {
  margin-left: auto;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  font-size: 16px;
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  transition:
    background var(--transition-base),
    color var(--transition-base);
}

.column-add:hover {
  color: var(--column-color);
  background: var(--color-surface);
}

.column-body {
  flex: 1;
  padding: var(--space-3) var(--space-3) var(--space-4);
}

.column-tasks {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

@media (max-width: 960px) {
  .kanban-column {
    min-height: 200px;
  }
}
</style>
