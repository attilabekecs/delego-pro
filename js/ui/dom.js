export function getDomElements() {
  return {
    userSelect: document.querySelector("#userSelect"),
    roleNote: document.querySelector("#roleNote"),
    heroTitle: document.querySelector("#heroTitle"),
    heroCopy: document.querySelector("#heroCopy"),
    taskList: document.querySelector("#taskList"),
    taskTemplate: document.querySelector("#taskCardTemplate"),
    ownerTools: document.querySelector("#ownerTools"),
    ownerFocusList: document.querySelector("#ownerFocusList"),
    assigneeChoices: document.querySelector("#assigneeChoices"),
    taskForm: document.querySelector("#taskForm"),
    formHint: document.querySelector("#formHint"),
    resetDemo: document.querySelector("#resetDemo"),
    filterChips: document.querySelectorAll(".filter-chip"),
    metrics: {
      total: document.querySelector("#metricTotal"),
      urgent: document.querySelector("#metricUrgent"),
      dueSoon: document.querySelector("#metricDueSoon"),
      done: document.querySelector("#metricDone")
    },
    teamList: document.querySelector("#teamList")
  };
}
