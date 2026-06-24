import { users } from "../data/users.js";
import { isDueSoon } from "../utils/date.js";

export function getCurrentUser(state) {
  return users.find((user) => user.id === state.currentUserId) ?? users[0];
}

export function findUser(userId) {
  return users.find((user) => user.id === userId);
}

export function getVisibleTasks(state) {
  const currentUser = getCurrentUser(state);
  return [...state.tasks]
    .filter((task) => currentUser.role === "owner" || task.assigneeIds.includes(currentUser.id))
    .sort((a, b) => a.order - b.order);
}

export function getFilteredTasks(state, activeFilter) {
  return getVisibleTasks(state).filter((task) => {
    if (activeFilter === "open") {
      return task.status !== "done";
    }

    if (activeFilter === "dueSoon") {
      return isDueSoon(task);
    }

    if (activeFilter === "done") {
      return task.status === "done";
    }

    return true;
  });
}

export function getMetrics(state) {
  const visibleTasks = getVisibleTasks(state);

  return {
    total: visibleTasks.length,
    urgent: visibleTasks.filter((task) => task.priority === "high").length,
    dueSoon: visibleTasks.filter(isDueSoon).length,
    done: visibleTasks.filter((task) => task.status === "done").length
  };
}

export function createTaskFromForm(formData) {
  return {
    id: crypto.randomUUID(),
    title: formData.title,
    description: formData.description,
    priority: formData.priority,
    status: "open",
    dueDate: new Date(formData.dueDate).toISOString(),
    assigneeIds: formData.assigneeIds,
    order: formData.order
  };
}

export function nextOrder(state) {
  return Math.max(...state.tasks.map((task) => task.order), 0) + 1;
}

export function moveTask(state, taskId, direction) {
  const sortedTasks = [...state.tasks].sort((a, b) => a.order - b.order);
  const currentIndex = sortedTasks.findIndex((task) => task.id === taskId);
  const targetIndex = currentIndex + direction;

  if (targetIndex < 0 || targetIndex >= sortedTasks.length) {
    return;
  }

  const currentTask = sortedTasks[currentIndex];
  const targetTask = sortedTasks[targetIndex];
  const currentOrder = currentTask.order;
  currentTask.order = targetTask.order;
  targetTask.order = currentOrder;
}

export function toggleTaskStatus(state, taskId) {
  const task = state.tasks.find((item) => item.id === taskId);

  if (task) {
    task.status = task.status === "done" ? "open" : "done";
  }
}
