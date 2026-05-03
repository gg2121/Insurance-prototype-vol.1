import React from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  Grid2X2,
  Headphones,
  Home,
  Send,
  ShieldCheck,
  Sparkles,
  Umbrella,
  WalletCards,
  Wifi,
  Zap
} from "lucide-react";
import achievementBuilder from "./assets/achievement-builder.png";
import achievementCoverage from "./assets/achievement-coverage.png";
import achievementSavings from "./assets/achievement-savings.png";
import apartmentInsurance from "./assets/apartment-insurance-bubble.png";
import constructorCubes from "./assets/constructor-cubes.png";
import financeWallet from "./assets/finance-wallet.png";
import healthHeart from "./assets/health-heart.png";
import homeHouse from "./assets/home-house.png";
import primeBadge from "./assets/prime-badge.png";
import travelSuitcases from "./assets/travel-suitcases.png";
import "./styles.css";

type Screen = "dashboard" | "analytics" | "chat" | "offer" | "category" | "constructor" | "prime";
type PurchaseEvent = {
  id: number;
  title: string;
  month: string;
  x: number;
  y: number;
  value: number;
};

type Sector = {
  title: string;
  price: string;
  image: string;
  tone: string;
  detail: string;
  status: "protected" | "missing";
  coverage: number;
  trend: string;
};

const baseSectors: Sector[] = [
  {
    title: "Здоровье",
    price: "от 490 ₽/мес",
    tone: "mint",
    image: healthHeart,
    detail: "Консультации, диагностика и экстренная помощь без лишней суеты.",
    status: "missing",
    coverage: 0,
    trend: "0%"
  },
  {
    title: "Жильё",
    price: "от 350 ₽/мес",
    tone: "home",
    image: homeHouse,
    detail: "Защита квартиры, ремонта и ответственности перед соседями.",
    status: "missing",
    coverage: 0,
    trend: "0%"
  },
  {
    title: "Финансы",
    price: "от 290 ₽/мес",
    tone: "wallet",
    image: financeWallet,
    detail: "Помощь при мошенничестве, списаниях и потере карты.",
    status: "missing",
    coverage: 0,
    trend: "0%"
  },
  {
    title: "Путешествия",
    price: "от 190 ₽/мес",
    tone: "travel",
    image: travelSuitcases,
    detail: "Медицина, задержки и срочная поддержка в поездке.",
    status: "missing",
    coverage: 0,
    trend: "0%"
  }
];

const achievements = [
  { title: "Первые шаги", value: "0/3", tag: "начать", image: achievementSavings },
  { title: "Полис собран", value: "0", tag: "скоро", image: achievementBuilder },
  { title: "Защита", value: "0%", tag: "новое", image: achievementCoverage }
];

const actions = [
  { title: "Узнать о страховках", icon: <ShieldCheck /> },
  { title: "Страховой случай", icon: <FileText /> },
  { title: "Задать вопрос", icon: <CircleHelp /> }
];

function App() {
  const [screen, setScreen] = React.useState<Screen>("dashboard");
  const [activeSector, setActiveSector] = React.useState<Sector>(baseSectors[0]);
  const [tab, setTab] = React.useState("Главный");
  const [score, setScore] = React.useState(0);
  const [saved, setSaved] = React.useState(0);
  const [completed, setCompleted] = React.useState(0);
  const [primeActive, setPrimeActive] = React.useState(false);
  const [healthBoost, setHealthBoost] = React.useState(false);
  const [pulse, setPulse] = React.useState(false);
  const [purchaseEvents, setPurchaseEvents] = React.useState<PurchaseEvent[]>([]);

  const sectors = React.useMemo(() => {
    return baseSectors.map((sector) => {
      if (sector.title !== "Здоровье" || !healthBoost) return sector;
      return { ...sector, status: "protected" as const, coverage: 37, trend: "+37%" };
    });
  }, [healthBoost]);

  const go = (next: Screen, sector?: Sector) => {
    if (sector) setActiveSector(sector);
    setScreen(next);
  };

  const improveProgress = (amount = 6, title = "Оформлена защита", value = 420) => {
    const nextIndex = purchaseEvents.length;
    setScore((value) => Math.min(100, value + amount));
    setSaved((current) => current + value);
    setCompleted((value) => Math.min(5, value + 1));
    setPurchaseEvents((events) => [
      ...events,
      {
        id: Date.now(),
        title,
        month: ["Фев", "Мар", "Апр", "Май", "Июн"][Math.min(nextIndex, 4)],
        x: [45, 105, 165, 230, 294][Math.min(nextIndex, 4)],
        y: [104, 82, 62, 38, 14][Math.min(nextIndex, 4)],
        value
      }
    ]);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 900);
  };

  return (
    <main className="stage">
      <motion.section className="phone" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
        <div className="speaker" />
        <div className="screen">
          <StatusBar />
          <AnimatePresence mode="wait">
            {screen === "dashboard" ? (
              <motion.div key="dashboard" className="page-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="content">
                  <Header primeActive={primeActive} />
                  <HeroCard saved={saved} completed={completed} pulse={pulse} events={purchaseEvents} onOpen={() => go("analytics")} />
                  <AchievementsShowcase score={score} />
                  <AssistantPanel onOpen={() => go("chat")} />
                  <OfferCard onOpen={() => go("offer")} />
                  <ProtectionSectors sectors={sectors} onOpen={(sector) => go("category", sector)} />
                  <PromoRows onConstructor={() => go("constructor")} onPrime={() => go("prime")} />
                  <Benefits />
                </div>
                <BottomNav tab={tab} setTab={setTab} openChat={() => go("chat")} />
              </motion.div>
            ) : (
              <motion.div
                key={screen}
                className="app-page"
                initial={{ opacity: 0, scale: 0.97, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 18 }}
                transition={{ type: "spring", stiffness: 170, damping: 23 }}
              >
                {screen === "analytics" && <AnalyticsPage score={score} saved={saved} events={purchaseEvents} onBack={() => setScreen("dashboard")} />}
                {screen === "chat" && <ChatPage onBack={() => setScreen("dashboard")} />}
                {screen === "offer" && <OfferPage onBack={() => setScreen("dashboard")} onSuccess={() => improveProgress(7, "Страховка квартиры", 420)} />}
                {screen === "category" && (
                  <CategoryPage
                    sector={activeSector}
                    healthBoost={healthBoost}
                    onBack={() => setScreen("dashboard")}
                    onHealthSuccess={() => {
                      setHealthBoost(true);
                      improveProgress(8, "Опция здоровья", 360);
                    }}
                  />
                )}
                {screen === "constructor" && <ConstructorPage onBack={() => setScreen("dashboard")} onSuccess={() => improveProgress(10, "Пакет конструктора", 640)} />}
                {screen === "prime" && (
                  <PrimePage
                    onBack={() => setScreen("dashboard")}
                    onActivate={() => {
                      setPrimeActive(true);
                      improveProgress(5, "СберПрайм", 280);
                    }}
                  />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </main>
  );
}

function StatusBar() {
  return (
    <div className="status">
      <span>9:41</span>
      <div className="status-icons">
        <span className="signal"><i /><i /><i /><i /></span>
        <Wifi size={15} strokeWidth={2.6} />
        <span className="battery"><b /></span>
      </div>
    </div>
  );
}

function Header({ primeActive }: { primeActive: boolean }) {
  return (
    <header className="header">
      <h1>Страхование</h1>
      <div className="header-actions">
        <motion.button className="round-icon" whileTap={{ scale: 0.9 }} aria-label="Уведомления">
          <Bell size={23} />
          <span className="dot top" />
        </motion.button>
        <motion.button className="avatar" whileTap={{ scale: 0.92 }} aria-label="Профиль">
          {primeActive && <motion.span className="crown" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>♛</motion.span>}
          <span>👨🏻</span>
          <i />
        </motion.button>
      </div>
    </header>
  );
}

function HeroCard({
  saved,
  completed,
  pulse,
  events,
  onOpen
}: {
  saved: number;
  completed: number;
  pulse: boolean;
  events: PurchaseEvent[];
  onOpen: () => void;
}) {
  return (
    <motion.button className="hero-card card" onClick={onOpen} whileTap={{ scale: 0.985 }} layoutId="hero-analytics">
      <Confetti />
      <div className="hero-left">
        <span className="label">Моя выгода от защиты</span>
        <motion.strong animate={pulse ? { scale: [1, 1.06, 1] } : {}}>
          {saved.toLocaleString("ru-RU")} ₽
        </motion.strong>
        <span className="green">0 ₽ за май</span>
        <Chart events={events} />
      </div>
      <div className="hero-right">
        <h2>Начнём защиту</h2>
        <p>Выберите первую сферу, и приложение покажет понятный маршрут</p>
        <span className="pill">Как это работает? <ChevronRight size={17} /></span>
        <ShieldArt />
      </div>
    </motion.button>
  );
}

function AchievementsShowcase({ score }: { score: number }) {
  return (
    <section className="achievement-showcase">
      <div className="section-title compact">
        <h2>Достижения</h2>
        <button>Все</button>
      </div>
      <div className="hero-stats achievements" aria-hidden="true">
        {achievements.map((item, index) => (
          <span className="achievement-card trophy-only" key={item.title} title={`${item.title}: ${index === 2 ? `${score}%` : item.value}`}>
            <img src={item.image} alt="" />
          </span>
        ))}
      </div>
    </section>
  );
}

function Chart({ events }: { events: PurchaseEvent[] }) {
  const [cursor, setCursor] = React.useState(76);
  const [activeEvent, setActiveEvent] = React.useState<PurchaseEvent | null>(null);
  const x = (cursor / 100) * 320;
  const y = Math.max(8, Math.min(122, 120 - (cursor / 100) * 145 + Math.sin(cursor / 11) * 13));
  const slideCursor = (event: React.PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    setCursor(Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <div className="chart interactive-chart" style={{ ["--cursor" as string]: `${cursor}%` }} onPointerMove={slideCursor} onPointerDown={slideCursor} onClick={(e) => e.stopPropagation()}>
      <svg viewBox="0 0 320 150" preserveAspectRatio="none">
        <defs>
          <linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6dde22" stopOpacity="0.42" /><stop offset="1" stopColor="#20c9e9" stopOpacity="0" /></linearGradient>
          <linearGradient id="line" x1="0" x2="1"><stop offset="0" stopColor="#27c9ee" /><stop offset="0.55" stopColor="#19c55e" /><stop offset="1" stopColor="#64df15" /></linearGradient>
          <linearGradient id="lineGlow" x1="0" x2="1"><stop offset="0" stopColor="#b9fff5" /><stop offset="0.5" stopColor="#eaff85" /><stop offset="1" stopColor="#b8ffdc" /></linearGradient>
          <clipPath id="cursorClip"><rect x={Math.max(0, x - 34)} y="-35" width="68" height="190" rx="18" /></clipPath>
        </defs>
        <path d="M0 120 C25 103 28 100 50 102 C74 82 92 75 112 61 C136 76 143 79 160 57 C175 38 183 56 197 51 C223 36 239 25 258 18 C279 4 294 -12 320 -28 L320 150 L0 150 Z" fill="url(#area)" />
        <motion.path d="M0 120 C25 103 28 100 50 102 C74 82 92 75 112 61 C136 76 143 79 160 57 C175 38 183 56 197 51 C223 36 239 25 258 18 C279 4 294 -12 320 -28" fill="none" stroke="url(#line)" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.25, ease: "easeOut" }} />
        <path d="M0 120 C25 103 28 100 50 102 C74 82 92 75 112 61 C136 76 143 79 160 57 C175 38 183 56 197 51 C223 36 239 25 258 18 C279 4 294 -12 320 -28" fill="none" stroke="url(#lineGlow)" strokeWidth="8" strokeLinecap="round" clipPath="url(#cursorClip)" opacity="0.9" />
        <line x1={x} x2={x} y1="0" y2="132" stroke="#dffff4" strokeWidth="2" strokeDasharray="5 5" />
        <motion.polyline className="bolt" points={`${x - 8},${y + 11} ${x + 1},${y - 1} ${x - 2},${y + 16} ${x + 12},${y - 8} ${x + 4},${y + 5}`} fill="none" stroke="#f7ff67" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" animate={{ opacity: [0.35, 1, 0.55] }} transition={{ duration: 0.8, repeat: Infinity }} />
        <circle cx={x} cy={y} r="12" fill="rgba(255,255,255,0.58)" stroke="#baff7d" strokeWidth="3" />
        <circle cx={x} cy={y} r="4" fill="#10d84d" />
        {events.map((event) => (
          <g key={event.id} onPointerEnter={() => setActiveEvent(event)} onPointerLeave={() => setActiveEvent(null)}>
            <circle cx={event.x} cy={event.y} r="9" fill="#fff" stroke="#0fc456" strokeWidth="4" />
            <circle cx={event.x} cy={event.y} r="3" fill="#0fc456" />
          </g>
        ))}
      </svg>
      {activeEvent && (
        <div className="chart-tooltip" style={{ left: `${(activeEvent.x / 320) * 100}%`, top: `${Math.max(4, activeEvent.y - 28)}px` }}>
          {activeEvent.title}
        </div>
      )}
      <div className="months"><span>Фев</span><span>Мар</span><span>Апр</span><span>Май</span><span>Июн</span></div>
    </div>
  );
}

function useCountdown(initialSeconds: number) {
  const [seconds, setSeconds] = React.useState(initialSeconds);
  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setSeconds((value) => (value > 0 ? value - 1 : initialSeconds));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [initialSeconds]);
  const h = Math.floor(seconds / 3600).toString().padStart(2, "0");
  const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function ShieldArt() {
  return <div className="shield-art" aria-hidden="true"><div className="shield-shape"><Check size={54} strokeWidth={5} /></div></div>;
}

function Confetti() {
  return <div className="confetti" aria-hidden="true">{Array.from({ length: 14 }).map((_, index) => <i key={index} />)}</div>;
}

function SuccessParticles() {
  return <div className="success-particles">{Array.from({ length: 24 }).map((_, index) => <i key={index} />)}</div>;
}

function AssistantPanel({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.section className="assistant-card card" onClick={onOpen} whileTap={{ scale: 0.985 }}>
      <div className="giga-orb"><span>GIGA<br />CHAT</span></div>
      <div className="assistant-actions">
        <h2>Что будем делать?</h2>
        {actions.map((action) => (
          <button key={action.title} className="action-row" onClick={onOpen}>
            <span className="teal-icon">{action.icon}</span>
            <b>{action.title}</b>
            <ChevronRight />
          </button>
        ))}
      </div>
    </motion.section>
  );
}

function OfferCard({ onOpen }: { onOpen: () => void }) {
  const countdown = useCountdown(23 * 3600 + 45 * 60 + 12);
  return (
    <section className="offer-showcase">
      <motion.button className="offer-card card" onClick={onOpen} whileTap={{ scale: 0.985 }} layoutId="offer-card">
        <Confetti />
        <div>
          <span className="tag">Только для тебя</span>
          <h2>−15% на страховку квартиры</h2>
          <p>Предложение действует<br />ещё <span>{countdown}</span></p>
        </div>
        <div className="bubble-room"><img src={apartmentInsurance} alt="" /></div>
      </motion.button>
      <div className="offer-dots" aria-hidden="true"><i className="active" /><i /><i /></div>
    </section>
  );
}

function ProtectionSectors({ sectors, onOpen }: { sectors: Sector[]; onOpen: (sector: Sector) => void }) {
  return (
    <section className="sector-section">
      <div className="section-title"><h2>Твоя защита по сферам</h2><button>Смотреть всё</button></div>
      <div className="sector-scroll">
        {sectors.map((sector) => (
          <motion.button className={`sector-card ${sector.tone}`} key={sector.title} onClick={() => onOpen(sector)} whileTap={{ scale: 0.96 }}>
            <b>{sector.title}</b>
            <span className="sector-icon"><img src={sector.image} alt="" /></span>
            <span className={`coverage-status ${sector.status}`}>{sector.status === "protected" ? "Защищено" : "Нет защиты"}</span>
            <span className="coverage-bar"><i style={{ width: `${sector.coverage}%` }} /></span>
            <small>{sector.coverage}% · {sector.price}</small>
          </motion.button>
        ))}
      </div>
      <motion.button className="featured-sector card" onClick={() => onOpen(sectors[0])} whileTap={{ scale: 0.985 }}>
        <div>
          <span className="feature-kicker">Ключевая сфера</span>
          <h3>Здоровье под защитой</h3>
          <p>{sectors[0].coverage}% покрытия. Можно добавить первую опцию.</p>
          <span className="feature-actions"><b>Улучшить</b><small>Подробнее</small></span>
        </div>
        <span className="feature-visual"><img src={healthHeart} alt="" /><i className="hotspot one" /><i className="hotspot two" /></span>
      </motion.button>
    </section>
  );
}

function PromoRows({ onConstructor, onPrime }: { onConstructor: () => void; onPrime: () => void }) {
  return (
    <div className="promo-grid">
      <motion.button className="promo-card" onClick={onConstructor} whileTap={{ scale: 0.97 }}>
        <span className="promo-image"><img src={constructorCubes} alt="" /></span>
        <span><b>Полис<br />конструктор</b><small>Соберите свою защиту из нужных опций</small></span>
        <ChevronRight />
      </motion.button>
      <motion.button className="promo-card" onClick={onPrime} whileTap={{ scale: 0.97 }}>
        <span className="promo-image prime-image"><img src={primeBadge} alt="" /></span>
        <span><b>СберПрайм</b><small>Выгоды и сервисы для вашей защиты</small></span>
        <ChevronRight />
      </motion.button>
    </div>
  );
}

function Benefits() {
  const items = [
    { icon: <ShieldCheck />, text: <>До <b>20%</b> скидка<br />на страховые продукты</> },
    { icon: <WalletCards />, text: <>Кешбэк до <b>10%</b><br />за оплату страховок</> },
    { icon: <Headphones />, text: <>Телемедицина<br />и консультации <b>24/7</b></> },
    { icon: <Umbrella />, text: <>Комплексная защита<br />для всей семьи в одном полисе</> }
  ];
  return (
    <section className="benefits card">
      <h2>Выгоды с подпиской СберПрайм и Полис Конструктор</h2>
      <div>{items.map((item, index) => <motion.button key={index} whileTap={{ scale: 0.94 }}>{item.icon}<span>{item.text}</span></motion.button>)}</div>
    </section>
  );
}

function BottomNav({ tab, setTab, openChat }: { tab: string; setTab: (tab: string) => void; openChat: () => void }) {
  const tabs = [
    { title: "Главный", icon: <Home /> },
    { title: "Платежи", icon: <Zap /> },
    { title: "GIGA", icon: null },
    { title: "История", icon: <Clock3 /> },
    { title: "Сервисы", icon: <Grid2X2 /> }
  ];
  return (
    <nav className="bottom-nav">
      {tabs.map((item) => (
        <motion.button key={item.title} className={tab === item.title ? "active" : ""} whileTap={{ scale: 0.9 }} onClick={() => item.title === "GIGA" ? openChat() : setTab(item.title)}>
          {item.title === "GIGA" ? <span className="mini-giga">GIGA<br />CHAT</span> : item.icon}
          <small>{item.title === "GIGA" ? "" : item.title}</small>
        </motion.button>
      ))}
    </nav>
  );
}

function PageHeader({ title, subtitle, onBack, dark = false }: { title: string; subtitle?: string; onBack: () => void; dark?: boolean }) {
  return (
    <header className={`page-header ${dark ? "dark" : ""}`}>
      <button onClick={onBack} aria-label="Назад"><ChevronLeft /></button>
      <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
    </header>
  );
}

function AnalyticsPage({ score, saved, events, onBack }: { score: number; saved: number; events: PurchaseEvent[]; onBack: () => void }) {
  return (
    <div className="analytics-page page-scroll">
      <PageHeader title="Мой прогресс защиты" subtitle="Первые шаги в страховании" onBack={onBack} dark />
      <motion.section className="analytics-hero" layoutId="hero-analytics">
        <div className="progress-orbit" style={{ ["--score" as string]: `${score}%` }}><b>{score}%</b><span>готово</span></div>
        <div><h1>{saved.toLocaleString("ru-RU")} ₽</h1><p>Начните с одной сферы защиты</p></div>
      </motion.section>
      <section className="analytics-grid">
        <div className="analytics-card wide">
          <span>Рост выгоды</span>
          <AnalyticsLine events={events} />
        </div>
        <div className="analytics-card">
          <span>Снижение риска</span>
          <b>{events.length ? `−${Math.min(28, events.length * 7)}%` : "0%"}</b>
          <small>после подключения</small>
        </div>
        <div className="analytics-card">
          <span>Изменение покрытия</span>
          <BarSet events={events} />
        </div>
      </section>
      <section className="activity-card">
        <h3>Активность</h3>
        {(events.length ? events.map((event) => `${event.month}: ${event.title}`) : ["Открыт раздел страхования", "Подготовлены рекомендации", "Выберите первую сферу"]).map((item, index) => <p key={item}><i>{index + 1}</i>{item}</p>)}
      </section>
      <section className="insight-row">
        <div><b>{score}%</b><span>{events.length ? "покрытие растёт" : "покрытие пока не подключено"}</span></div>
        <div><b>{Math.max(0, 4 - events.length)}</b><span>сферы ждут настройки</span></div>
      </section>
    </div>
  );
}

function AnalyticsLine({ events }: { events: PurchaseEvent[] }) {
  return (
    <svg className="analytics-line" viewBox="0 0 280 130" preserveAspectRatio="none">
      <path d="M0 95 C35 60 48 95 78 62 S130 42 158 68 S210 22 280 30 L280 130 L0 130 Z" fill="rgba(105,255,177,.2)" />
      <path d="M0 95 C35 60 48 95 78 62 S130 42 158 68 S210 22 280 30" fill="none" stroke="#74ff74" strokeWidth="6" strokeLinecap="round" />
      <path d="M0 110 C48 100 78 83 105 86 S150 102 178 76 S230 56 280 58" fill="none" stroke="#7f6bff" strokeWidth="5" strokeLinecap="round" opacity=".85" />
      {events.map((event) => <circle key={event.id} cx={(event.x / 320) * 280} cy={event.y + 10} r="5" fill="#dfff73" stroke="#0fc456" strokeWidth="3" />)}
    </svg>
  );
}

function BarSet({ events }: { events: PurchaseEvent[] }) {
  const heights = [8, 8, 8, 8, 8, 8].map((base, index) => Math.min(95, base + Math.max(0, events.length - index) * 16));
  return <div className="bar-set">{heights.map((height, index) => <i key={`${height}-${index}`} style={{ height: `${height}%` }}><span>{height}%</span></i>)}</div>;
}

function ChatPage({ onBack }: { onBack: () => void }) {
  const [messages, setMessages] = React.useState([
    { from: "bot", text: "Привет! Я помогу разобраться в страховках, страховом случае и первых шагах защиты." }
  ]);
  const [input, setInput] = React.useState("");
  const send = (text = input) => {
    if (!text.trim()) return;
    setMessages((items) => [...items, { from: "user", text }, { from: "bot", text: "Я подготовил мягкий маршрут: начните со здоровья или жилья, а потом соберите пакет." }]);
    setInput("");
  };

  return (
    <div className="chat-page">
      <PageHeader title="GigaChat" subtitle="Помощник по страхованию" onBack={onBack} />
      <div className="chat-avatar"><div className="mini-giga">GIGA<br />CHAT</div></div>
      <div className="quick-chips">{["Узнать о страховках", "Страховой случай", "Задать вопрос", "Проверить защиту", "Сравнить полисы"].map((item) => <button key={item} onClick={() => send(item)}>{item}</button>)}</div>
      <div className="messages">
        <AnimatePresence>{messages.map((message, index) => <motion.p key={index} className={message.from} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{message.text}</motion.p>)}</AnimatePresence>
      </div>
      <div className="chat-input"><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Спросите о защите" /><button onClick={() => send()}><Send size={18} /></button></div>
    </div>
  );
}

function OfferPage({ onBack, onSuccess }: { onBack: () => void; onSuccess: () => void }) {
  const [agreeData, setAgreeData] = React.useState(false);
  const [agreeTerms, setAgreeTerms] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const activate = () => {
    if (!agreeData || !agreeTerms) return;
    setSuccess(true);
    onSuccess();
  };

  return (
    <div className="offer-page page-scroll">
      {success && <SuccessParticles />}
      <PageHeader title="Страхование квартиры" subtitle="Персональное предложение · −15%" onBack={onBack} />
      <motion.section className="offer-detail-top" layoutId="offer-card">
        <img src={apartmentInsurance} alt="" />
        <div><span>Ограниченное предложение</span><h1>−15% на защиту квартиры</h1><p>Жильё, ремонт, соседи и экстренная помощь в одном полисе.</p></div>
      </motion.section>
      <InfoList items={["Ущерб и бытовые аварии", "Ответственность перед соседями", "Быстрая помощь по случаю", "Скидка закреплена сегодня"]} />
      <label className="check-row"><input type="checkbox" checked={agreeData} onChange={(e) => setAgreeData(e.target.checked)} />Согласен на обработку данных</label>
      <label className="check-row"><input type="checkbox" checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} />Принимаю условия страхования</label>
      {success && <div className="success-note">Защита подключена. Прогресс обновлён.</div>}
      <button className="sticky-cta" disabled={!agreeData || !agreeTerms} onClick={success ? onBack : activate}>{success ? "Продолжить" : "Активировать защиту"}</button>
    </div>
  );
}

function InfoList({ items }: { items: string[] }) {
  return <section className="info-list">{items.map((item) => <p key={item}><Check size={17} />{item}</p>)}</section>;
}

function CategoryPage({ sector, healthBoost, onBack, onHealthSuccess }: { sector: Sector; healthBoost: boolean; onBack: () => void; onHealthSuccess: () => void }) {
  const isHealth = sector.title === "Здоровье";
  const [selected, setSelected] = React.useState<string[]>([]);
  const [agree, setAgree] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const options = ["Дополнительная консультация", "Экстренная помощь", "Стоматология", "Семейное покрытие", "Расширенная диагностика"];
  const toggle = (item: string) => setSelected((items) => items.includes(item) ? items.filter((x) => x !== item) : [...items, item]);
  const activate = () => {
    if (!selected.length || !agree) return;
    setSuccess(true);
    onHealthSuccess();
  };

  return (
    <div className="category-page page-scroll">
      {success && <SuccessParticles />}
      <PageHeader title={`${sector.title}: защита`} subtitle={sector.status === "missing" ? "Покрытие ещё не подключено" : "Покрытие активно"} onBack={onBack} />
      <section className={`category-hero ${sector.tone}`}>
        <img src={sector.image} alt="" />
        <div><h1>{sector.title}</h1><p>{sector.detail}</p><span>{healthBoost && isHealth ? 37 : sector.coverage}% покрытия</span></div>
      </section>
      <section className="product-list">
        <h3>Ваши продукты</h3>
        {sector.status === "missing" ? <p className="empty-state">В этой категории пока нет подключенной защиты.</p> : <InfoList items={["Базовая защита · активно", "Умная рекомендация · доступно"]} />}
      </section>
      {isHealth && (
        <section className="option-list">
          <h3>Дополнительные опции</h3>
          {options.map((item) => <label key={item} className="option-row"><input type="checkbox" checked={selected.includes(item)} onChange={() => toggle(item)} /><span>{item}</span></label>)}
          <label className="check-row"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />Принимаю условия подключения</label>
          {success && <div className="success-note">Защита здоровья улучшена.</div>}
        </section>
      )}
      <button className="sticky-cta" disabled={isHealth && (!selected.length || !agree)} onClick={isHealth ? (success ? onBack : activate) : onBack}>{success ? "На главный экран" : isHealth ? "Подтвердить и подключить" : "Посмотреть варианты"}</button>
    </div>
  );
}

function ConstructorPage({ onBack, onSuccess }: { onBack: () => void; onSuccess: () => void }) {
  const services = ["Консультация врача", "Защита ремонта", "Антифрод", "Помощь в поездке", "Автозащита"];
  const [selected, setSelected] = React.useState<string[]>([]);
  const [upgrading, setUpgrading] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const next = 42 + selected.length * 6;
  const toggle = (item: string) => setSelected((items) => items.includes(item) ? items.filter((x) => x !== item) : [...items, item]);
  const activate = () => {
    if (!selected.length) return;
    setUpgrading(true);
    window.setTimeout(() => {
      setUpgrading(false);
      setDone(true);
      onSuccess();
    }, 1700);
  };

  return (
    <div className="constructor-page page-scroll">
      <PageHeader title="Полис конструктор" subtitle="Соберите личный пакет защиты" onBack={onBack} />
      <section className="constructor-top"><img src={constructorCubes} alt="" /><div><b>0% → {selected.length * 8}%</b><span>ожидаемая защита</span></div></section>
      <section className="service-grid">{services.map((item) => <button key={item} className={selected.includes(item) ? "selected" : ""} onClick={() => toggle(item)}><Check size={16} /><b>{item}</b><small>+ польза</small></button>)}</section>
      <section className="benefit-calc"><h3>Откроется</h3><p>+5% кешбэк</p>{selected.length >= 3 && <p>Персональный купон</p>}<small>Добавьте опцию поездки для бонуса баланса</small></section>
      {done && <section className="success-summary"><h2>Защита улучшена</h2><p>0% → {selected.length * 8}%</p><span>Кешбэк · Купон · Бонус баланса</span></section>}
      <button className="sticky-cta" disabled={!selected.length} onClick={done ? onBack : activate}>{done ? "На главный экран" : "Активировать пакет"}</button>
      <AnimatePresence>{upgrading && <UpgradeOverlay />}</AnimatePresence>
    </div>
  );
}

function UpgradeOverlay() {
  return (
    <motion.div className="upgrade-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div className="upgrade-card" initial={{ scale: 0.55, rotateY: 35 }} animate={{ scale: [0.65, 1.12, 1], rotateY: [35, 0, 0] }} transition={{ duration: 1.2 }}>
        <img src={constructorCubes} alt="" />
        <h2>Защита улучшена</h2>
      </motion.div>
      <SuccessParticles />
    </motion.div>
  );
}

function PrimePage({ onBack, onActivate }: { onBack: () => void; onActivate: () => void }) {
  const [active, setActive] = React.useState(false);
  const activate = () => {
    setActive(true);
    onActivate();
  };
  return (
    <div className="prime-page page-scroll">
      {active && <SuccessParticles />}
      <PageHeader title="Выгоды СберПрайм" subtitle="Дополнительная ценность в страховании и сервисах" onBack={onBack} />
      <section className="prime-top"><img src={primeBadge} alt="" /><h1>До 15 000 ₽ выгоды в год</h1></section>
      <InfoList items={["Повышенный кешбэк за страховки", "Скидки на выбранные полисы", "Приоритетная поддержка", "Партнёрские предложения", "Персональные страховые предложения"]} />
      {active && <div className="success-note">Премиум-доступ открыт. Аватар улучшен.</div>}
      <button className="sticky-cta" onClick={active ? onBack : activate}>{active ? "На главный экран" : "Получить все выгоды"}</button>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
