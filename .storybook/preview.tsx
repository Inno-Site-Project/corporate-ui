import type { Preview } from "@storybook/react-vite";
import * as React from "react";
import { ToastProvider, UiLocaleProvider, type UiLocale } from "../src";
import "./storybook.css";

const preview: Preview = {
  parameters: { layout: "padded", controls: { expanded: true } },
  globalTypes: {
    theme: { description: "Тема", toolbar: { title: "Тема", icon: "mirror", items: [{ value: "light", title: "Светлая" }, { value: "dark", title: "Тёмная" }], dynamicTitle: true } },
    locale: { description: "Язык подписей", toolbar: { title: "Язык", icon: "globe", items: [{ value: "ru", title: "Русский" }, { value: "uz", title: "Oʻzbekcha" }, { value: "en", title: "English" }], dynamicTitle: true } },
  },
  initialGlobals: { theme: "light", locale: "ru" },
  decorators: [
    (Story, ctx) => {
      React.useEffect(() => {
        document.documentElement.classList.toggle("dark", ctx.globals.theme === "dark");
      }, [ctx.globals.theme]);
      return (
        <UiLocaleProvider locale={ctx.globals.locale as UiLocale}>
          <ToastProvider>
            <Story />
          </ToastProvider>
        </UiLocaleProvider>
      );
    },
  ],
};
export default preview;
