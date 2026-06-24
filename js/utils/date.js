export function isDueSoon(task) {
  if (task.status === "done") {
    return false;
  }

  const due = new Date(task.dueDate).getTime();
  const now = Date.now();
  const twoDays = 1000 * 60 * 60 * 48;
  return due >= now && due - now <= twoDays;
}

export function formatDueDate(value, locale) {
  const formatter = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  return formatter.format(new Date(value));
}
