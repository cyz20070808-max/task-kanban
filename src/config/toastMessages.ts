export type ToastAction =
  | "add"
  | "move"
  | "star"
  | "unstar"
  | "urgent"
  | "unurgent"
  | "remove"
  | "reset";

const messages: Record<ToastAction, string[]> = {
  add: [
    "新任务已加入队伍，冲呀！🚀",
    "记下来就不会忘，干得漂亮 📝",
    "又一个目标出现了，稳住 😎",
    "任务 +1，成就感也 +1 ✨",
  ],
  move: [
    "任务移动成功，节奏感拉满 🎯",
    "挪一挪，思路就顺了 🌀",
    "这一步走得很稳 👏",
    "状态更新啦，继续保持！💪",
  ],
  star: [
    "已标星，这是重点关照对象 ⭐",
    "重要的事情要发光 ✨",
    "星标加持，优先级拉满 🌟",
  ],
  unstar: [
    "已取消星标，回归普通任务 🌱",
    "轻装上阵也不错 🍃",
    "星标已移除，专注当下 🎈",
  ],
  urgent: [
    "紧急模式开启，火力全开 🔥",
    "红色警报已标记 ⏰",
    "这件事要优先处理啦 🚨",
  ],
  unurgent: [
    "紧急标记已解除，松口气 😌",
    "节奏缓一缓也没关系 ☕",
    "已恢复普通优先级 🌤️",
  ],
  remove: [
    "任务已移除，清爽多了 🧹",
    "放下也是一种效率 🍂",
    "删掉它，向前看 👋",
    "看板更干净了，继续加油 ✨",
  ],
  reset: [
    "看板已清空，新的开始 🌅",
    "一切归零，重新出发 🚶",
    "旧的不去新的不来 🗑️",
  ],
};

export function getRandomToast(action: ToastAction): string {
  const pool = messages[action] ?? messages.add;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getToastMessages(action: ToastAction): string[] {
  return messages[action] ?? [];
}
