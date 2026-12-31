import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import { Building2, Cpu, Headset, Mail, MapPin, Phone, ShieldCheck, Truck, Users } from "lucide-react";
import {
  Accordion, AccordionItem, Button, CookieNotice, FeatureCard, Field, Footer, FormCard, Grid, Header, Hero, HeroSlider, Input, LanguagePanel, LinkCard, LinkCards,
  News, PartnerLogo, QuoteCard, Section, SectionHeader, Showcase, Stat, SubmitButton, Textarea, ThemeMenu, useToast, type ThemeChoice,
} from "../src";
import hero from "./images/hero.webp";
import office from "./images/office.webp";
import work from "./images/work.webp";

const meta = { title: "Страница целиком", parameters: { layout: "fullscreen" } } satisfies Meta;
export default meta;

const news = [
  { href: "#n1", title: "Открыли новый склад в Ташкенте", excerpt: "Заказы по городу теперь доставляем в день обращения.", image: office, date: "12 декабря 2026" },
  { href: "#n2", title: "Сервисная служба работает без выходных", image: work, date: "3 декабря 2026" },
  { href: "#n3", title: "Как подготовить офис к переезду", image: hero, date: "20 ноября 2026" },
];

function Page() {
  const [theme, setTheme] = React.useState<ThemeChoice>("light");
  const [cookie, setCookie] = React.useState(false);
  const toast = useToast();
  return (
    <>
      <Header
        logo="Компания"
        nav={[
          { label: "Решения", description: "Что мы делаем для бизнеса", children: [{ label: "Оборудование", href: "#a", description: "Поставка и установка" }, { label: "Сервис", href: "#b", description: "Обслуживание по договору" }, { label: "Проекты", href: "#c", description: "Под ключ" }] },
          { label: "О компании", href: "#about" },
          { label: "Новости", href: "#news" },
        ]}
        tools={<><ThemeMenu value={theme} onChange={(v) => { setTheme(v); document.documentElement.classList.toggle("dark", v === "dark"); }} /><LanguagePanel value="ru" languages={[{ code: "ru", label: "Русский", href: "#ru" }, { code: "uz", label: "Oʻzbekcha", href: "#uz" }, { code: "en", label: "English", href: "#en" }]} /></>}
        action={{ label: "Связаться", href: "#form" }}
      />
      <main>
        <HeroSlider>
          <Hero title={"Оборудование\nи сервис для бизнеса"} description="Поставляем, устанавливаем и обслуживаем. Один договор и один менеджер." image={hero} actions={<><Button arrow size="lg">Оставить заявку</Button><Button arrow size="lg" variant="dark">Посмотреть решения</Button></>} />
          <Hero title="Сервис рядом с вами" description="Мастер приезжает в день обращения." image={office} actions={<><Button arrow size="lg">Вызвать мастера</Button><Button arrow size="lg" variant="soft">Условия</Button></>} />
        </HeroSlider>
        <Section>
          <SectionHeader title="Возможности" link={{ label: "Все решения", href: "#all" }} />
          <Grid>
            <FeatureCard icon={<Cpu />} title="Подбор техники" text="Изучаем задачу и предлагаем два или три варианта с ценой." details="Выезжаем на объект, снимаем размеры и считаем нагрузку. Расчёт готов за два дня." />
            <FeatureCard icon={<Truck />} title="Доставка и монтаж" text="Привозим, собираем и проверяем на месте." />
            <FeatureCard icon={<Headset />} title="Поддержка" text="Отвечаем по телефону и в мессенджерах каждый день." />
          </Grid>
        </Section>
        <Section tone="surface">
          <SectionHeader title="Мы в цифрах" />
          <Grid><Stat icon={<Building2 />} value="1 200+" label="объектов сдано" /><Stat icon={<Users />} value="85" label="сотрудников" /><Stat icon={<ShieldCheck />} value="3 года" label="гарантия на монтаж" /></Grid>
        </Section>
        <Section><Showcase image={work} eyebrow="О нас" title={"Делаем сами,\nотвечаем сами"} description="Своя бригада, свой склад и своя сервисная служба." action={<a href="#about">О компании</a>} /></Section>
        <Section>
          <SectionHeader title="Рекомендуем для вас" />
          <LinkCards><LinkCard href="#1" image={hero} label="Услуга" title="Обслуживание по договору" /><LinkCard href="#2" image={office} label="Статья" title="Как выбрать оборудование" /><LinkCard href="#3" label="Проект" title="Офис на 200 мест" /><LinkCard href="#4" label="Вакансия" title="Инженер сервиса" /></LinkCards>
        </Section>
        <Section><SectionHeader title="Последние новости" /><News items={news} more={{ label: "Все новости", href: "#news" }} /></Section>
        <Section tone="surface">
          <SectionHeader title="Отзывы" />
          <Grid columns={2}><QuoteCard name="Алишер Каримов" role="Директор магазина" rating={5}>Всё сделали за неделю, магазин не закрывали ни на день.</QuoteCard><QuoteCard name="Мадина Юсупова" role="Управляющая кафе" rating={4}>Мастер приезжает в тот же день. Удобно, что номер один на всё.</QuoteCard></Grid>
        </Section>
        <Section>
          <SectionHeader title="Партнёры" />
          <Grid columns={6}>{["Альфа", "Восток", "Меридиан", "Прогресс", "Север", "Техно"].map((n) => <PartnerLogo key={n} name={n} />)}</Grid>
        </Section>
        <Section id="form">
          <Grid columns={2} className="items-start gap-8">
            <div>
              <SectionHeader title="Вопросы" />
              <Accordion type="single" collapsible defaultValue="1">
                <AccordionItem value="1" title="Сколько занимает монтаж?">Обычно от трёх до десяти дней. Срок записываем в договор.</AccordionItem>
                <AccordionItem value="2" title="Работаете в регионах?">Да, по всему Узбекистану.</AccordionItem>
                <AccordionItem value="3" title="Как оплатить?">По счёту или картой. Половина после монтажа.</AccordionItem>
              </Accordion>
            </div>
            <FormCard title="Оставьте заявку" description="Перезвоним в течение часа." onSubmit={(e) => { e.preventDefault(); toast({ title: "Заявка отправлена" }); }}>
              <Field label="Имя"><Input name="name" autoComplete="name" required /></Field>
              <Field label="Телефон"><Input name="phone" type="tel" autoComplete="tel" placeholder="+998" required /></Field>
              <Field label="Комментарий" optional><Textarea name="text" /></Field>
              <SubmitButton>Отправить</SubmitButton>
            </FormCard>
          </Grid>
        </Section>
      </main>
      <Footer
        logo="Компания"
        slogan={"Оборудование и сервис\nдля бизнеса"}
        contacts={[{ icon: <Phone />, label: "+998 00 000 00 00", href: "tel:+998000000000" }, { icon: <Mail />, label: "info@example.com", href: "mailto:info@example.com" }, { icon: <MapPin />, label: "Ташкент, улица Примерная, 1" }]}
        columns={[{ title: "Решения", links: [{ label: "Оборудование", href: "#a" }, { label: "Сервис", href: "#b" }] }, { title: "Компания", links: [{ label: "О нас", href: "#about" }, { label: "Новости", href: "#news" }, { label: "Вакансии", href: "#jobs" }] }]}
        note="© 2026 Компания"
        links={[{ label: "Политика конфиденциальности", href: "#privacy" }]}
      />
      {cookie && <CookieNotice onAccept={() => setCookie(false)} onDecline={() => setCookie(false)} />}
    </>
  );
}
export const Company: StoryObj = { name: "Сайт компании", render: () => <Page /> };
