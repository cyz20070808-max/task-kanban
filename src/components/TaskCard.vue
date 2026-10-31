<script setup>
import { computed } from "vue";
import { formatRelativeTime } from "../utils/timeFormat.ts";

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["toggle", "remove", "dragstart"]);

const timeText = computed(() => formatRelativeTime(props.task.createdAt));

function onDragStart(event) {
  if (event.dataTransfer) {
    event.dataTransfer.setData("text/plain", props.task.id);
    event.dataTransfer.effectAllowed = "move";
  }
  emit("dragstart", props.task.id);
}

function toggle(flag) {
  emit("toggle", props.task.id, flag);
}

function remove() {
  emit("remove", props.task.id);
}
</script>

<template>
  <article
    class="task-card"
    :class="{ 'is-starred': task.starred, 'is-urgent': task.urgent }"
    :data-task-id="task.id"
    draggable="true"
    @dragstart="onDragStart"
  >
    <div class="task-card__head">
      <h3 class="task-card__title">{{ task.title }}</h3>
      <div class="task-card__actions">
        <button
          class="task-action star"
          :class="{ active: task.starred }"
          type="button"
          :aria-label="task.starred ? '取消星标' : '标记星标'"
          :aria-pressed="task.starred"
          @click.stop="toggle('starred')"
        >
          {{ task.starred ? "★" : "☆" }}
        </button>
        <button
          class="task-action urgent"
          :class="{ active: task.urgent }"
          type="button"
          :aria-label="task.urgent ? '取消紧急' : '标记紧急'"
          :aria-pressed="task.urgent"
          @click.stop="toggle('urgent')"
        >
          🔥
        </button>
        <button
          class="task-action delete"
          type="button"
          aria-label="删除任务"
          @click.stop="remove"
        >
          🗑
        </button>
      </div>
    </div>

    <p v-if="task.description" class="task-card__desc">
      {{ task.description }}
    </p>

    <div class="task-card__foot">
      <span v-if="task.category" class="task-card__category">{{
        task.category
      }}</span>
      <span v-else class="task-card__category is-empty">未分类</span>
      <time class="task-card__time">{{ timeText }}</time>
    </div>

    <span v-if="task.urgent" class="task-card__urgent-badge">紧急</span>
  </article>
</template>

<style scoped>
.task-card {
  position: relative;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-3) var(--space-3) var(--space-2);
  box-shadow: var(--shadow-card);
  cursor: grab;
  transition:
    transform var(--transition-spring),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
  overflow: hidden;
}

.task-card::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 3px;
  background: transparent;
  transition: background var(--transition-base);
}

.task-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lift);
}

.task-card:active {
  cursor: grabbing;
}

.task-card.is-starred {
  border-color: color-mix(in srgb, var(--color-star) 45%, var(--color-border));
}

.task-card.is-starred::before {
  background: var(--color-star);
}

.task-card.is-urgent {
  border-color: var(--color-danger);
  box-shadow:
    0 0 0 1px var(--color-danger) inset,
    var(--shadow-card);
}

.task-card.is-urgent::before {
  background: var(--color-danger);
}

.task-card__head {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
}

.task-card__title {
  flex: 1;
  font-size: 14.5px;
  font-weight: 650;
  line-height: 1.45;
  word-break: break-word;
}

.task-card__actions {
  display: flex;
  gap: 2px;
  opacity: 0.55;
  transition: opacity var(--transition-base);
}

.task-card:hover .task-card__actions {
  opacity: 1;
}

.task-action {
  width: 26px;
  height: 26px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-sm);
  font-size: 13px;
  color: var(--color-text-muted);
  transition:
    background var(--transition-base),
    color var(--transition-base),
    transform var(--transition-spring);
}

.task-action:hover {
  background: var(--color-surface-2);
  transform: scale(1.1);
}

.task-action.star.active {
  color: var(--color-star);
}

.task-action.urgent.active {
  color: var(--color-danger);
}

.task-action.delete:hover {
  color: var(--color-danger);
  background: color-mix(in srgb, var(--color-danger) 12%, transparent);
}

.task-card__desc {
  margin-top: var(--space-2);
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--color-text-muted);
  word-break: break-word;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.task-card__foot {
  margin-top: var(--space-3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
}

.task-card__category {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: var(--radius-full);
  color: var(--color-primary);
  background: var(--color-primary-soft);
  max-width: 60%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.task-card__category.is-empty {
  color: var(--color-text-muted);
  background: var(--color-surface-2);
}

.task-card__time {
  font-size: 11px;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.task-card__urgent-badge {
  position: absolute;
  top: 0;
  right: 0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #fff;
  background: var(--color-danger);
  padding: 2px 10px;
  border-bottom-left-radius: var(--radius-sm);
}
</style>
