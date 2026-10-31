import { beforeEach, describe, expect, it } from "vitest";
import {
  createTaskId,
  loadState,
  saveState,
  STORAGE_KEY,
} from "../src/utils/storage.js";

describe("storage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("保存后可以原样读取看板状态", () => {
    const state = {
      columns: [
        { id: "todo", title: "待办", color: "#6366f1" },
        { id: "doing", title: "进行中", color: "#f59e0b" },
        { id: "done", title: "已完成", color: "#10b981" },
      ],
      tasks: [
        {
          id: "task-1",
          title: "完成需求评审",
          description: "整理评审结论",
          category: "开发",
          columnId: "doing",
          starred: true,
          urgent: false,
          createdAt: 1700000000000,
        },
      ],
    };

    expect(saveState(state)).toBe(true);
    expect(localStorage.getItem(STORAGE_KEY)).toContain("完成需求评审");
    expect(loadState()).toEqual(state);
  });

  it("没有数据时返回 null", () => {
    expect(loadState()).toBeNull();
  });

  it("JSON 格式错误时降级为 null", () => {
    localStorage.setItem(STORAGE_KEY, "{ this is not json");
    expect(loadState()).toBeNull();
  });

  it("结构非法时降级为 null", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks: "oops" }));
    expect(loadState()).toBeNull();
  });

  it("过滤掉非法任务并修正非法列状态", () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        columns: [{ id: "todo", title: "待办" }],
        tasks: [
          { id: "a", title: "合法任务", columnId: "unknown-column" },
          { id: "b", title: "   " },
          null,
        ],
      }),
    );

    const state = loadState();
    expect(state.tasks).toHaveLength(1);
    expect(state.tasks[0].columnId).toBe("todo");
    expect(state.tasks[0].starred).toBe(false);
  });

  it("连续创建的任务 ID 不重复", () => {
    const ids = new Set(Array.from({ length: 500 }, () => createTaskId()));
    expect(ids.size).toBe(500);
  });
});
