"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Phone, User } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

/**
 * What the agent sounds like, for the three cards that sell a phone line:
 * the car service, the clinic and the shop floor.
 *
 * One page for three products on purpose. The capability is the same in all
 * three -- it answers, it reads the real schedule or the real stock, it books,
 * and it stops at the edge of what it is allowed to decide. Only the script
 * differs, so a reader comparing them is comparing their own business, not
 * three different pages.
 *
 * Every conversation here is written, not recorded: the callers, the cars, the
 * doctors, the prices and the stock are invented. The notes down the side are
 * the point of the page -- they say where each answer came from, and the last
 * note in every script is the agent handing the call to a person. That
 * boundary is the offer as much as the booking is.
 */

type Turn = {
  who: "client" | "agent";
  text: string;
  /** Where this answer came from, or why the agent refused to give one. */
  note?: string;
};

type Scenario = {
  key: ScenarioKey;
  tab: string;
  /** Who is calling and what the agent already knows when it picks up. */
  caller: string;
  turns: readonly Turn[];
  /** What exists after the call ends. */
  readonly after: readonly string[];
};

const SCENARIO_KEYS = ["service", "clinic", "shop"] as const;
type ScenarioKey = (typeof SCENARIO_KEYS)[number];

const copy = {
  en: {
    back: "All agents",
    eyebrow: "Sample call",
    title: "What the agent sounds like on the phone.",
    intro:
      "Three calls, one agent. It answers on your number, reads your real schedule and your real stock, books the slot and writes it where your team already looks. The notes beside the lines say where each answer came from — and where the agent stops and hands the call to a person.",
    badge: "Written conversations · invented customers",
    client: "Caller",
    agent: "Agent",
    afterTitle: "What exists when the call ends",
    disclaimer:
      "These conversations are written for this page. The callers, the cars, the doctors, the prices and the stock are invented, nothing here is a recording of a real customer, and the page is not connected to a phone line. The working agent answers on your number and with your data.",
    ctaText: "Want to hear it on your own line?",
    cta: "Request a consultation",
    scenarios: [
      {
        key: "service",
        tab: "Car service",
        caller:
          "An existing customer calls the workshop at 20:40, after closing. The number is in the base: Camry 2.5, 2019, last service 11 months ago.",
        turns: [
          {
            who: "client",
            text: "Hi — my Camry needs a service. When can I come in?",
          },
          {
            who: "agent",
            text: "Good evening! Is this the 2019 Camry, plate 123 ABC 02?",
            note: "Recognised the number and pulled up the car, so the caller is not asked to spell out what the workshop already knows.",
          },
          { who: "client", text: "That's the one." },
          {
            who: "agent",
            text: "Then it is the 60,000 service: oil, filters and a brake check. Tomorrow I have 9:30 and 14:00 free, and Thursday from 16:00.",
            note: "Slots come from the bay schedule and the working hours, not from a guess — the ones it offers are the ones that exist.",
          },
          {
            who: "client",
            text: "Tomorrow at 9:30. And how much if the pads need replacing?",
          },
          {
            who: "agent",
            text: "The price for pads is for the technician to say once he has looked — it cannot be judged over the phone. I will put the service on the order, and he will check the pads at reception and call you before any work starts.",
            note: "Does not price a repair and does not diagnose. That rule is in the agent's instructions, not in the way the question was asked.",
          },
          { who: "client", text: "Fine, go ahead." },
          {
            who: "agent",
            text: "Booked: tomorrow, 9:30, bay 2, service advisor Askhat. I will send a confirmation tomorrow evening.",
            note: "The booking is written into the workshop's own system the moment it is agreed.",
          },
          {
            who: "client",
            text: "One more thing — can I pay for it in instalments?",
          },
          {
            who: "agent",
            text: "That one is for the manager. I am passing it on now, and he will call you back within the hour.",
            note: "Outside the rules it was given, the agent does not improvise: it hands the call to a person and says so.",
          },
        ],
        after: [
          "A booking for 9:30 tomorrow, bay 2, in the workshop's own system",
          "A confirmation to the customer the evening before",
          "A task for the manager: instalments, call back within the hour",
        ],
      },
      {
        key: "clinic",
        tab: "Clinic",
        caller:
          "A new caller, Saturday morning, the front desk is not staffed. The clinic has three cardiologists, each with their own hours.",
        turns: [
          { who: "client", text: "Hello, I would like to see a cardiologist." },
          {
            who: "agent",
            text: "Hello! Dr. Saule K. sees patients Monday to Friday. The nearest openings are tomorrow at 11:20 and at 15:40.",
            note: "Reads one doctor's schedule, so the slot it offers cannot collide with another booking.",
          },
          {
            who: "client",
            text: "Tomorrow at 11:20. Do I need to prepare for anything?",
          },
          {
            who: "agent",
            text: "An ECG needs no preparation. If you are also having blood taken, come without eating beforehand.",
            note: "Answers from the clinic's own patient notes, not from general knowledge.",
          },
          {
            who: "client",
            text: "I have had a pressure in my chest for two days. Is that dangerous?",
          },
          {
            who: "agent",
            text: "I cannot answer that — symptoms are for a doctor to judge. If the pain is severe or spreading to your arm, call 103 now. I am keeping your appointment for tomorrow and asking the front desk to call you back straight away.",
            note: "Never answers a health question. Names the emergency number and escalates to a person at once.",
          },
          {
            who: "agent",
            text: "Booked: tomorrow, 11:20, room 4, Dr. Saule K. I will remind you the evening before.",
            note: "The appointment and the reminder are set before the call ends.",
          },
        ],
        after: [
          "An appointment for 11:20 tomorrow with the right doctor",
          "A reminder the evening before, which is what fills the empty slots",
          "An urgent task for the front desk: call this patient back now",
        ],
      },
      {
        key: "shop",
        tab: "Shop floor",
        caller:
          "A message to the shop at 23:10. Nobody is on the floor; the stock is what it is.",
        turns: [
          {
            who: "client",
            text: "Hi, do you have a robot vacuum that mops as well?",
          },
          {
            who: "agent",
            text: "Two of them, both in stock: one at 189,900 ₸ and one at 134,900 ₸.",
            note: "Price and availability come from your stock, so the answer is not “should be in, call tomorrow”.",
          },
          {
            who: "client",
            text: "There was a third one on your site. What about that?",
          },
          {
            who: "agent",
            text: "That one is out at the moment. The next delivery is Thursday — I can put one aside when it arrives and message you.",
            note: "Says a date, not “soon”, because the delivery is in the same system.",
          },
          {
            who: "client",
            text: "Hold the cheaper one for me, I will come in tonight.",
          },
          {
            who: "agent",
            text: "Held until tomorrow evening, reservation 4821. The floor has it.",
            note: "The reservation is real: it reaches the shop floor, not an inbox nobody reads.",
          },
          {
            who: "client",
            text: "And if I take twenty for the office, what discount can you do?",
          },
          {
            who: "agent",
            text: "I do not negotiate prices — that is for a salesperson. I am passing your request on, and someone will call you in the morning with an offer for twenty units.",
            note: "Does not invent a discount. A corporate order is a human's decision, and the agent says so plainly.",
          },
        ],
        after: [
          "A reservation on the floor, held until tomorrow evening",
          "A note to message the caller when Thursday's delivery lands",
          "A task for a salesperson: twenty units, call in the morning",
        ],
      },
    ],
  },

  ru: {
    back: "Все агенты",
    eyebrow: "Учебный разговор",
    title: "Как агент разговаривает по телефону.",
    intro:
      "Три звонка, один агент. Он отвечает на вашем номере, смотрит в ваше расписание и ваши остатки, записывает и пишет об этом туда, куда ваши сотрудники и так смотрят. Пометки рядом с репликами говорят, откуда взялся ответ — и где агент останавливается и передаёт звонок человеку.",
    badge: "Разговоры написаны · клиенты вымышлены",
    client: "Клиент",
    agent: "Агент",
    afterTitle: "Что осталось после звонка",
    disclaimer:
      "Разговоры написаны для этой страницы. Клиенты, машины, врачи, цены и остатки придуманы, записей настоящих звонков здесь нет, и к телефонии эта страница не подключена. Рабочий агент отвечает на вашем номере и с вашими данными.",
    ctaText: "Хотите услышать это на своей линии?",
    cta: "Оставить заявку",
    scenarios: [
      {
        key: "service",
        tab: "Автосервис",
        caller:
          "Звонок в 20:40, сервис уже закрыт. Номер есть в базе: Camry 2.5, 2019 год, последнее ТО 11 месяцев назад.",
        turns: [
          {
            who: "client",
            text: "Здравствуйте, нужно ТО на Камри. Когда можно подъехать?",
          },
          {
            who: "agent",
            text: "Добрый вечер! Это Камри 2019 года, госномер 123 ABC 02?",
            note: "Узнал номер и поднял машину из базы — клиенту не нужно пересказывать то, что сервис про него уже знает.",
          },
          { who: "client", text: "Да, она." },
          {
            who: "agent",
            text: "Тогда подходит ТО-60: масло, фильтры и проверка тормозов. Завтра свободно в 9:30 и в 14:00, в четверг — после 16:00.",
            note: "Окна берутся из расписания постов и часов работы: агент предлагает то время, которое действительно есть.",
          },
          {
            who: "client",
            text: "Давайте завтра в 9:30. А сколько будет, если колодки менять?",
          },
          {
            who: "agent",
            text: "Цену по колодкам скажет мастер после осмотра — по телефону это не определить. Поставлю в заказ-наряд ТО, а колодки мастер посмотрит на приёмке и позвонит вам до начала работ.",
            note: "Не называет цену ремонта и не ставит диагноз. Это правило в инструкции агента, а не случайность формулировки.",
          },
          { who: "client", text: "Хорошо, записывайте." },
          {
            who: "agent",
            text: "Записал: завтра, 9:30, пост 2, мастер-приёмщик Асхат. Накануне вечером пришлю подтверждение.",
            note: "Запись появляется в системе сервиса сразу, а не после того, как администратор разберёт заметки.",
          },
          {
            who: "client",
            text: "И ещё: в рассрочку заплатить можно?",
          },
          {
            who: "agent",
            text: "Это уже к администратору. Передаю сейчас, он перезвонит в течение часа.",
            note: "За рамками своих правил агент не выдумывает: он передаёт звонок человеку и честно говорит об этом.",
          },
        ],
        after: [
          "Запись на завтра, 9:30, пост 2 — в системе сервиса",
          "Подтверждение клиенту накануне вечером",
          "Задача администратору: рассрочка, перезвонить в течение часа",
        ],
      },
      {
        key: "clinic",
        tab: "Медклиника",
        caller:
          "Новый человек, суббота, утро, на ресепшене никого. В клинике три кардиолога, у каждого своё расписание.",
        turns: [
          {
            who: "client",
            text: "Здравствуйте, хочу записаться к кардиологу.",
          },
          {
            who: "agent",
            text: "Здравствуйте! Сауле К. принимает с понедельника по пятницу. Ближайшее — завтра в 11:20 и в 15:40.",
            note: "Смотрит расписание конкретного врача, поэтому предложенное окно не столкнётся с чужой записью.",
          },
          {
            who: "client",
            text: "Завтра в 11:20. Нужно к приёму как-то готовиться?",
          },
          {
            who: "agent",
            text: "К ЭКГ готовиться не нужно. Если будете сдавать кровь — приходите натощак.",
            note: "Отвечает по памятке клиники, а не по общим знаниям из интернета.",
          },
          {
            who: "client",
            text: "У меня вторые сутки давит в груди. Это опасно?",
          },
          {
            who: "agent",
            text: "На это я ответить не могу — симптомы должен оценивать врач. Если боль сильная или отдаёт в руку, звоните 103 прямо сейчас. Запись на завтра оставляю и прошу администратора перезвонить вам немедленно.",
            note: "Про здоровье не отвечает никогда. Называет номер скорой и сразу поднимает человека.",
          },
          {
            who: "agent",
            text: "Записала: завтра, 11:20, кабинет 4, Сауле К. Напомню накануне вечером.",
            note: "Запись и напоминание созданы до того, как разговор закончился.",
          },
        ],
        after: [
          "Запись на завтра, 11:20, к нужному врачу",
          "Напоминание накануне вечером — именно оно и заполняет окна",
          "Срочная задача администратору: перезвонить этому человеку сейчас",
        ],
      },
      {
        key: "shop",
        tab: "Торговый зал",
        caller:
          "Сообщение в магазин в 23:10. В зале никого, остатки — какие есть.",
        turns: [
          {
            who: "client",
            text: "Здравствуйте, есть робот-пылесос, который ещё и моет?",
          },
          {
            who: "agent",
            text: "Есть два, оба в наличии: один за 189 900 ₸, второй за 134 900 ₸.",
            note: "Цена и наличие берутся из ваших остатков — вместо «вроде был, перезвоните завтра».",
          },
          {
            who: "client",
            text: "А третий, который на сайте был?",
          },
          {
            who: "agent",
            text: "Его сейчас нет. Ближайший привоз в четверг — могу отложить, когда придёт, и написать вам.",
            note: "Называет дату, а не «скоро»: поставка в той же системе, что и остатки.",
          },
          {
            who: "client",
            text: "Отложите тот, что дешевле, заеду сегодня вечером.",
          },
          {
            who: "agent",
            text: "Отложил до завтрашнего вечера, бронь 4821. В зале её видят.",
            note: "Бронь настоящая: она доходит до зала, а не в почту, которую никто не читает.",
          },
          {
            who: "client",
            text: "А если возьму двадцать штук на компанию, какая скидка будет?",
          },
          {
            who: "agent",
            text: "Про скидку я не торгуюсь — это к продавцу. Передаю вашу просьбу, утром вам позвонят с предложением на двадцать штук.",
            note: "Скидку не придумывает. Корпоративный заказ — решение человека, и агент прямо это говорит.",
          },
        ],
        after: [
          "Бронь в зале до завтрашнего вечера",
          "Пометка написать клиенту, когда в четверг придёт поставка",
          "Задача продавцу: двадцать штук, позвонить утром",
        ],
      },
    ],
  },
} as const;

function isScenarioKey(value: string): value is ScenarioKey {
  return (SCENARIO_KEYS as readonly string[]).includes(value);
}

export default function CallDemo() {
  const { lang } = useLanguage();
  const t = lang === "ru" ? copy.ru : copy.en;
  const [active, setActive] = useState<ScenarioKey>("service");

  // A card on the home page links straight to its own conversation, e.g.
  // /call-demo#clinic. The hash is read once the page is interactive, which
  // keeps this page static -- a search param would make it render on demand.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (isScenarioKey(hash)) setActive(hash);
  }, []);

  const scenarios = t.scenarios as readonly Scenario[];
  const scenario = scenarios.find((s) => s.key === active) ?? scenarios[0];

  return (
    <section className="bg-gray-50 py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden />
          {t.back}
        </Link>

        <p className="mt-8 text-xs font-medium uppercase tracking-wide text-gray-500">
          {t.eyebrow}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          {t.title}
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-gray-700">{t.intro}</p>
        <p className="mt-4 inline-flex rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-600">
          {t.badge}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {scenarios.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActive(s.key)}
              aria-pressed={s.key === active}
              className={
                s.key === active
                  ? "rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white"
                  : "rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:border-gray-400"
              }
            >
              {s.tab}
            </button>
          ))}
        </div>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-gray-600">
          {scenario.caller}
        </p>

        <ol className="mt-6 space-y-4">
          {scenario.turns.map((turn, index) => (
            <li
              key={`${scenario.key}-${index}`}
              className={
                turn.who === "agent"
                  ? "rounded-xl border border-gray-200 bg-white p-4"
                  : "rounded-xl border border-gray-200 bg-gray-100 p-4"
              }
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                {turn.who === "agent" ? (
                  <Phone className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                ) : (
                  <User className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                )}
                {turn.who === "agent" ? t.agent : t.client}
              </div>
              <p className="mt-2 leading-relaxed text-gray-900">{turn.text}</p>
              {turn.note && (
                <p className="mt-3 border-l-2 border-gray-300 pl-3 text-sm leading-relaxed text-gray-600">
                  {turn.note}
                </p>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6">
          <p className="text-sm font-medium text-gray-500">{t.afterTitle}</p>
          <ul className="mt-3 space-y-2">
            {scenario.after.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-gray-800">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          <p className="text-gray-700">{t.ctaText}</p>
          <a
            href="#consultation"
            className="inline-flex items-center rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            {t.cta}
          </a>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-gray-500">
          {t.disclaimer}
        </p>
      </div>
    </section>
  );
}
