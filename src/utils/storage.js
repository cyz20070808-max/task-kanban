export const STORAGE_KEY = "task-kanban-state-v1";

const VALID_COLUMN_IDS = ["todo", "doing", "done"];

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function normalizeTask(task) {
  if (!isPlainObject(task)) return null;
  const title = typeof task.title === "string" ? task.title.trim() : "";
  if (!title) return null;
  return {
    id: typeof task.id === "string" && task.id ? task.id : createTaskId(),
    title,
    description: typeof task.description === "string" ? task.description : "",
    category: typeof task.category === "string" ? task.category : "",
    columnId: VALID_COLUMN_IDS.includes(task.columnId) ? task.columnId : "todo",
    starred: Boolean(task.starred),
    urgent: Boolean(task.urgent),
    createdAt: Number.isFinite(task.createdAt) ? task.createdAt : Date.now(),
  };
}

function normalizeState(raw) {
  if (!isPlainObject(raw)) return null;
  const columns = Array.isArray(raw.columns)
    ? raw.columns.filter(
        (column) =>
          isPlainObject(column) &&
          typeof column.id === "string" &&
          typeof column.title === "string",
      )
    : [];
  const tasks = Array.isArray(raw.tasks)
    ? raw.tasks.map(normalizeTask).filter(Boolean)
    : [];
  if (columns.length === 0) return null;
  return { columns, tasks };
}

export function loadState(key = STORAGE_KEY) {
  try {
    if (typeof localStorage === "undefined") return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return normalizeState(JSON.parse(raw));
  } catch (error) {
    return null;
  }
}

export function saveState(state, key = STORAGE_KEY) {
  try {
    if (typeof localStorage === "undefined") return false;
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch (error) {
    return false;
  }
}

const generatedIds = new Set();

export function createTaskId(prefix = "task") {
  let id = "";
  do {
    id = `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  } while (generatedIds.has(id));
  generatedIds.add(id);
  return id;
}
