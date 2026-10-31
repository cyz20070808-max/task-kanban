<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from "vue";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  effect: {
    type: String,
    default: "confetti",
  },
  duration: {
    type: Number,
    default: 2000,
  },
});

const emit = defineEmits(["complete"]);

const canvas = ref(null);
const palettes = {
  confetti: ["#6366f1", "#8b5cf6", "#ec4899", "#f59e0b", "#10b981", "#3b82f6"],
  stars: ["#fbbf24", "#f59e0b", "#fde68a", "#f472b6", "#a78bfa"],
  hearts: ["#ef4444", "#ec4899", "#f87171", "#fb7185", "#f9a8d4"],
};

let frameId = 0;
let particles = [];
let startAt = 0;
let ctx = null;
let width = 0;
let height = 0;

function stop() {
  if (frameId) cancelAnimationFrame(frameId);
  frameId = 0;
  particles = [];
  if (ctx && canvas.value) ctx.clearRect(0, 0, width, height);
}

function resize() {
  const element = canvas.value;
  if (!element) return;
  const ratio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;
  element.width = width * ratio;
  element.height = height * ratio;
  element.style.width = `${width}px`;
  element.style.height = `${height}px`;
  if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function spawnPalette() {
  return palettes[props.effect] ?? palettes.confetti;
}

function createParticles() {
  const colors = spawnPalette();
  const total =
    props.effect === "confetti" ? 130 : props.effect === "stars" ? 70 : 60;
  particles = Array.from({ length: total }, (_, index) => {
    const fromLeft = index % 2 === 0;
    return {
      x: fromLeft ? width * 0.14 : width * 0.86,
      y: height * 0.72,
      vx: (fromLeft ? 1 : -1) * (1.6 + Math.random() * 3.6),
      vy: -(7 + Math.random() * 6),
      size: 4 + Math.random() * 7,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.24,
      color: colors[index % colors.length],
      shape:
        props.effect === "stars"
          ? "star"
          : props.effect === "hearts"
            ? "heart"
            : "rect",
    };
  });
}

function drawStar(x, y, size, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 5; i += 1) {
    const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    const inner = outer + Math.PI / 5;
    ctx.lineTo(Math.cos(outer) * size, Math.sin(outer) * size);
    ctx.lineTo(Math.cos(inner) * size * 0.45, Math.sin(inner) * size * 0.45);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHeart(x, y, size, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.35);
  ctx.bezierCurveTo(size, -size * 0.3, size * 0.5, -size, 0, -size * 0.35);
  ctx.bezierCurveTo(-size * 0.5, -size, -size, -size * 0.3, 0, size * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function tick(timestamp) {
  if (!ctx) return;
  if (!startAt) startAt = timestamp;
  const elapsed = timestamp - startAt;
  ctx.clearRect(0, 0, width, height);

  particles.forEach((particle) => {
    particle.vy += 0.22;
    particle.vx *= 0.994;
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.rotation += particle.spin;
    ctx.fillStyle = particle.color;
    ctx.globalAlpha = Math.max(0, 1 - elapsed / props.duration);

    if (particle.shape === "star") {
      drawStar(particle.x, particle.y, particle.size, particle.rotation);
    } else if (particle.shape === "heart") {
      drawHeart(particle.x, particle.y, particle.size, particle.rotation);
    } else {
      ctx.save();
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.fillRect(
        -particle.size / 2,
        -particle.size / 3,
        particle.size,
        particle.size * 0.62,
      );
      ctx.restore();
    }
  });
  ctx.globalAlpha = 1;

  if (elapsed < props.duration) {
    frameId = requestAnimationFrame(tick);
  } else {
    stop();
    emit("complete");
  }
}

async function start() {
  stop();
  await nextTick();
  const element = canvas.value;
  if (!element) return;
  ctx = element.getContext?.("2d");
  if (!ctx) {
    emit("complete");
    return;
  }
  resize();
  createParticles();
  startAt = 0;
  frameId = requestAnimationFrame(tick);
}

watch(
  () => props.visible,
  (value) => {
    if (value) start();
    else stop();
  },
  { immediate: true },
);

window.addEventListener?.("resize", resize);

onBeforeUnmount(() => {
  stop();
  window.removeEventListener?.("resize", resize);
});
</script>

<template>
  <canvas
    v-show="visible"
    ref="canvas"
    class="celebration-canvas"
    aria-hidden="true"
  />
</template>

<style scoped>
.celebration-canvas {
  position: fixed;
  inset: 0;
  z-index: var(--z-celebration);
  pointer-events: none;
}
</style>
