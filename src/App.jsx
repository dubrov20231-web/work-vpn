import { useEffect, useState } from "react";
import "./App.css";

function Icon({ name, size = 22 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" /></>,
    plans: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" /><path d="M4 6h16M8 10h8M8 14h5" /></>,
    connect: <><circle cx="12" cy="12" r="9" /><path d="M8 12h8m-3-3 3 3-3 3" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    crown: <><path d="m2 8 5 4 5-8 5 8 5-4-2 12H4L2 8Z" /><path d="M4 16h16" /></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    headset: <><path d="M3 13v-2a9 9 0 0 1 18 0v2" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" /><path d="M17 19c0 2-2 3-5 3" /></>,
    arrow: <><path d="M5 12h14M13 5l7 7-7 7" /></>,
    back: <><path d="m15 18-6-6 6-6" /><path d="M9 12h12" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.arrow}
    </svg>
  );
}

const tabs = [
  { id: "home", label: "Главная", icon: "home" },
  { id: "plans", label: "Тарифы", icon: "plans" },
  { id: "connect", label: "Мои ключи", icon: "connect" },
  { id: "profile", label: "Профиль", icon: "user" },
];

const features = [
  { icon: "bolt", title: "Личный кабинет", text: "Информация об аккаунте" },
  { icon: "shield", title: "Мои ключи", text: "Просмотр доступных ключей" },
  { icon: "globe", title: "Удобный интерфейс", text: "Всё в одном месте" },
  { icon: "headset", title: "Поддержка", text: "Связь с командой" },
];

function Brand({ compact = false }) {
  return (
    <div className={`brand ${compact ? "brand-compact" : ""}`}>
      <div className="brand-symbol">W</div>
      <div className="brand-wordmark">WORK<span>.</span>VPN</div>
      {!compact && <div className="brand-caption">PREMIUM DIGITAL EXPERIENCE</div>}
    </div>
  );
}

function Header({ title, subtitle, onBack }) {
  return (
    <header className="page-header">
      {onBack ? (
        <button className="icon-button" onClick={onBack} aria-label="Назад">
          <Icon name="back" />
        </button>
      ) : (
        <Brand compact />
      )}
      <div className="header-text">
        <span>{title}</span>
        {subtitle && <small>{subtitle}</small>}
      </div>
      <button className="icon-button notification-button" aria-label="Уведомления">
        <Icon name="bell" />
        <i />
      </button>
    </header>
  );
}

function HomePage({ go }) {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-glow hero-glow-a" />
        <div className="hero-glow hero-glow-b" />
        <div className="hero-stars">
          <i /><i /><i /><i /><i /><i /><i />
        </div>

        <Header title="ТВОЁ ПРОСТРАНСТВО" subtitle="Добро пожаловать в WORK.VPN" />

        <div className="hero-center">
          <Brand />
          <div className="hero-status">
            <span className="status-dot" />
            PREMIUM DIGITAL SERVICE
          </div>
        </div>

        <div className="hero-bottom-line">
          <span>WORK WITHOUT LIMITS</span>
          <span className="hero-line" />
          <span>01 / 04</span>
        </div>
      </section>

      <section className="page-content home-content">
        <article className="premium-card">
          <div className="premium-card-glow" />
          <div className="premium-top">
            <span className="premium-label">
              <Icon name="crown" size={17} /> PREMIUM ACCESS
            </span>
            <span className="premium-index">01</span>
          </div>
          <div className="premium-main">
            <div>
              <h1>WORK <span>Premium</span></h1>
              <p>Всё в одном месте.<br />Больше свободы.</p>
            </div>
            <div className="premium-emblem">
              <Icon name="crown" size={43} />
            </div>
          </div>
          <button className="button-primary" onClick={() => go("plans")}>
            Выбрать подписку <Icon name="arrow" size={19} />
          </button>
          <div className="premium-card-foot">
            <span>WORK.VPN MEMBERSHIP</span>
            <span>EXCLUSIVE EXPERIENCE</span>
          </div>
        </article>

        <div className="section-heading">
          <div>
            <span className="eyebrow">ПРЕИМУЩЕСТВА</span>
            <h2>Всё необходимое</h2>
          </div>
          <span className="section-count">04 FEATURES</span>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-card-top">
                <div className="feature-icon"><Icon name={feature.icon} size={24} /></div>
                <span>0{index + 1}</span>
              </div>
              <strong>{feature.title}</strong>
              <small>{feature.text}</small>
            </article>
          ))}
        </div>

        <button className="promo-card" onClick={() => go("connect")}>
          <div className="promo-decoration">W</div>
          <div className="promo-copy">
            <span className="eyebrow">YOUR DIGITAL SPACE</span>
            <strong>WORK.VPN</strong>
            <small>Технологии для нового уровня</small>
          </div>
          <span className="promo-arrow"><Icon name="arrow" size={22} /></span>
        </button>
      </section>
    </>
  );
}

function PlansPage({ go }) {
  const plans = [
    { name: "1 месяц", price: "299 ₽", note: "Для знакомства", tag: "" },
    { name: "3 месяца", price: "799 ₽", note: "Выгодный выбор", tag: "POPULAR" },
    { name: "12 месяцев", price: "2 499 ₽", note: "Максимум выгоды", tag: "BEST VALUE" },
  ];

  return (
    <section className="inner-page">
      <Header title="ТАРИФЫ" subtitle="Выбери свой уровень возможностей" onBack={() => go("home")} />
      <div className="inner-intro">
        <span className="eyebrow">WORK MEMBERSHIP</span>
        <h1>Твой доступ.<br /><span>Твои правила.</span></h1>
        <p>Выбери подходящий вариант подписки WORK.VPN.</p>
      </div>
      <div className="plans-list">
        {plans.map((plan, index) => (
          <article className={`plan-card ${index === 1 ? "plan-featured" : ""}`} key={plan.name}>
            <div className="plan-top">
              <span className="plan-number">0{index + 1} / PLAN</span>
              {plan.tag && <span className="plan-tag">{plan.tag}</span>}
            </div>
            <h2>{plan.name}</h2>
            <p>{plan.note}</p>
            <div className="plan-price">{plan.price}</div>
            <button className="button-secondary" onClick={() => go("profile")}>
              Выбрать тариф <Icon name="arrow" size={18} />
            </button>
          </article>
        ))}
      </div>
      <p className="demo-disclaimer">Демонстрационные тарифы интерфейса. Оплата пока не подключена.</p>
    </section>
  );
}

function ConnectPage({ go }) {
  return (
    <section className="inner-page">
      <Header title="МОИ КЛЮЧИ" subtitle="Информация о ключах" onBack={() => go("home")} />
      <div className="connect-visual">
        <div className="connect-ring ring-one" />
        <div className="connect-ring ring-two" />
        <div className="connect-core"><Icon name="shield" size={54} /></div>
        <span className="connect-status"><i /> НЕТ АКТИВНЫХ КЛЮЧЕЙ</span>
      </div>
      <div className="connect-panel">
        <span className="eyebrow">MY KEYS</span>
        <h1>Твои<br /><span>ключи</span></h1>
        <p>Здесь будут отображаться данные твоих ключей.</p>
        <div className="connect-info">
          <div><span>Статус</span><strong>Нет ключей</strong></div>
          <div><span>Сервис</span><strong>WORK.VPN</strong></div>
        </div>
        <div className="demo-disclaimer">Демонстрационный экран. Выдача ключей не подключена.</div>
      </div>
    </section>
  );
}

function ProfilePage({ go, authStatus, profile }) {
  const displayName = profile?.name || "Пользователь WORK";
  const username = profile?.username ? `@${profile.username}` : "Аккаунт WORK.VPN";
  const statusText = ({ verified: "Telegram подтверждён", pending: "Проверяем…", rejected: "Открой приложение заново", error: "Ошибка соединения", unavailable: "Открой приложение через Telegram" })[authStatus];

  return (
    <section className="inner-page">
      <Header title="ПРОФИЛЬ" subtitle="Твой личный кабинет" onBack={() => go("home")} />
      <div className="profile-card">
        <div className="profile-avatar"><Icon name="user" size={38} /></div>
        <span className="eyebrow">WORK ACCOUNT</span>
        <h1 style={{ color: "#e5efff" }}>{displayName}</h1>
        <p>{username}</p>
        <p>{statusText}</p>
        <div className="profile-badge"><Icon name="crown" size={16} /> STANDARD ACCOUNT</div>
      </div>

      <div className="section-heading profile-heading">
        <div><span className="eyebrow">ACCOUNT DETAILS</span><h2 style={{ color: "#e5efff" }}>Мой аккаунт</h2></div>
      </div>

      <div className="profile-options">
        <div className="profile-option"><span><Icon name="plans" /> Подписка</span><strong>Не активна</strong></div>
        <div className="profile-option"><span><Icon name="clock" /> Дата регистрации (тест)</span><strong>{profile?.createdAt && Number.isFinite(Date.parse(profile.createdAt)) ? new Date(profile.createdAt).toLocaleDateString("ru-RU", { timeZone: "UTC" }) : "—"}</strong></div>
        <div className="profile-option"><span><Icon name="headset" /> Поддержка</span><a href="https://t.me/Work_Vpn_Support" style={{ color: "inherit" }}>Написать</a></div>
      </div>
      <button className="button-secondary profile-plans-button" onClick={() => go("plans")}>
        Посмотреть тарифы <Icon name="arrow" size={18} />
      </button>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [authStatus, setAuthStatus] = useState("pending");

  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const tg = window.Telegram?.WebApp;
    tg?.ready();
    tg?.expand();
    const initData = tg?.initData;
    if (!initData) { setAuthStatus("unavailable"); return; }
    const controller = new AbortController();
    async function verify() {
      try {
        const response = await fetch("https://work-vpn-bot-production.up.railway.app/auth/telegram", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ initData }),
          cache: "no-store",
          signal: controller.signal
        });
        const result = await response.json();
        if (controller.signal.aborted) return;
        if (response.ok && result.authenticated === true) {
          const user = JSON.parse(new URLSearchParams(initData).get("user") || "null");
          setProfile({ name: [user?.first_name, user?.last_name].filter(Boolean).join(" "), username: user?.username, createdAt: result.mode === "test" && typeof result.created_at === "string" ? result.created_at : null });
          setAuthStatus("verified");
        } else {
          setAuthStatus(response.status === 401 ? "rejected" : "error");
        }
      } catch {
        if (!controller.signal.aborted) setAuthStatus("error");
      }
    }
    verify();
    return () => controller.abort();
  }, []);

  return (
    <main className="app-shell">
      <div className="background-glow" />
      {page === "home" && <HomePage go={setPage} />}
      {page === "plans" && <PlansPage go={setPage} />}
      {page === "connect" && <ConnectPage go={setPage} />}
      {page === "profile" && <ProfilePage go={setPage} authStatus={authStatus} profile={profile} />}

      <nav className="bottom-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item ${page === tab.id ? "active" : ""}`}
            onClick={() => setPage(tab.id)}
          >
            <Icon name={tab.icon} size={22} />
            <span>{tab.label}</span>
            {page === tab.id && <i className="nav-indicator" />}
          </button>
        ))}
      </nav>
    </main>
  );
}
