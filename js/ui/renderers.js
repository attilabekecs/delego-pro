import { users } from "../data/users.js";
import { formatDueDate } from "../utils/date.js";
import { firstName, initials } from "../utils/user.js";
import { findUser, getCurrentUser, getFilteredTasks, getMetrics, getVisibleTasks } from "../services/taskService.js";

export function renderApp(context) {
  const currentUser = getCurrentUser(context.state);
  context.elements.userSelect.value = currentUser.id;
  context.elements.roleNote.textContent = context.i18n.t(`login.${currentUser.role}Note`);
  context.elements.heroTitle.textContent = getHeroTitle(context, currentUser);
  context.elements.heroCopy.textContent = context.i18n.t(`hero.${currentUser.role}Copy`);
  context.elements.ownerTools.hidden = currentUser.role !== "owner";
  setFormAccess(context, currentUser);
  renderMetrics(context);
  renderTasks(context);
  renderOwnerFocus(context);
  renderTeam(context);
}

export function renderUserSelect(context) {
  context.elements.userSelect.innerHTML = users
    .map((user) => `<option value="${user.id}">${user.name} - ${context.i18n.t(user.titleKey)}</option>`)
    .join("");
}

export function renderAssigneeChoices(context) {
  const employees = users.filter((user) => user.role === "employee");
  context.elements.assigneeChoices.innerHTML = employees
    .map((user) => `<label class="check-row"><input type="checkbox" name="assignees" value="${user.id}" /><span>${user.name} - ${context.i18n.t(user.titleKey)}</span></label>`)
    .join("");
}

export function renderTasks(context) {
  const currentUser = getCurrentUser(context.state);
  const tasks = getFilteredTasks(context.state, context.activeFilter);
  context.elements.taskList.innerHTML = "";

  if (tasks.length === 0) {
    context.elements.taskList.innerHTML = `<div class="empty-state">${context.i18n.t("tasks.empty")}</div>`;
    return;
  }

  tasks.forEach((task, index) => {
    context.elements.taskList.appendChild(createTaskCard(context, task, currentUser, index, tasks.length));
  });
}

function createTaskCard(context, task, currentUser, index, taskCount) {
  const card = context.elements.taskTemplate.content.firstElementChild.cloneNode(true);
  const assignees = task.assigneeIds.map(findUser).filter(Boolean);
  const title = task.titleKey ? context.i18n.t(task.titleKey) : task.title;
  const description = task.descriptionKey ? context.i18n.t(task.descriptionKey) : task.description;
  const statusKey = task.status === "in-progress" ? "inProgress" : task.status;
  const date = formatDueDate(task.dueDate, context.i18n.locale);

  card.dataset.priority = task.priority;
  card.dataset.status = task.status;
  card.querySelector(".task-meta").innerHTML = [
    createMetaChip(context.i18n.t(`status.${statusKey}`), "status"),
    createMetaChip(context.i18n.t("tasks.dueLabel", { date }), "due"),
    createMetaChip(context.i18n.t("tasks.assigneeCount", { count: assignees.length }), "people")
  ].join("");
  card.querySelector("h3").textContent = title;
  card.querySelector(".task-description").textContent = description;
  renderPriorityBadge(context, card, task.priority);
  renderAssigneeAvatars(card, assignees);
  renderTaskActions(context, card, task, currentUser, index, taskCount);
  card.querySelector(".due-label").textContent = assignees.map((user) => user.name).join(", ");
  return card;
}

function createMetaChip(label, type) {
  return `<span class="task-chip task-chip-${type}">${label}</span>`;
}

function renderPriorityBadge(context, card, priority) {
  const badge = card.querySelector(".priority-badge");
  badge.textContent = context.i18n.t(`priority.${priority}`);
  badge.classList.add(`priority-${priority}`);
}

function renderAssigneeAvatars(card, assignees) {
  card.querySelector(".avatar-stack").innerHTML = assignees
    .map((user) => `<span class="avatar">${initials(user.name)}</span>`)
    .join("");
}

function renderTaskActions(context, card, task, currentUser, index, taskCount) {
  const raiseButton = card.querySelector('[data-action="raise"]');
  const lowerButton = card.querySelector('[data-action="lower"]');
  const statusButton = card.querySelector('[data-action="status"]');

  raiseButton.textContent = context.i18n.t("actions.raise");
  lowerButton.textContent = context.i18n.t("actions.lower");
  statusButton.textContent = context.i18n.t(task.status === "done" ? "actions.reopen" : "actions.markDone");
  raiseButton.disabled = currentUser.role !== "owner" || index === 0;
  lowerButton.disabled = currentUser.role !== "owner" || index === taskCount - 1;
  raiseButton.addEventListener("click", () => context.handlers.moveTask(task.id, -1));
  lowerButton.addEventListener("click", () => context.handlers.moveTask(task.id, 1));
  statusButton.addEventListener("click", () => context.handlers.toggleTaskStatus(task.id));
}

function renderMetrics(context) {
  const metrics = getMetrics(context.state);
  context.elements.metrics.total.textContent = metrics.total;
  context.elements.metrics.urgent.textContent = metrics.urgent;
  context.elements.metrics.dueSoon.textContent = metrics.dueSoon;
  context.elements.metrics.done.textContent = metrics.done;
}

function renderOwnerFocus(context) {
  if (getCurrentUser(context.state).role !== "owner") {
    return;
  }

  context.elements.ownerFocusList.innerHTML = context.state.tasks
    .filter((task) => task.status !== "done")
    .sort((a, b) => a.order - b.order)
    .slice(0, 4)
    .map((task) => `<div class="focus-item"><strong>${task.titleKey ? context.i18n.t(task.titleKey) : task.title}</strong><span>${context.i18n.t(`priority.${task.priority}`)}</span></div>`)
    .join("");
}

function renderTeam(context) {
  const visibleTasks = getVisibleTasks(context.state);
  const employees = users.filter((user) => user.role === "employee");
  context.elements.teamList.innerHTML = employees
    .map((user) => {
      const activeCount = visibleTasks.filter((task) => task.assigneeIds.includes(user.id) && task.status !== "done").length;
      return `<div class="team-row"><div><strong>${user.name}</strong><span>${context.i18n.t(user.titleKey)}</span></div><span class="status-pill">${context.i18n.t("team.activeCount", { count: activeCount })}</span></div>`;
    })
    .join("");
}

function setFormAccess(context, currentUser) {
  const canCreateTask = currentUser.role === "owner";
  context.elements.taskForm.querySelectorAll("input, select, textarea, button").forEach((control) => {
    control.disabled = !canCreateTask;
  });
  context.elements.formHint.textContent = context.i18n.t(canCreateTask ? "form.ownerHint" : "form.employeeHint");
}

function getHeroTitle(context, currentUser) {
  if (currentUser.role === "owner") {
    return context.i18n.t("hero.ownerTitle");
  }

  return context.i18n.t("hero.employeeTitle", { name: firstName(currentUser.name) });
}
