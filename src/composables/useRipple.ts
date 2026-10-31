interface RippleEvent extends MouseEvent {
  currentTarget: EventTarget | null;
}

export function useRipple() {
  function ripple(event: RippleEvent): void {
    const target = event.currentTarget as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const size = Math.max(rect.width, rect.height);
    const span = document.createElement("span");
    span.className = "ripple";
    span.style.width = `${size}px`;
    span.style.height = `${size}px`;
    span.style.left = `${event.clientX - rect.left - size / 2}px`;
    span.style.top = `${event.clientY - rect.top - size / 2}px`;
    target.appendChild(span);
    window.setTimeout(() => span.remove(), 700);
  }

  return { ripple };
}
