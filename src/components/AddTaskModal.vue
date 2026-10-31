<script setup>
import { nextTick, onBeforeUnmount, onMounted, reactive, ref } from "vue";

const props = defineProps({
  columns: {
    type: Array,
    default: () => [],
  },
  existingCategories: {
    type: Array,
    default: () => [],
  },
  defaultColumnId: {
    type: String,
    default: "todo",
  },
});

const emit = defineEmits(["submit", "close"]);

const form = reactive({
  title: "",
  description: "",
  category: "",
  columnId: props.defaultColumnId,
  starred: false,
  urgent: false,
});

const error = ref("");
const titleInput = ref(null);

onMounted(async () => {
  await nextTick();
  titleInput.value?.focus();
  document.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener("keydown", onKeydown);
});

function onKeydown(event) {
  if (event.key === "Escape") emit("close");
}

function submit() {
  if (!form.title.trim()) {
    error.value = "任务标题不能为空";
    titleInput.value?.focus();
    return;
  }
  error.value = "";
  emit("submit", {
    title: form.title.trim(),
    description: form.description.trim(),
    category: form.category.trim(),
    columnId: form.columnId,
    starred: form.starred,
    urgent: form.urgent,
  });
}

function close() {
  emit("close");
}

function onOverlayClick(event) {
  if (event.target === event.currentTarget) close();
}
</script>

<template>
  <div class="modal-overlay" @click="onOverlayClick">
    <form class="modal" aria-label="新增任务" @submit.prevent="submit">
      <header class="modal-head">
        <div>
          <h2 class="modal-title">新增任务</h2>
          <p class="modal-subtitle">把想法落到看板上，就成功了一半</p>
        </div>
        <button
          class="modal-close"
          type="button"
          aria-label="关闭"
          @click="close"
        >
          ✕
        </button>
      </header>

      <div class="field">
        <label class="field-label" for="task-title"
          >标题 <span class="required">*</span></label
        >
        <input
          id="task-title"
          ref="titleInput"
          v-model="form.title"
          class="field-input"
          :class="{ 'has-error': error }"
          type="text"
          maxlength="80"
          placeholder="例如：完成季度复盘文档"
          @input="error = ''"
        />
        <p v-if="error" class="field-error">{{ error }}</p>
      </div>

      <div class="field">
        <label class="field-label" for="task-desc">描述</label>
        <textarea
          id="task-desc"
          v-model="form.description"
          class="field-input field-textarea"
          rows="3"
          maxlength="300"
          placeholder="补充一些细节（可选）"
        />
      </div>

      <div class="field-row">
        <div class="field">
          <label class="field-label" for="task-category">分类</label>
          <input
            id="task-category"
            v-model="form.category"
            class="field-input"
            type="text"
            list="category-suggestions"
            maxlength="20"
            placeholder="输入或选择分类"
          />
          <datalist id="category-suggestions">
            <option
              v-for="category in existingCategories"
              :key="category"
              :value="category"
            >
              {{ category }}
            </option>
          </datalist>
        </div>

        <div class="field">
          <label class="field-label" for="task-column">状态</label>
          <select id="task-column" v-model="form.columnId" class="field-input">
            <option
              v-for="column in columns"
              :key="column.id"
              :value="column.id"
            >
              {{ column.title }}
            </option>
          </select>
        </div>
      </div>

      <div class="flags">
        <label class="flag">
          <input v-model="form.starred" type="checkbox" />
          <span>⭐ 星标重要任务</span>
        </label>
        <label class="flag">
          <input v-model="form.urgent" type="checkbox" />
          <span>🔥 标记为紧急</span>
        </label>
      </div>

      <footer class="modal-foot">
        <button class="btn btn-ghost" type="button" @click="close">取消</button>
        <button class="btn btn-primary" type="submit">保存任务</button>
      </footer>
    </form>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-4);
  background: rgba(15, 23, 42, 0.42);
  backdrop-filter: blur(6px);
  animation: fade-in var(--transition-base);
}

.modal {
  width: min(520px, 100%);
  max-height: calc(100vh - 48px);
  overflow: auto;
  padding: var(--space-6);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: 0 30px 70px -20px var(--color-shadow);
  animation: pop-in var(--transition-spring);
}

.modal-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
}

.modal-title {
  font-size: 19px;
  font-weight: 750;
  letter-spacing: 0.2px;
}

.modal-subtitle {
  margin-top: 4px;
  font-size: 12.5px;
  color: var(--color-text-muted);
}

.modal-close {
  width: 30px;
  height: 30px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  color: var(--color-text-muted);
  transition:
    background var(--transition-base),
    color var(--transition-base);
}

.modal-close:hover {
  color: var(--color-danger);
  background: var(--color-surface-2);
}

.field {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: var(--space-4);
}

.field-label {
  font-size: 12.5px;
  font-weight: 650;
  color: var(--color-text-muted);
}

.required {
  color: var(--color-danger);
}

.field-input {
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-surface-2);
  color: var(--color-text);
  font-size: 13.5px;
  transition:
    border-color var(--transition-base),
    box-shadow var(--transition-base),
    background var(--transition-base);
}

.field-input::placeholder {
  color: color-mix(in srgb, var(--color-text-muted) 70%, transparent);
}

.field-input:focus {
  outline: none;
  border-color: var(--color-primary);
  background: var(--color-surface);
  box-shadow: 0 0 0 3px
    color-mix(in srgb, var(--color-primary) 16%, transparent);
}

.field-input.has-error {
  border-color: var(--color-danger);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-danger) 14%, transparent);
}

.field-textarea {
  resize: vertical;
  min-height: 76px;
  line-height: 1.6;
}

.field-error {
  font-size: 11.5px;
  color: var(--color-danger);
}

.field-row {
  display: flex;
  gap: var(--space-4);
}

.flags {
  display: flex;
  gap: var(--space-5);
  flex-wrap: wrap;
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  background: var(--color-surface-2);
  border: 1px dashed var(--color-border);
}

.flag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 550;
  color: var(--color-text-muted);
  cursor: pointer;
}

.flag input {
  accent-color: var(--color-primary);
  width: 15px;
  height: 15px;
  cursor: pointer;
}

.modal-foot {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

@media (max-width: 560px) {
  .field-row {
    flex-direction: column;
    gap: 0;
  }

  .modal {
    padding: var(--space-5);
  }
}
</style>
