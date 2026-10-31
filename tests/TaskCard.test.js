import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import TaskCard from "../src/components/TaskCard.vue";

function createTask(overrides = {}) {
  return {
    id: "task-1",
    title: "整理季度复盘",
    description: "汇总数据并输出结论",
    category: "产品",
    columnId: "todo",
    starred: false,
    urgent: false,
    createdAt: Date.now() - 60 * 1000,
    ...overrides,
  };
}

describe("TaskCard", () => {
  it("渲染标题、描述与分类", () => {
    const wrapper = mount(TaskCard, { props: { task: createTask() } });
    expect(wrapper.find(".task-card__title").text()).toBe("整理季度复盘");
    expect(wrapper.find(".task-card__desc").text()).toBe("汇总数据并输出结论");
    expect(wrapper.find(".task-card__category").text()).toBe("产品");
  });

  it("星标任务带有对应样式与选中状态", () => {
    const wrapper = mount(TaskCard, {
      props: { task: createTask({ starred: true }) },
    });
    expect(wrapper.classes()).toContain("is-starred");
    expect(wrapper.find(".task-action.star").attributes("aria-pressed")).toBe(
      "true",
    );
  });

  it("紧急任务带有红色标记样式", () => {
    const wrapper = mount(TaskCard, {
      props: { task: createTask({ urgent: true }) },
    });
    expect(wrapper.classes()).toContain("is-urgent");
    expect(wrapper.find(".task-card__urgent-badge").text()).toBe("紧急");
  });

  it("点击星标按钮触发 toggle 事件", async () => {
    const wrapper = mount(TaskCard, { props: { task: createTask() } });
    await wrapper.find(".task-action.star").trigger("click");
    expect(wrapper.emitted("toggle")).toEqual([["task-1", "starred"]]);
  });

  it("点击紧急按钮触发 toggle 事件", async () => {
    const wrapper = mount(TaskCard, { props: { task: createTask() } });
    await wrapper.find(".task-action.urgent").trigger("click");
    expect(wrapper.emitted("toggle")).toEqual([["task-1", "urgent"]]);
  });

  it("点击删除按钮触发 remove 事件", async () => {
    const wrapper = mount(TaskCard, { props: { task: createTask() } });
    await wrapper.find(".task-action.delete").trigger("click");
    expect(wrapper.emitted("remove")).toEqual([["task-1"]]);
  });

  it("卡片可拖拽并携带任务 ID", async () => {
    const wrapper = mount(TaskCard, { props: { task: createTask() } });
    expect(wrapper.attributes("draggable")).toBe("true");
    expect(wrapper.attributes("data-task-id")).toBe("task-1");
  });
});
