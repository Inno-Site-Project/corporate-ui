import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Download, Search } from "lucide-react";
import {
  Avatar, Badge, Breadcrumbs, Button, Checkbox, CookieNotice, Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogClose, DialogTrigger, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  Field, Input, MoreLink, Note, Pagination, PersonCard, Progress, Radio, RadioGroup, Select, Skeleton, SubmitButton, Switch, Table, Tabs, TabsContent, TabsList, TabsTrigger, Td, Textarea, Th, Tooltip, useToast,
} from "../src";

const meta = { title: "Компоненты" } satisfies Meta;
export default meta;
type Story = StoryObj;

export const Buttons: Story = {
  name: "Кнопки",
  render: () => (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-2">
        {(["primary", "dark", "soft", "outline", "ghost", "danger"] as const).map((v) => <Button key={v} variant={v} arrow className="w-64">{{ primary: "Основная", dark: "Тёмная", soft: "Мягкая", outline: "Контурная", ghost: "Прозрачная", danger: "Удалить" }[v]}</Button>)}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm">40 px</Button><Button>48 px</Button><Button size="lg">56 px</Button>
        <Button size="icon" aria-label="Поиск"><Search /></Button><Button variant="dark"><Download />Скачать</Button><Button disabled>Недоступна</Button>
        <Button variant="link" arrow>Подробнее</Button><MoreLink href="#">Все новости</MoreLink>
      </div>
      <div className="flex flex-wrap gap-2"><SubmitButton>Отправить</SubmitButton><SubmitButton busy>Отправляем</SubmitButton></div>
    </div>
  ),
};

export const Forms: Story = {
  name: "Поля",
  render: () => (
    <div className="grid max-w-xl gap-5">
      <Field label="Имя" hint="Как к вам обращаться"><Input placeholder="Алишер" /></Field>
      <Field label="Телефон" error="Проверьте номер"><Input defaultValue="+998 90" /></Field>
      <Field label="Город"><Select options={[{ value: "t", label: "Ташкент" }, { value: "s", label: "Самарканд" }, { value: "b", label: "Бухара" }]} /></Field>
      <Field label="Комментарий" optional><Textarea /></Field>
      <Checkbox defaultChecked>Согласен на обработку данных</Checkbox>
      <RadioGroup defaultValue="call" aria-label="Как ответить"><Radio value="call">Позвонить</Radio><Radio value="text">Написать</Radio></RadioGroup>
      <Switch defaultChecked>Получать новости</Switch>
    </div>
  ),
};

function ToastButton() {
  const toast = useToast();
  return <Button variant="outline" onClick={() => toast({ title: "Сохранено", description: "Изменения уже на сайте" })}>Уведомление</Button>;
}
export const Overlays: Story = {
  name: "Окна и меню",
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Dialog>
        <DialogTrigger asChild><Button>Открыть окно</Button></DialogTrigger>
        <DialogContent>
          <DialogHeader title="Условия сервиса" description="Коротко о главном" />
          <DialogBody>Мастер приезжает в день обращения. Гарантия на работу три года.</DialogBody>
          <DialogFooter><DialogClose asChild><Button variant="dark">Понятно</Button></DialogClose></DialogFooter>
        </DialogContent>
      </Dialog>
      <DropdownMenu><DropdownMenuTrigger asChild><Button variant="dark">Меню</Button></DropdownMenuTrigger><DropdownMenuContent align="start"><DropdownMenuItem active>Русский</DropdownMenuItem><DropdownMenuItem>English</DropdownMenuItem></DropdownMenuContent></DropdownMenu>
      <Tooltip content="Подсказка"><Button variant="soft">Наведите</Button></Tooltip>
      <ToastButton />
      <CookieNotice onAccept={() => {}} onDecline={() => {}} />
    </div>
  ),
};

function Pages() {
  const [page, setPage] = React.useState(4);
  return <Pagination page={page} pages={12} onPage={setPage} />;
}
export const Display: Story = {
  name: "Показ данных",
  render: () => (
    <div className="grid gap-8">
      <Breadcrumbs items={[{ label: "Главная", href: "#" }, { label: "Услуги", href: "#" }, { label: "Монтаж" }]} />
      <div className="flex flex-wrap items-center gap-2">
        <Badge>Обычная</Badge><Badge tone="brand">Новое</Badge><Badge tone="soft">Акция</Badge><Badge tone="dark">Проект</Badge><Badge tone="success">В наличии</Badge><Badge tone="warning">Мало</Badge><Badge tone="danger">Нет</Badge><Badge tone="info">Под заказ</Badge>
        <Avatar name="Мадина Юсупова" />
      </div>
      <div className="grid gap-3"><Note title="Обратите внимание">Склад закрыт 1 и 2 января.</Note><Note tone="success">Заявка принята.</Note><Note tone="warning">Осталось два места.</Note><Note tone="danger">Не получилось отправить.</Note></div>
      <Tabs defaultValue="a"><TabsList><TabsTrigger value="a">Офисы</TabsTrigger><TabsTrigger value="b">Склады</TabsTrigger><TabsTrigger value="c">Магазины</TabsTrigger></TabsList><TabsContent value="a">Офисы от 50 до 500 мест.</TabsContent><TabsContent value="b">Склады любой высоты.</TabsContent><TabsContent value="c">Магазины и витрины.</TabsContent></Tabs>
      <Table><thead><tr><Th>Услуга</Th><Th>Срок</Th><Th>Цена</Th></tr></thead><tbody><tr><Td>Осмотр</Td><Td>1 день</Td><Td>Бесплатно</Td></tr><tr><Td>Монтаж</Td><Td>3 дня</Td><Td>от 900 000 сум</Td></tr></tbody></Table>
      <Pages />
      <Progress value={64} label="Готово" />
      <Skeleton className="h-24" />
      <PersonCard className="w-56" name="Алишер Каримов" role="Инженер" />
    </div>
  ),
};
