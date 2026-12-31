# InnoMart Corporate UI

Квадратный корпоративный вид сайта [innomart.uz](https://innomart.uz) для сайтов компаний. Компоненты React на Radix с готовым CSS, без Tailwind, со светлой и тёмной темой и подписями на русском, узбекском и английском.

Для интерфейсов продуктов есть вторая библиотека, [`@innomart/ui`](https://github.com/Inno-Site-Project/ui).

## Как выглядит

- Прямые углы. Скруглены только окно (16px), поля и кнопка формы (8px).
- Широкие кнопки со стрелкой у правого края, высота от 48px.
- Шапка 48px с меню на всю ширину, выбором темы и языковой панелью справа.
- Плашки `#f5f5f5` без рамок и теней, раздел с отступом 70px, содержимое до 1584px.
- Заголовки Unbounded 400, текст Onest, оранжевый `#ff6900`.
- Источник всех значений: `styles/tokens.css` в репозитории.

## Установка

```bash
npm install @innomart/corporate-ui
```

```ts
import "@innomart/corporate-ui/styles.css";
```

Больше ничего настраивать не нужно. Tailwind, PostCSS и плагины сборщика не требуются, стили уже собраны.

Шрифты в пакет не входят. Подключите Onest 400–700 и Unbounded 400–600 через `next/font` (переменные `--ic-font-ui` и `--ic-font-title` на `<html>`) или с Google Fonts.

## Классы и стили

Классы в пакете собраны как на facebook.com: один короткий класс на одно свойство, например `qezivayz`. Одинаковые свойства разных компонентов делят один класс, поэтому файл стилей маленький. Имена классов внутренние и меняются между версиями, не пишите по ним свои селекторы.

Вид меняется так:

```tsx
// Готовые варианты
<Button variant="outline" size="lg">Создать</Button>

// Свой класс, style и ref доходят до элемента
<Button ref={ref} className="my-button" style={{ width: 240 }}>Создать</Button>
```

```css
/* Цвета и шрифты всей библиотеки */
:root { --ic-brand: #0a7cff; }
.dark { --ic-brand: #4da0ff; }
```

Свой CSS подключайте после `styles.css`, тогда при равном весе селектора побеждает он. Все переменные начинаются с `--ic-`, поэтому не пересекаются с переменными сайта: `--ic-brand`, `--ic-brand-strong`, `--ic-brand-deep`, `--ic-background`, `--ic-surface`, `--ic-foreground`, `--ic-border`, `--ic-footer` и другие, полный список в правиле `:root` файла `styles.css`.

Сброс браузерных стилей действует только на элементы библиотеки. На всю страницу `styles.css` ставит фон, цвет и шрифт `html` и `body`, но в слабом слое: любое ваше правило для `body` их перекроет.

**Проект на Tailwind CSS 4 или с каскадными слоями.** Возьмите `styles.layer.css`: в нём всё лежит в слое `innomart`, поэтому классы Tailwind в `className` перекрывают стили библиотеки.

```css
@layer theme, base, innomart, components, utilities;
@import "tailwindcss";
@import "@innomart/corporate-ui/styles.layer.css";
```

## Первая страница

```tsx
import { Button, FeatureCard, Footer, Grid, Header, Hero, Section, SectionHeader } from "@innomart/corporate-ui";

export default function Page() {
  return (
    <>
      <Header logo="Компания" nav={[{ label: "Услуги", href: "/services" }]} action={{ label: "Связаться", href: "/contacts" }} />
      <Hero title="Оборудование и сервис" description="Поставляем и обслуживаем" image="/hero.webp" actions={<Button arrow size="lg">Оставить заявку</Button>} />
      <Section>
        <SectionHeader title="Возможности" />
        <Grid><FeatureCard title="Монтаж" text="Привозим, собираем и проверяем." /></Grid>
      </Section>
      <Footer logo="Компания" note="© 2026 Компания" />
    </>
  );
}
```

Страница целиком есть в примерах: `stories/page.stories.tsx`.

## Ссылки и роутер

Без настройки ссылки внутри компонентов обычные, `<a>`. Для Next.js оберните приложение в `NextLinkProvider` из `@innomart/corporate-ui/next`, для другого роутера в `LinkProvider component={MyLink}`.

## Язык и тема

`<UiLocaleProvider locale="uz">` переводит подписи внутри компонентов (`ru`, `uz`, `en`). Тёмная тема включается классом `dark` на `<html>`. Выбор посетителя и ответ на cookie хранит сайт, компоненты только показывают.

## Что есть

| Группа | Компоненты |
|---|---|
| Каркас | Header, ThemeMenu, LanguagePanel, Footer, Container, Section, SectionHeader, Grid |
| Секции | Hero, HeroSlider, Showcase, News, FeatureCard, Stat, LinkCards, QuoteCard, PersonCard, PartnerLogo, Card, Panel |
| Действия | Button, SubmitButton, MoreLink, DropdownMenu, Popover, Tooltip |
| Поля | Input, Textarea, Field, Select, Checkbox, Radio, Switch, FormCard |
| Окна | Dialog, Sheet, Toast, CookieNotice |
| Данные | Accordion, Tabs, Table, Badge, Note, Avatar, Progress, Breadcrumbs, Pagination |

## Контраст

Белый текст на `#ff6900` взят с innomart.uz, его контраст 2,9:1, ниже нормы WCAG AA (4,5:1). Если нужен полный контраст, задайте `--ic-brand-foreground: #1e1e1e`.

## Разработка

```bash
npm run storybook        # все примеры, http://localhost:6007
npm run build            # готовый пакет в папке package
```

Исходники написаны на Tailwind CSS: он нужен только здесь, для разработки. При сборке `scripts/atomic.mjs` превращает его классы в короткие и собирает готовый CSS. Какой класс во что превратился, видно в `classes.json` после сборки. Имена классов пишите целиком и соединяйте через `cn()`, а не шаблонной строкой.

Публикуется только собранная папка: `npm publish ./package --access public`. Сам корень помечен `private`, чтобы исходники не ушли в npm по ошибке.

## Лицензия

[MIT](LICENSE). Код можно использовать и менять, в том числе в платных продуктах. Лицензия не даёт прав на название и логотип InnoMart. Чужой код перечислен в [THIRD_PARTY.md](THIRD_PARTY.md).
