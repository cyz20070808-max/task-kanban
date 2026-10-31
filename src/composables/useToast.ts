import { reactive } from "vue";

export type ToastType = "info" | "success" | "error";

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
  duration: number;
}

const toasts = reactive<ToastItem[]>([]);
const timers = new Map<number, number>();
const startedAt = new Map<number, number>();
const remaining = new Map<number, number>();
let sequence = 0;

function remove(id: number): void {
  const index = toasts.findIndex((toast) => toast.id === id);
  if (index !== -1) toasts.splice(index, 1);
  const timer = timers.get(id);
  if (timer !== undefined) window.clearTimeout(timer);
  timers.delete(id);
  startedAt.delete(id);
  remaining.delete(id);
}

function schedule(id: number, ms: number): void {
  startedAt.set(id, Date.now());
  remaining.set(id, ms);
  timers.set(
    id,
    window.setTimeout(() => remove(id), ms),
  );
}

function show(
  message: string,
  type: ToastType = "info",
  duration = 2800,
): number {
  const id = ++sequence;
  toasts.push({ id, message, type, duration });
  if (toasts.length > 4) remove(toasts[0].id);
  schedule(id, duration);
  return id;
}

function pause(id: number): void {
  const timer = timers.get(id);
  if (timer === undefined) return;
  window.clearTimeout(timer);
  timers.delete(id);
  const elapsed = Date.now() - (startedAt.get(id) ?? Date.now());
  remaining.set(id, Math.max((remaining.get(id) ?? 0) - elapsed, 400));
}

function resume(id: number): void {
  if (!toasts.some((toast) => toast.id === id)) return;
  if (timers.has(id)) return;
  schedule(id, remaining.get(id) ?? 2000);
}

function clear(): void {
  [...toasts].forEach((toast) => remove(toast.id));
}

export function useToast() {
  return {
    toasts,
    show,
    success: (message: string, duration?: number) =>
      show(message, "success", duration),
    error: (message: string, duration?: number) =>
      show(message, "error", duration),
    remove,
    pause,
    resume,
    clear,
  };
}
