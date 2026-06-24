import { createI18n } from "./i18n.js";
import { loadState } from "./state/storage.js";
import { getDomElements } from "./ui/dom.js";
import { bindEvents } from "./ui/events.js";
import { renderApp, renderAssigneeChoices, renderUserSelect } from "./ui/renderers.js";

const i18n = createI18n();

const context = {
  i18n,
  state: loadState(),
  elements: getDomElements(),
  activeFilter: "all",
  handlers: {}
};

i18n.apply();
renderUserSelect(context);
renderAssigneeChoices(context);
bindEvents(context);
renderApp(context);
