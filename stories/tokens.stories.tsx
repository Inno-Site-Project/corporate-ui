import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = { title: "Токены" } satisfies Meta;
export default meta;

const colors: [string, string[]][] = [
  ["Бренд", ["brand", "brand-strong", "brand-deep", "brand-soft", "brand-foreground"]],
  ["Поверхности", ["background", "surface", "surface-2", "popover", "border", "ink", "footer"]],
  ["Текст", ["foreground", "muted-foreground"]],
  ["Состояния", ["success", "warning", "danger", "info"]],
];
export const Colors: StoryObj = {
  name: "Цвета и шрифты",
  render: () => (
    <div className="grid gap-8">
      {colors.map(([group, names]) => (
        <section key={group}>
          <h3 className="mb-3 text-lg font-medium">{group}</h3>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
            {names.map((n) => <div key={n} className="border border-border"><div className="h-14" style={{ background: `var(--${n})` }} /><code className="block px-2 py-1.5 text-xs">--{n}</code></div>)}
          </div>
        </section>
      ))}
      <p className="type-display text-4xl">Unbounded 400 для заголовков</p>
      <p className="text-lg">Onest 400 и 500 для текста, чисел и кнопок.</p>
    </div>
  ),
};
