<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useTheme } from "../composables/useTheme.ts";

const { themes, activeId, activeTheme, setTheme, previewTheme, cancelPreview } =
  useTheme();

const open = ref(false);
const root = ref(null);

function toggle() {
  open.value = !open.value;
}

function choose(id) {
  setTheme(id);
  open.value = false;
}

function onDocumentClick(event) {
  if (open.value && root.value && !root.value.contains(event.target)) {
    open.value = false;
    cancelPreview();
  }
}

onMounted(() => document.addEventListener("click", onDocumentClick));
onBeforeUnmount(() => document.removeEventListener("click", onDocumentClick));
</script>

<template>
  <div ref="root" class="theme-selector">
    <button
      class="theme-trigger"
      type="button"
      :aria-expanded="open"
      aria-haspopup="listbox"
      @click.stop="toggle"
    >
      <span class="theme-icon">{{ activeTheme.icon }}</span>
      <span class="theme-name">{{ activeTheme.name }}</span>
      <span class="theme-caret" :class="{ open }">▾</span>
    </button>

    <ul v-if="open" class="theme-menu" role="listbox">
      <li v-for="theme in themes" :key="theme.id">
        <button
          class="theme-option"
          :class="{ active: theme.id === activeId }"
          type="button"
          role="option"
          :aria-selected="theme.id === activeId"
          @mouseenter="previewTheme(theme.id)"
          @mouseleave="cancelPreview"
          @click="choose(theme.id)"
        >
          <span class="theme-option-icon">{{ theme.icon }}</span>
          <span class="theme-option-name">{{ theme.name }}</span>
          <span
            class="theme-swatch"
            :style="{ background: theme.variables['--gradient-primary'] }"
          />
          <span v-if="theme.id === activeId" class="theme-check">✓</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.theme-selector {
  position: relative;
}

.theme-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-text-muted);
  transition:
    color var(--transition-base),
    border-color var(--transition-base);
}

.theme-trigger:hover {
  color: var(--color-text);
  border-color: var(--color-primary);
}

.theme-icon {
  font-size: 14px;
}

.theme-caret {
  font-size: 10px;
  transition: transform var(--transition-base);
}

.theme-caret.open {
  transform: rotate(180deg);
}

.theme-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: var(--z-nav);
  width: 190px;
  padding: 6px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: 0 18px 40px -16px var(--color-shadow);
  animation: pop-in var(--transition-spring);
}

.theme-option {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 9px;
  border-radius: var(--radius-sm);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-text-muted);
  transition:
    background var(--transition-base),
    color var(--transition-base);
}

.theme-option:hover,
.theme-option.active {
  color: var(--color-text);
  background: var(--color-surface-2);
}

.theme-swatch {
  margin-left: auto;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid var(--color-surface);
  box-shadow: 0 0 0 1px var(--color-border);
}

.theme-check {
  color: var(--color-primary);
  font-weight: 800;
}

@media (max-width: 560px) {
  .theme-name {
    display: none;
  }
}
</style>
