import { appConfig } from "../config.js";
import { users } from "../data/users.js";
import { createDemoTasks } from "../data/tasks.js";

export function createInitialState() {
  return {
    currentUserId: users[0].id,
    tasks: createDemoTasks()
  };
}

export function loadState() {
  const stored = localStorage.getItem(appConfig.storageKey);

  if (!stored) {
    return createInitialState();
  }

  try {
    return JSON.parse(stored);
  } catch {
    return createInitialState();
  }
}

export function saveState(state) {
  localStorage.setItem(appConfig.storageKey, JSON.stringify(state));
}

export function clearState() {
  localStorage.removeItem(appConfig.storageKey);
}
