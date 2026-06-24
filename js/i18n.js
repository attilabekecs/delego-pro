import { appConfig } from "./config.js";
import { hu } from "../locales/hu.js";
import { en } from "../locales/en.js";

const dictionaries = { hu, en };

export function createI18n(locale = appConfig.defaultLocale) {
  const dictionary = dictionaries[locale] ?? dictionaries[appConfig.defaultLocale];

  return {
    locale,
    t(key, values = {}) {
      const template = getByPath(dictionary, key) ?? getByPath(dictionaries.hu, key) ?? key;
      return Object.entries(values).reduce(
        (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
        template
      );
    },
    apply(root = document) {
      root.querySelectorAll("[data-i18n]").forEach((node) => {
        node.textContent = this.t(node.dataset.i18n);
      });

      root.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
        node.setAttribute("placeholder", this.t(node.dataset.i18nPlaceholder));
      });
    }
  };
}

function getByPath(source, path) {
  return path.split(".").reduce((current, segment) => current?.[segment], source);
}
