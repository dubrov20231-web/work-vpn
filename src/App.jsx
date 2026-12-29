
import { useState } from "react";
import "./App.css";

function Icon({ name, size = 28 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    crown: <><path d="m2 8 5 4 5-8 5 8 5-4-2 12H4L2 8Z" /><path d="M4 16h16" /></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18M5 6h14M5 18h14" /></>,
    headset: <><path d="M3 13v-2a9 9 0 0 1 18 0v2" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" /><path d="M17 19c0 2-2 3-5 3" /></>,
    arrow: <><path d="M5 12h14M13 5l7 7-7 7" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.7-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.7 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    back: <><path d="m15 18-6-6 6-6" /><path d="M9 12h12" /></>,
  };

  return <svg {...common}>{paths[name] || paths.arrow}</svg>;
}

const features = [
  { icon: "bolt", title: "Высокая скорость", text: "Быстрое соединение" },
  { icon: "shield", title: "Максимальная безопасность", text: "Ваши данные под защитой" },
  { icon: "globe", title: "Доступ к любому контенту", text: "Без ограничений" },
  { icon: "headset", title: "24/7 Поддержка", text: "Мы всегда рядом" },
];

const tabs = [
  { id: "home", label: "Главная", icon: "home" },
  { id: "statistics", label: "Статистика", icon: "chart" },
  { id: "settings", label: "Настройки", icon: "settings" },
  { id: "profile", label: "Профиль", icon: "user" },
];

export default function App() {
  const [page, setPage] = useState("home");

  const openPlans = () => setPage("plans");

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {page === "home" ? (
        <>
          <header className="hero">
            <button className="notification-button" aria-label="Уведомления">
              <Icon name="bell" size={27} />
            </button>

            <div className="brand-lockup">
              <div className="brand-mark">W</div>
              <div className="brand-name">WORK<span>.</span>VPN</div>
            </div>

            <div className="earth">
              <div className="earth-glow" />
              <div className="earth-surface" />
            </div>
          </header>

          <section className="content">
            <article className="premium-card">
              <div className="premium-copy">
                <div className="premium-pill">
                  <Icon name="crown" size={19} />
                  <span>Premium</span>
                </div>
                <h1>WORK Premium</h1>
                <p>Больше возможностей<br />для вашей работы</p>
                <button className="primary-button" onClick={openPlans}>
                  Оформить подписку
                  <Icon name="arrow" size={25} />
                </button>
              </div>
              <div className="crown-art" aria-hidden="true">♛</div>
              <div className="card-orbit" />
            </article>

            <section className="feature-grid">
              {features.map((feature) => (
                <button
                  className="feature-card"
                  key={feature.title}
                  onClick={() => setPage("settings")}
                >
                  <span className={`feature-icon ${feature.icon}`}>
                    <Icon name={feature.icon} size={48} />
                  </span>
                  <span className="feature-copy">
                    <strong>{feature.title}</strong>
                    <small>{feature.text}</small>
                  </span>
                  <span className="feature-chevron">›</span>
                </button>
              ))}
            </section>

            <button className="promo-banner" onClick={openPlans}>
              <span className="promo-copy">
                <strong>WORK.VPN</strong>
                <small>Быстрее. Безопаснее. Лучше.</small>
                <span className="promo-arrow"><Icon name="arrow" size={24} /></span>
              </span>
              <span className="rocket-art" aria-hidden="true">🚀</span>
            </button>
          </section>
        </>
      ) : (
        <section className="subpage">
          <button className="back-button" onClick={() => setPage("home")}>
            <Icon name="back" size={22} /> На главную
          </button>
          <div className="subpage-logo">WORK<span>.</span>VPN</div>
          <div className="subpage-panel">
            <div className="premium-pill"><Icon name="crown" size={18} /> Premium</div>
            <h1>{page === "plans" ? "WORK Premium" : tabs.find((tab) => tab.id === page)?.label}</h1>
            <p>
              {page === "plans"
                ? "Выберите подходящий вариант подписки."
                : "Раздел демонстрационного интерфейса WORK.VPN."}
            </p>
            {page === "plans" && (
              <div className="demo-notice">
                Здесь будет отображаться информация о тарифах.
              </div>
            )}
          </div>
        </section>
      )}

      <nav className="bottom-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item ${page === tab.id ? "active" : ""}`}
            onClick={() => setPage(tab.id)}
          >
            <Icon name={tab.icon} size={31} />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}
