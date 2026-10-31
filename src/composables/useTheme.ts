import { computed, ref } from "vue";
import { DEFAULT_THEME_ID, getTheme, themes } from "../config/themes";
import { applyTheme } from "../utils/cssVariables";

const THEME_STORAGE_KEY = "task-kanban-theme";

function readSavedTheme(): string {
  try {
    if (typeof localStorage === "undefined") return DEFAULT_THEME_ID;
    return getTheme(localStorage.getItem(THEME_STORAGE_KEY)).id;
  } catch (error) {
    return DEFAULT_THEME_ID;
  }
}

const currentId = ref(readSavedTheme());
const activeId = ref(currentId.value);
const previewing = ref(false);

const activeTheme = computed(() => getTheme(activeId.value));

function apply(id: string): void {
  const theme = getTheme(id);
  activeId.value = theme.id;
  applyTheme(theme);
}

function initTheme(): void {
  apply(currentId.value);
}

function setTheme(id: string): void {
  const theme = getTheme(id);
  currentId.value = theme.id;
  previewing.value = false;
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(THEME_STORAGE_KEY, theme.id);
    }
  } catch (error) {
    /* 隐私模式下写入失败时忽略 */
  }
  apply(theme.id);
}

function previewTheme(id: string): void {
  previewing.value = true;
  apply(getTheme(id).id);
}

function cancelPreview(): void {
  if (!previewing.value) return;
  previewing.value = false;
  apply(currentId.value);
}

function cycleTheme(): void {
  const index = themes.findIndex((theme) => theme.id === currentId.value);
  setTheme(themes[(index + 1) % themes.length].id);
}

export function useTheme() {
  return {
    themes,
    currentId,
    activeId,
    activeTheme,
    previewing,
    initTheme,
    setTheme,
    previewTheme,
    cancelPreview,
    cycleTheme,
  };
}
