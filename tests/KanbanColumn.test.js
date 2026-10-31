import { afterEach, describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import KanbanColumn from "../src/components/KanbanColumn.vue";

const column = { id: "todo", title: "待办", color: "#6366f1", icon: "📋" };

function createTask(id, overrides = {}) {
  return {
    id,
    title: `任务 ${id}`,
    description: "",
    category: "",
    columnId: "todo",
    starred: false,
    urgent: false,
    createdAt: Date.now(),
    ...overrides,
  };
}

let wrapper;

afterEach(() => {
  wrapper?.unmount();
  document.body.innerHTML = "";
});

describe("KanbanColumn", () => {
  it("渲染列标题与任务计数", () => {
    wrapper = mount(KanbanColumn, {
      props: { column, taskList: [createTask("a"), createTask("b")] },
    });
    expect(wrapper.find(".column-title").text()).toContain("待办");
    expect(wrapper.find(".column-count").text()).toBe("2");
    expect(wrapper.findAll("[data-task-id]")).toHaveLength(2);
  });

  it("空列展示空状态与新增入口", async () => {
    wrapper = mount(KanbanColumn, { props: { column, taskList: [] } });
    expect(wrapper.find(".empty-state").exists()).toBe(true);
    await wrapper.find(".empty-state__action").trigger("click");
    expect(wrapper.emitted("add")).toEqual([["todo"]]);
  });

  it("接收并转发卡片的 toggle / remove 事件", async () => {
    wrapper = mount(KanbanColumn, {
      props: { column, taskList: [createTask("x")] },
    });
    await wrapper.find(".task-action.star").trigger("click");
    await wrapper.find(".task-action.delete").trigger("click");
    expect(wrapper.emitted("toggle")).toEqual([["x", "starred"]]);
    expect(wrapper.emitted("remove")).toEqual([["x"]]);
  });

  it("拖放时携带任务 ID、目标列与插入位置", async () => {
    wrapper = mount(KanbanColumn, {
      props: { column, taskList: [createTask("a"), createTask("b")] },
      attachTo: document.body,
    });

    const dropEvent = new Event("drop", { bubbles: true, cancelable: true });
    Object.defineProperty(dropEvent, "dataTransfer", {
      value: { getData: () => "dragged-id", dropEffect: "move" },
    });
    Object.defineProperty(dropEvent, "clientY", { value: -10 });

    wrapper.find(".kanban-column").element.dispatchEvent(dropEvent);
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted("move")).toEqual([["dragged-id", "todo", 0]]);
  });

  it("没有 payload 的拖放被忽略", async () => {
    wrapper = mount(KanbanColumn, {
      props: { column, taskList: [createTask("a")] },
      attachTo: document.body,
    });

    const dropEvent = new Event("drop", { bubbles: true, cancelable: true });
    Object.defineProperty(dropEvent, "dataTransfer", {
      value: { getData: () => "" },
    });
    Object.defineProperty(dropEvent, "clientY", { value: 0 });

    wrapper.find(".kanban-column").element.dispatchEvent(dropEvent);
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted("move")).toBeUndefined();
  });
});
