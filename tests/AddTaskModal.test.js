import { afterEach, describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import AddTaskModal from "../src/components/AddTaskModal.vue";

const columns = [
  { id: "todo", title: "待办", color: "#6366f1" },
  { id: "doing", title: "进行中", color: "#f59e0b" },
  { id: "done", title: "已完成", color: "#10b981" },
];

let wrapper;

afterEach(() => {
  wrapper?.unmount();
  wrapper = null;
});

function mountModal(props = {}) {
  wrapper = mount(AddTaskModal, {
    props: {
      columns,
      existingCategories: ["开发", "设计"],
      ...props,
    },
  });
  return wrapper;
}

describe("AddTaskModal", () => {
  it("空标题提交时不派发 submit 并提示错误", async () => {
    const modal = mountModal();
    await modal.find("form").trigger("submit");
    expect(modal.emitted("submit")).toBeUndefined();
    expect(modal.find(".field-error").text()).toContain("标题不能为空");
  });

  it("提交时携带完整任务数据", async () => {
    const modal = mountModal({ defaultColumnId: "doing" });
    await modal.find("#task-title").setValue("  完成接口联调  ");
    await modal.find("#task-desc").setValue("覆盖异常分支");
    await modal.find("#task-category").setValue("开发");
    await modal.find("#task-column").setValue("done");
    await modal.findAll(".flag input")[0].setValue(true);
    await modal.findAll(".flag input")[1].setValue(true);

    await modal.find("form").trigger("submit");

    expect(modal.emitted("submit")).toHaveLength(1);
    expect(modal.emitted("submit")[0][0]).toEqual({
      title: "完成接口联调",
      description: "覆盖异常分支",
      category: "开发",
      columnId: "done",
      starred: true,
      urgent: true,
    });
  });

  it("默认状态使用传入的列", () => {
    const modal = mountModal({ defaultColumnId: "doing" });
    expect(modal.find("#task-column").element.value).toBe("doing");
  });

  it("分类输入框展示已有分类建议", () => {
    const modal = mountModal();
    const options = modal.findAll("#category-suggestions option");
    expect(options).toHaveLength(2);
    expect(options.map((option) => option.attributes("value"))).toEqual([
      "开发",
      "设计",
    ]);
  });

  it("取消按钮派发 close 事件", async () => {
    const modal = mountModal();
    await modal.find(".modal-close").trigger("click");
    expect(modal.emitted("close")).toHaveLength(1);
  });

  it("输入标题后清除错误提示", async () => {
    const modal = mountModal();
    await modal.find("form").trigger("submit");
    expect(modal.find(".field-error").exists()).toBe(true);
    await modal.find("#task-title").setValue("新任务");
    expect(modal.find(".field-error").exists()).toBe(false);
  });
});
