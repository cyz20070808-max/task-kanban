<script setup>
import { useToast } from "../composables/useToast.ts";

const { toasts, pause, resume, remove } = useToast();
</script>

<template>
  <div class="toast-stack" aria-live="polite" aria-atomic="false">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="fun-toast"
        :class="'is-' + toast.type"
        role="status"
        @mouseenter="pause(toast.id)"
        @mouseleave="resume(toast.id)"
      >
        <span class="fun-toast__icon">
          {{
            toast.type === "success"
              ? "🎉"
              : toast.type === "error"
                ? "🔔"
                : "💡"
          }}
        </span>
        <span class="fun-toast__message">{{ toast.message }}</span>
        <button
          class="fun-toast__close"
          type="button"
          aria-label="关闭提示"
          @click="remove(toast.id)"
        >
          ✕
        </button>
        <span
          class="fun-toast__progress"
          :style="{ animationDuration: toast.duration + 'ms' }"
        />
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-stack {
  position: fixed;
  left: 50%;
  bottom: 26px;
  transform: translateX(-50%);
  z-index: var(--z-toast);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  pointer-events: none;
  width: min(440px, calc(100vw - 32px));
}

.fun-toast {
  pointer-events: auto;
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 14px;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: 0 18px 40px -18px var(--color-shadow);
}

.fun-toast.is-success {
  border-color: color-mix(
    in srgb,
    var(--color-success) 40%,
    var(--color-border)
  );
}

.fun-toast.is-error {
  border-color: color-mix(
    in srgb,
    var(--color-danger) 40%,
    var(--color-border)
  );
}

.fun-toast__icon {
  font-size: 17px;
  line-height: 1;
}

.fun-toast__message {
  flex: 1;
  font-size: 13px;
  font-weight: 550;
  line-height: 1.45;
}

.fun-toast__close {
  width: 22px;
  height: 22px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  font-size: 10px;
  color: var(--color-text-muted);
  transition:
    background var(--transition-base),
    color var(--transition-base);
}

.fun-toast__close:hover {
  color: var(--color-danger);
  background: var(--color-surface-2);
}

.fun-toast__progress {
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: 100%;
  transform-origin: left;
  background: var(--gradient-primary);
  animation: toast-progress linear forwards;
}

.fun-toast.is-success .fun-toast__progress {
  background: var(--color-success);
}

.fun-toast.is-error .fun-toast__progress {
  background: var(--color-danger);
}

.fun-toast:hover .fun-toast__progress {
  animation-play-state: paused;
}

.toast-enter-active {
  animation: pop-in var(--transition-spring);
}

.toast-leave-active {
  transition:
    opacity 180ms ease,
    transform 180ms ease;
}

.toast-leave-to {
  opacity: 0;
  transform: translateY(10px) scale(0.96);
}

@keyframes toast-progress {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}
</style>
