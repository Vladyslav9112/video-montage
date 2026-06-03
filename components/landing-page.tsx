"use client";

import Image from "next/image";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Clapperboard,
  Headphones,
  Menu,
  MessageCircle,
  Play,
  PhoneCall,
  Scissors,
  Send,
  Sparkles,
  Star,
  Wand2,
  X,
  Zap,
} from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { useState } from "react";

const navItems = [
  { label: "Головна", href: "#home" },
  { label: "Послуги", href: "#services" },
  { label: "Про мене", href: "#about" },
  { label: "Приклади робіт", href: "#work" },
  { label: "Контакти", href: "#contact" },
];

const services = [
  {
    title: "Монтаж відео",
    description:
      "Динамічний, чистий і логічний монтаж для роликів будь-якого формату.",
    icon: Scissors,
  },
  {
    title: "Монтаж YouTube відео",
    description:
      "Структура, темп, перебивки, титри та утримання уваги глядача.",
    icon: Play,
  },
  {
    title: "Монтаж Reels та Shorts",
    description:
      "Короткі відео з сильним початком, ритмом і візуальними акцентами.",
    icon: Zap,
  },
  {
    title: "Рекламні відео",
    description:
      "Відео для запусків, брендів, експертів і продажів у соцмережах.",
    icon: BadgeCheck,
  },
  {
    title: "Кольорокорекція",
    description:
      "Єдиний кінематографічний вигляд, коректний тон шкіри та атмосфера.",
    icon: Sparkles,
  },
  {
    title: "Motion Graphics",
    description:
      "Анімовані титри, графіка, виділення деталей і фірмові переходи.",
    icon: Wand2,
  },
  {
    title: "Обробка звуку",
    description:
      "Очищення голосу, баланс музики, шумозниження та фінальне зведення.",
    icon: Headphones,
  },
  {
    title: "Повний цикл постпродакшену",
    description:
      "Від чорнового матеріалу до готового відео у потрібних форматах.",
    icon: Clapperboard,
  },
];

const reasons = [
  {
    title: "Швидке виконання",
    description: "Дотримуюся погоджених термінів.",
    icon: Clock3,
  },
  {
    title: "Увага до деталей",
    description: "Опрацьовую кожен кадр максимально якісно.",
    icon: Star,
  },
  {
    title: "Сучасний стиль",
    description: "Слідкую за актуальними трендами монтажу.",
    icon: Sparkles,
  },
  {
    title: "Якість результату",
    description: "Працюю так, щоб відео приносило результат.",
    icon: CheckCircle2,
  },
];

const steps = [
  "Знайомство та обговорення проєкту",
  "Узгодження деталей",
  "Монтаж та обробка",
  "Внесення правок",
  "Фінальна передача матеріалу",
];

const faqItems = [
  {
    question: "Скільки часу займає монтаж?",
    answer:
      "Залежить від тривалості, складності та кількості матеріалів. Короткі ролики зазвичай займають від 1 до 3 днів, YouTube-випуски або рекламні відео погоджуються індивідуально.",
  },
  {
    question: "Скільки правок входить у вартість?",
    answer:
      "У стандартну роботу входить один або два раунди правок залежно від формату. Перед стартом ми фіксуємо обсяг, щоб процес був прозорим.",
  },
  {
    question: "У яких форматах можна передати матеріали?",
    answer:
      "Можна передати файли через Google Drive, Dropbox, WeTransfer, Telegram або інший зручний сервіс. Готове відео експортується під потрібну платформу.",
  },
  {
    question: "Чи працюєте з короткими відео для соцмереж?",
    answer:
      "Так. Монтую Reels, Shorts, TikTok-ролики, рекламні креативи та серії коротких відео з урахуванням темпу платформи.",
  },
  {
    question: "Чи можна замовити терміновий монтаж?",
    answer:
      "Так, якщо в графіку є вільне вікно. Термінові задачі оцінюються окремо, бо потребують пріоритетної роботи.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
};

function SectionIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mb-10 max-w-3xl text-center md:mb-14"
    >
      {eyebrow ? (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#D6C4A8]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-[var(--font-manrope)] text-3xl font-semibold text-[#F5F5F5] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-5 text-base leading-8 text-[#BDBDBD] md:text-lg">
          {text}
        </p>
      ) : null}
    </motion.div>
  );
}

export function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 90]);
  const headerBlur = useTransform(scrollY, [0, 80], [0, 18]);
  const headerOpacity = useTransform(scrollY, [0, 80], [0.2, 0.82]);
  const headerBackdropFilter = useMotionTemplate`blur(${headerBlur}px)`;
  const headerBackgroundColor = useMotionTemplate`rgba(17, 17, 17, ${headerOpacity})`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="overflow-hidden bg-[#111111] text-[#F5F5F5]">
      <motion.header
        style={{
          backdropFilter: headerBackdropFilter,
          backgroundColor: headerBackgroundColor,
        }}
        className="fixed left-0 right-0 top-0 z-50 border-b border-white/10"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <a
            href="#home"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <span className="flex size-10 items-center justify-center border border-[#D6C4A8]/45 bg-[#1B1B1B] text-[#D6C4A8]">
              <Clapperboard size={19} />
            </span>
            <span className="font-[var(--font-manrope)] text-sm font-semibold uppercase tracking-[0.22em]">
              Відеомонтаж
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#BDBDBD] transition hover:text-[#D6C4A8]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#D6C4A8]/50 px-5 py-3 text-sm font-semibold text-[#F5F5F5] transition hover:border-[#D6C4A8] hover:bg-[#D6C4A8] hover:text-[#111111]"
            >
              Зв&apos;язатися
              <ArrowRight size={16} />
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
            onClick={() => setMenuOpen((value) => !value)}
            className="inline-flex size-11 items-center justify-center border border-white/15 bg-[#1B1B1B] text-[#F5F5F5] lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen ? (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-white/10 bg-[#111111]/95 px-5 py-5 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className="py-2 text-base text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#D6C4A8] px-5 py-3 text-sm font-bold text-[#111111]"
              >
                Зв&apos;язатися
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.nav>
        ) : null}
      </motion.header>

      <section
        id="home"
        className="noise-overlay relative min-h-screen overflow-hidden pt-20"
      >
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <Image
            src="/hero-studio.png"
            alt="Кінематографічна студія постпродакшену"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-55"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#111111_0%,rgba(17,17,17,0.88)_38%,rgba(17,17,17,0.42)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#111111] to-transparent" />
        <div className="cinematic-grid absolute inset-0 opacity-30" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-16 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 42 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-[var(--font-manrope)] text-4xl font-semibold leading-[1.05] text-[#F5F5F5] sm:text-5xl md:text-7xl"
            >
              Професійний відеомонтаж, який допомагає вашому контенту виділятися
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 max-w-2xl text-base leading-8 text-[#BDBDBD] sm:text-lg"
            >
              Створюю якісний відеоконтент для бізнесу, блогерів та особистих
              брендів. Від монтажу до фінальної обробки — беру на себе весь
              процес.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 bg-[#D6C4A8] px-7 py-4 text-sm font-bold text-[#111111] transition hover:bg-[#F5F5F5]"
              >
                Обговорити проєкт
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </a>
              <a
                href="https://t.me/KyivKstudio"
                className="inline-flex items-center justify-center gap-3 border border-white/15 bg-[#1B1B1B]/70 px-7 py-4 text-sm font-semibold text-[#F5F5F5] transition hover:border-[#D6C4A8] hover:text-[#D6C4A8]"
              >
                <MessageCircle size={18} />
                Написати в Telegram
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative px-5 py-24 sm:px-6 md:py-32 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75 }}
            className="relative min-h-[420px] overflow-hidden bg-[#1B1B1B]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(214,196,168,0.2),transparent_38%),linear-gradient(145deg,#1B1B1B,#111111)]" />
            <div className="absolute inset-x-8 top-10 h-40 border border-[#D6C4A8]/20 bg-black/20" />
            <div className="absolute bottom-0 left-1/2 h-[330px] w-[230px] -translate-x-1/2 rounded-t-full bg-[#D6C4A8]/16 shadow-[0_0_80px_rgba(214,196,168,0.18)]" />
            <div className="absolute bottom-12 left-1/2 h-28 w-52 -translate-x-1/2 border border-white/10 bg-[#111111]/75 backdrop-blur-md" />
            <div className="absolute bottom-20 left-1/2 flex -translate-x-1/2 items-center gap-3 text-[#D6C4A8]">
              <Clapperboard size={26} />
              <span className="text-sm font-semibold uppercase tracking-[0.24em]">
                Монтажер
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.08 }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#D6C4A8]">
              Про мене
            </p>
            <h2 className="font-[var(--font-manrope)] text-3xl font-semibold text-[#F5F5F5] sm:text-5xl">
              Про мене
            </h2>
            <p className="mt-6 text-base leading-8 text-[#BDBDBD] md:text-lg">
              Я допомагаю клієнтам перетворювати відзнятий матеріал на
              зрозумілий, емоційний і комерційно сильний контент для соціальних
              мереж, YouTube, презентацій та бізнесу. Працюю з темпом,
              драматургією, кольором, звуком і фінальною подачею, щоб відео не
              просто виглядало охайно, а виконувало свою задачу.
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {[
                "Досвід роботи",
                "Індивідуальний підхід",
                "Робота на результат",
                "Дотримання дедлайнів",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border border-white/10 bg-[#1B1B1B] p-4"
                >
                  <CheckCircle2 className="shrink-0 text-[#D6C4A8]" size={20} />
                  <span className="text-sm font-medium text-[#F5F5F5]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="services"
        className="bg-[#151515] px-5 py-24 sm:px-6 md:py-32 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Точна робота з кадром"
            title="Послуги"
            text="Закриваю окремі задачі або беру весь постпродакшен на себе: від відбору матеріалу до готового експорту під потрібну платформу."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: index * 0.04 }}
                  whileHover={{ y: -8 }}
                  className="group border border-white/10 bg-[#1B1B1B] p-6 transition hover:border-[#D6C4A8]/55 hover:bg-[#202020]"
                >
                  <div className="mb-7 flex size-12 items-center justify-center border border-[#D6C4A8]/35 text-[#D6C4A8] transition group-hover:bg-[#D6C4A8] group-hover:text-[#111111]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-[var(--font-manrope)] text-xl font-semibold text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#BDBDBD]">
                    {service.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionIntro eyebrow="Чіткий процес" title="Чому обирають мене" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: index * 0.05 }}
                  className="border border-white/10 bg-[#1B1B1B] p-6"
                >
                  <Icon className="mb-6 text-[#D6C4A8]" size={26} />
                  <h3 className="font-[var(--font-manrope)] text-xl font-semibold">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#BDBDBD]">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="work"
        className="bg-[#151515] px-5 py-24 sm:px-6 md:py-32 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Портфоліо"
            title="Приклади робіт"
            text="Для збереження конфіденційності клієнтів приклади робіт надсилаються особисто. Напишіть мені та отримайте добірку релевантних кейсів."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {[
              "Контент для брендів",
              "YouTube та експертні відео",
              "Reels, Shorts, реклама",
            ].map((title, index) => (
              <motion.article
                key={title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
                whileHover={{ y: -10, scale: 1.01 }}
                className="group relative min-h-[360px] overflow-hidden border border-white/10 bg-[#1B1B1B] p-6"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_0%,rgba(214,196,168,0.18),transparent_36%)] opacity-80" />
                <div className="absolute left-6 right-6 top-6 aspect-video border border-white/10 bg-[#111111]">
                  <div className="absolute inset-x-5 top-5 h-2 bg-[#D6C4A8]/30" />
                  <div className="absolute bottom-5 left-5 right-5 grid grid-cols-5 gap-2">
                    {Array.from({ length: 10 }).map((_, itemIndex) => (
                      <span
                        key={itemIndex}
                        className="h-5 bg-[#D6C4A8]/20"
                        style={{ opacity: 0.35 + itemIndex * 0.04 }}
                      />
                    ))}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex size-14 items-center justify-center rounded-full border border-[#D6C4A8]/45 text-[#D6C4A8] transition group-hover:bg-[#D6C4A8] group-hover:text-[#111111]">
                      <Play size={22} fill="currentColor" />
                    </span>
                  </div>
                </div>
                <div className="relative mt-52">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D6C4A8]">
                    {title}
                  </p>
                  <h3 className="mt-4 font-[var(--font-manrope)] text-2xl font-semibold">
                    Приклади робіт доступні за запитом
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#BDBDBD]">
                    Напишіть мені та отримайте добірку релевантних кейсів під
                    ваш формат.
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionIntro
            eyebrow="Від ідеї до фіналу"
            title="Як проходить співпраця"
          />
          <div className="relative">
            <div className="absolute left-5 top-0 hidden h-full w-px bg-[#D6C4A8]/25 md:block" />
            <div className="space-y-5">
              {steps.map((step, index) => (
                <motion.div
                  key={step}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.65, delay: index * 0.06 }}
                  className="relative grid gap-4 border border-white/10 bg-[#1B1B1B] p-5 md:grid-cols-[90px_1fr] md:items-center md:border-0 md:bg-transparent md:p-0"
                >
                  <div className="relative z-10 flex size-11 items-center justify-center border border-[#D6C4A8]/45 bg-[#111111] text-sm font-semibold text-[#D6C4A8]">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="border border-white/10 bg-[#1B1B1B] p-6 transition hover:border-[#D6C4A8]/45">
                    <h3 className="font-[var(--font-manrope)] text-xl font-semibold">
                      {step}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-6 md:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionIntro eyebrow="Запитання" title="Поширені запитання" />
          <div className="space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <motion.div
                  key={item.question}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.04 }}
                  className="border border-white/10 bg-[#1B1B1B]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-[var(--font-manrope)] text-base font-semibold text-[#F5F5F5] sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`shrink-0 text-[#D6C4A8] transition ${isOpen ? "rotate-180" : ""}`}
                      size={21}
                    />
                  </button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-7 text-[#BDBDBD] sm:text-base">
                      {item.answer}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative bg-[#151515] px-5 py-24 sm:px-6 md:py-32 lg:px-8"
      >
        <div className="absolute inset-0 cinematic-grid opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75 }}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#D6C4A8]">
              Контакти
            </p>
            <h2 className="font-[var(--font-manrope)] text-3xl font-semibold leading-tight text-[#F5F5F5] sm:text-5xl">
              Готові обговорити ваш проєкт?
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#BDBDBD] md:text-lg">
              Напишіть мені та отримайте консультацію щодо вашого відеопроєкту.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="https://t.me/KyivKstudio"
                aria-label="Написати в Telegram"
                className="inline-flex size-12 items-center justify-center border border-[#D6C4A8]/45 transition hover:bg-[#D6C4A8] hover:text-[#111111]"
              >
                <Send size={19} />
              </a>
              <a
                href="viber://chat?number=%2B380684758443"
                aria-label="Написати у Viber"
                className="inline-flex size-12 items-center justify-center border border-[#D6C4A8]/45 transition hover:bg-[#D6C4A8] hover:text-[#111111]"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href="tel:+380684758443"
                aria-label="Зателефонувати"
                className="inline-flex h-12 items-center justify-center gap-3 border border-[#D6C4A8]/45 px-4 text-sm font-semibold transition hover:bg-[#D6C4A8] hover:text-[#111111]"
              >
                <PhoneCall size={19} />
                <span>068 475 84 43</span>
              </a>
            </div>
          </motion.div>

          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="border border-white/10 bg-[#1B1B1B] p-5 sm:p-7"
          >
            <div className="grid gap-5">
              <label className="grid gap-2 text-sm font-medium text-[#F5F5F5]">
                Телефон або Telegram
                <input
                  name="contact"
                  type="text"
                  placeholder="+380 або @нік"
                  className="min-h-12 border border-white/10 bg-[#111111] px-4 text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#D6C4A8]"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#F5F5F5]">
                Опис проєкту
                <textarea
                  name="message"
                  rows={6}
                  placeholder="Коротко опишіть формат, задачу та бажані терміни"
                  className="resize-none border border-white/10 bg-[#111111] px-4 py-3 text-[#F5F5F5] outline-none transition placeholder:text-[#777777] focus:border-[#D6C4A8]"
                />
              </label>
              <button
                type="submit"
                className="group inline-flex min-h-13 items-center justify-center gap-3 bg-[#D6C4A8] px-6 py-4 text-sm font-bold text-[#111111] transition hover:bg-[#F5F5F5]"
              >
                Надіслати заявку
                <Send
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </button>
            </div>
          </motion.form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#111111] px-5 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-[#BDBDBD] md:flex-row md:items-center md:justify-between">
          <div>
            <p>© 2021. Усі права захищено.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://t.me/KyivKstudio"
              aria-label="Написати в Telegram"
              className="inline-flex size-11 items-center justify-center border border-white/10 transition hover:border-[#D6C4A8] hover:text-[#D6C4A8]"
            >
              <Send size={18} />
            </a>
            <a
              href="viber://chat?number=%2B380684758443"
              aria-label="Написати у Viber"
              className="inline-flex size-11 items-center justify-center border border-white/10 transition hover:border-[#D6C4A8] hover:text-[#D6C4A8]"
            >
              <MessageCircle size={19} />
            </a>
            <a
              href="tel:+380684758443"
              aria-label="Зателефонувати"
              className="inline-flex size-11 items-center justify-center border border-white/10 transition hover:border-[#D6C4A8] hover:text-[#D6C4A8]"
            >
              <PhoneCall size={18} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
