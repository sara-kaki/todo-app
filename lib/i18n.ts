export type Lang = "ja" | "en";

export const translations = {
  ja: {
    title: "やること",
    placeholder: "タスクを追加...",
    add: "追加",
    empty: "タスクがありません",
    itemsLeft: (n: number) => `${n}件残っています`,
    langLabel: "EN",
  },
  en: {
    title: "Todo",
    placeholder: "Add a task...",
    add: "Add",
    empty: "No tasks yet",
    itemsLeft: (n: number) => `${n} item${n !== 1 ? "s" : ""} left`,
    langLabel: "日本語",
  },
} as const;

export function t(lang: Lang) {
  return translations[lang];
}
