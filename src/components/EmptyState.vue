<script setup>
defineProps({
  icon: {
    type: String,
    default: "🌱",
  },
  title: {
    type: String,
    default: "这里空空的",
  },
  hint: {
    type: String,
    default: "新增一个任务开始吧",
  },
  actionText: {
    type: String,
    default: "",
  },
  actionIcon: {
    type: String,
    default: "＋",
  },
});

const emit = defineEmits(["action"]);
</script>

<template>
  <div class="empty-state">
    <div class="empty-state__icon">{{ icon }}</div>
    <p class="empty-state__title">{{ title }}</p>
    <p class="empty-state__hint">{{ hint }}</p>
    <button
      v-if="actionText"
      class="empty-state__action"
      type="button"
      @click="emit('action')"
    >
      <span class="empty-state__action-icon">{{ actionIcon }}</span>
      {{ actionText }}
    </button>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 210px;
  padding: var(--space-4);
  border: 1.5px dashed color-mix(in srgb, var(--color-border) 80%, transparent);
  border-radius: var(--radius-md);
  text-align: center;
  color: var(--color-text-muted);
  animation: fade-in var(--transition-base);
}

.empty-state__icon {
  font-size: 32px;
  line-height: 1;
  animation: float 3.4s ease-in-out infinite;
}

.empty-state__title {
  font-size: 13.5px;
  font-weight: 650;
  color: var(--color-text);
}

.empty-state__hint {
  font-size: 12px;
  line-height: 1.5;
  max-width: 200px;
}

.empty-state__action {
  margin-top: var(--space-2);
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 14px;
  font-size: 12.5px;
  font-weight: 600;
  border-radius: var(--radius-full);
  color: var(--color-primary);
  background: var(--color-surface);
  border: 1px solid color-mix(in srgb, var(--color-primary) 25%, transparent);
  transition:
    transform var(--transition-spring),
    background var(--transition-base);
}

.empty-state__action:hover {
  transform: translateY(-1px);
  background: var(--color-primary-soft);
}

.empty-state__action-icon {
  font-weight: 700;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-7px);
  }
}
</style>
