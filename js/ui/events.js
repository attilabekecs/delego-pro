import { createInitialState, saveState, clearState } from "../state/storage.js";
import { createTaskFromForm, getCurrentUser, moveTask, nextOrder, toggleTaskStatus } from "../services/taskService.js";
import { renderApp, renderTasks } from "./renderers.js";

export function bindEvents(context) {
  context.elements.userSelect.addEventListener("change", (event) => {
    context.state.currentUserId = event.target.value;
    saveAndRender(context);
  });

  context.elements.filterChips.forEach((button) => {
    button.addEventListener("click", () => {
      context.activeFilter = button.dataset.filter;
      context.elements.filterChips.forEach((chip) => chip.classList.remove("is-active"));
      button.classList.add("is-active");
      renderTasks(context);
    });
  });

  context.elements.taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    handleTaskCreate(context);
  });

  context.elements.resetDemo.addEventListener("click", () => {
    clearState();
    Object.assign(context.state, createInitialState());
    renderApp(context);
  });

  context.handlers.moveTask = (taskId, direction) => {
    if (getCurrentUser(context.state).role !== "owner") {
      return;
    }

    moveTask(context.state, taskId, direction);
    saveAndRender(context);
  };

  context.handlers.toggleTaskStatus = (taskId) => {
    const currentUser = getCurrentUser(context.state);
    const task = context.state.tasks.find((item) => item.id === taskId);

    if (!task || (currentUser.role !== "owner" && !task.assigneeIds.includes(currentUser.id))) {
      return;
    }

    toggleTaskStatus(context.state, taskId);
    saveAndRender(context);
  };
}

function handleTaskCreate(context) {
  if (getCurrentUser(context.state).role !== "owner") {
    context.elements.formHint.textContent = context.i18n.t("form.employeeHint");
    return;
  }

  const formData = readTaskForm(context);

  if (formData.assigneeIds.length === 0) {
    context.elements.formHint.textContent = context.i18n.t("form.pickAssignee");
    return;
  }

  context.state.tasks.push(createTaskFromForm(formData));
  saveState(context.state);
  context.elements.taskForm.reset();
  renderApp(context);
  context.elements.formHint.textContent = context.i18n.t("form.created");
}

function readTaskForm(context) {
  return {
    title: document.querySelector("#taskTitle").value.trim(),
    description: document.querySelector("#taskDescription").value.trim(),
    priority: document.querySelector("#taskPriority").value,
    dueDate: document.querySelector("#taskDueDate").value,
    assigneeIds: [...document.querySelectorAll('input[name="assignees"]:checked')].map((input) => input.value),
    order: nextOrder(context.state)
  };
}

function saveAndRender(context) {
  saveState(context.state);
  renderApp(context);
}
