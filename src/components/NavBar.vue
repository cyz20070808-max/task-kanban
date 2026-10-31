<script setup>
import { computed } from "vue";
import ThemeSelector from "./ThemeSelector.vue";
import { useRipple } from "../composables/useRipple.ts";

const props = defineProps({
  tasks: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["add-task", "reset"]);

const { ripple } = useRipple();

const stats = computed(() => {
  const total = props.tasks.length;
  const done = props.tasks.filter((task) => task.columnId === "done").length;
  const doing = props.tasks.filter((task) => task.columnId === "doing").length;
  const doneRate = total ? Math.round((done / total) * 100) : 0;
  return { total, done, doing, doneRate };
});

function onAdd(event) {
  ripple(event);
  emit("add-task");
}

function onReset() {
  if (window.confirm("确定要清空所有任务吗？此操作不可撤销。")) {
    emit("reset");
  }
}
</script>

<template>
  <header class="nav-bar">
    <div class="nav-brand">
      <span class="nav-logo">📋</span>
      <div class="nav-brand-text">
        <h1 class="nav-title">任务管理看板</h1>
        <p class="nav-subtitle">让每件事都有归处</p>
      </div>
    </div>

    <div class="nav-stats">
      <span class="stat-chip">
        <strong>{{ stats.total }}</strong>
        <span>全部</span>
      </span>
      <span class="stat-chip doing">
        <strong>{{ stats.doing }}</strong>
        <span>进行中</span>
      </span>
      <span class="stat-chip done">
        <strong>{{ stats.done }}</strong>
        <span>已完成</span>
      </span>
      <span class="stat-chip rate">
        <strong>{{ stats.doneRate }}%</strong>
        <span>完成率</span>
      </span>
    </div>

    <div class="nav-actions">
      <ThemeSelector />
      <button class="btn btn-ghost" type="button" @click="onReset">
        重置看板
      </button>
      <button class="btn btn-primary" type="button" @click="onAdd">
        ＋ 新增任务
      </button>
    </div>
  </header>
</template>

<style scoped>
.nav-bar {
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
  display: flex;
  align-items: center;
  gap: var(--space-5);
  flex-wrap: wrap;
  padding: var(--space-4) var(--space-2);
  margin-bottom: var(--space-3);
  background: color-mix(in srgb, var(--color-bg) 82%, transparent);
  backdrop-filter: blur(14px);
  border-bottom: 1px solid
    color-mix(in srgb, var(--color-border) 70%, transparent);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.nav-logo {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  font-size: 21px;
  border-radius: var(--radius-md);
  background: var(--gradient-primary);
  box-shadow: 0 8px 20px -8px var(--color-primary);
}

.nav-title {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.3px;
}

.nav-subtitle {
  margin-top: 1px;
  font-size: 11.5px;
  color: var(--color-text-muted);
}

.nav-stats {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.stat-chip {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 5px 12px;
  border-radius: var(--radius-full);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  font-size: 11.5px;
  color: var(--color-text-muted);
}

.stat-chip strong {
  font-size: 14px;
  font-weight: 750;
  color: var(--color-primary);
}

.stat-chip.doing strong {
  color: var(--color-warning);
}

.stat-chip.done strong {
  color: var(--color-success);
}

.stat-chip.rate strong {
  color: var(--color-accent);
}

.nav-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  flex-wrap: wrap;
}

@media (max-width: 960px) {
  .nav-bar {
    gap: var(--space-3);
  }

  .nav-stats {
    order: 3;
    width: 100%;
  }

  .nav-actions {
    margin-left: auto;
  }
}

@media (max-width: 560px) {
  .nav-subtitle,
  .stat-chip.rate {
    display: none;
  }

  .nav-actions {
    width: 100%;
  }

  .nav-actions .btn-primary {
    flex: 1;
  }
}
</style>
