"use client";

import * as React from "react";

/* Подписи внутри компонентов («Закрыть», «Меню»). По умолчанию русские.
   Для другого языка оберните сайт: <UiLocaleProvider locale="uz">…</UiLocaleProvider> */

const ru = {
  close: "Закрыть",
  choose: "Выберите",
  optional: "необязательно",
  required: "обязательное поле",
  menu: "Меню",
  more: "Подробнее",
  all: "Все",
  breadcrumbs: "Навигация",
  pages: "Страницы",
  prev: "Назад",
  next: "Вперёд",
  slide: "Слайд",
  slides: "Слайды",
  theme: "Тема",
  light: "Светлая",
  dark: "Тёмная",
  system: "Как в системе",
  language: "Язык",
  chooseLanguage: "Выберите язык",
  cookieTitle: "Файлы cookie",
  cookieText: "Мы используем файлы cookie, чтобы сайт работал лучше.",
  accept: "Принять",
  decline: "Отклонить",
  rating: "Оценка",
};
export type UiText = typeof ru;

const uz: UiText = {
  close: "Yopish",
  choose: "Tanlang",
  optional: "ixtiyoriy",
  required: "majburiy maydon",
  menu: "Menyu",
  more: "Batafsil",
  all: "Hammasi",
  breadcrumbs: "Navigatsiya",
  pages: "Sahifalar",
  prev: "Orqaga",
  next: "Oldinga",
  slide: "Slayd",
  slides: "Slaydlar",
  theme: "Mavzu",
  light: "Yorugʻ",
  dark: "Qorongʻi",
  system: "Tizimdagidek",
  language: "Til",
  chooseLanguage: "Tilni tanlang",
  cookieTitle: "Cookie fayllari",
  cookieText: "Sayt yaxshiroq ishlashi uchun cookie fayllaridan foydalanamiz.",
  accept: "Qabul qilish",
  decline: "Rad etish",
  rating: "Baho",
};

const en: UiText = {
  close: "Close",
  choose: "Choose",
  optional: "optional",
  required: "required field",
  menu: "Menu",
  more: "Learn more",
  all: "All",
  breadcrumbs: "Breadcrumbs",
  pages: "Pages",
  prev: "Previous",
  next: "Next",
  slide: "Slide",
  slides: "Slides",
  theme: "Theme",
  light: "Light",
  dark: "Dark",
  system: "System",
  language: "Language",
  chooseLanguage: "Choose your language",
  cookieTitle: "Cookies",
  cookieText: "We use cookies to make this site work better.",
  accept: "Accept",
  decline: "Decline",
  rating: "Rating",
};

export type UiLocale = "ru" | "uz" | "en";
const dict: Record<UiLocale, UiText> = { ru, uz, en };
const Ctx = React.createContext<UiLocale>("ru");

export function UiLocaleProvider({ locale, children }: { locale: UiLocale; children: React.ReactNode }) {
  return <Ctx.Provider value={locale}>{children}</Ctx.Provider>;
}
export const useUiLocale = () => React.useContext(Ctx);
export const useUiText = () => dict[React.useContext(Ctx)];
