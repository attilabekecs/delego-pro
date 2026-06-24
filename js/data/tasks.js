export function createDemoTasks() {
  return [
    createTask("task-1", "demo.task1Title", "demo.task1Description", "high", "in-progress", 18, ["employee-dani", "employee-reka"], 1),
    createTask("task-2", "demo.task2Title", "demo.task2Description", "medium", "open", 40, ["employee-lili"], 2),
    createTask("task-3", "demo.task3Title", "demo.task3Description", "medium", "open", 88, ["employee-mate", "employee-lili"], 3),
    createTask("task-4", "demo.task4Title", "demo.task4Description", "high", "open", 26, ["employee-reka"], 4),
    createTask("task-5", "demo.task5Title", "demo.task5Description", "low", "done", -8, ["employee-mate"], 5)
  ];
}

function createTask(id, titleKey, descriptionKey, priority, status, dueInHours, assigneeIds, order) {
  return {
    id,
    titleKey,
    descriptionKey,
    priority,
    status,
    dueDate: offsetDate(dueInHours),
    assigneeIds,
    order
  };
}

function offsetDate(hours) {
  const date = new Date();
  date.setHours(date.getHours() + hours);
  return date.toISOString();
}
