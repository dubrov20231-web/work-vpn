import { useState } from "react";
import "./App.css";

function Icon({ name, size = 22 }) {
  const paths = {
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    crown: <path d="m2 8 5 4 5-8 5 8 5-4-2 12H4L2 8Z" />,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    headset: <><path d="M3 13v-2a9 9 0 0 1 18 0v2" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" /></>,
    arrow: <><path d="M5 12h14M13 5l7 7-7 7" /></>,
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" /></>,
    cards: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18M7 15h4" /></>,
    connect: <><circle cx="12" cy="12" r="9" /><path d="M8 12h8M12 8v8" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    back: <><path d="m15 18-6-6 6-6" /><path d="M9 12h12" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    star: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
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

const features = [
  {
    icon: "bolt",
    title: "Высокая скорость",
    text: "Комфортная работа в сети",
  },
  {
    icon: "shield",
    title: "Защита данных",
    text: "Дополнительная приватность",
  },
  {
    icon: "globe",
    title: "Свобода доступа",
    text: "Удобное управление подключением",
  },
  {
    icon: "headset",
    title: "Поддержка",
    text: "Помощь по вопросам сервиса",
  },
];

const tabs = [
  { id: "home", label: "Главная", icon: "home" },
  { id: "plans", label: "Тарифы", icon: "cards" },
  { id: "connect", label: "Подключение", icon: "connect" },
  { id: "profile", label: "Профиль", icon: "user" },
];

export default function App() {
  const [page, setPage] = useState("home");

  const tg = window.Telegram?.WebApp;

  if (tg) {
    tg.ready();
    tg.expand();
  }

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {page === "home" && (
        <>
          <header className="hero">
            <div className="hero-stars" />

            <div className="brand-lockup">
              <div className="brand-mark">W</div>
              <div className="brand-name">
                WORK<span>.</span>VPN
              </div>
              <div className="brand-caption">YOUR DIGITAL FREEDOM</div>
            </div>

            <button className="notification-button" aria-label="Уведомления">
              <Icon name="bell" size={23} />
              <span className="notification-dot" />
            </button>

            <div className="earth-wrap">
              <div className="earth-atmosphere" />
              <img
                className="earth-image"
                src="https://hi-news.ru/wp-content/uploads/2016/06/Zemlya.jpg"
                alt="Планета Земля"
              />
              <div className="earth-bottom-fade" />
            </div>

            <div className="hero-bottom-glow" />
          </header>

          <section className="content">
            <div className="welcome-row">
              <div>
                <span className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</span>
                <h2>Добро пожаловать</h2>
              </div>
              <div className="online-status">
                <span />
                Сервис
              </div>
            </div>

            <article className="premium-card">
              <div className="premium-orbit orbit-one" />
              <div className="premium-orbit orbit-two" />

              <div className="premium-copy">
                <div className="premium-pill">
                  <Icon name="crown" size={16} />
                  <span>PREMIUM</span>
                </div>

                <h1>WORK Premium</h1>
                <p>
                  Больше возможностей.
                  <br />
                  Больше свободы.
                </p>

                <button
                  className="primary-button"
                  onClick={() => setPage("plans")}
                >
                  Выбрать подписку
                  <Icon name="arrow" size={20} />
                </button>
              </div>

              <div className="premium-symbol">
                <Icon name="crown" size={88} />
              </div>

              <div className="premium-card-label">
                WORK.VPN <span>MEMBERSHIP</span>
              </div>
            </article>

            <div className="section-heading">
              <div>
                <span className="eyebrow">ПРЕИМУЩЕСТВА</span>
                <h2>Всё необходимое</h2>
              </div>
              <span className="section-count">04</span>
            </div>

            <section className="feature-grid">
              {features.map((feature, index) => (
                <button
                  className="feature-card"
                  key={feature.title}
                  onClick={() => setPage("connect")}
                >
                  <span className="feature-top">
                    <span className="feature-icon">
                      <Icon name={feature.icon} size={25} />
                    </span>
                    <span className="feature-number">
                      0{index + 1}
                    </span>
                  </span>

                  <strong>{feature.title}</strong>
                  <small>{feature.text}</small>
                  <span className="feature-arrow">↗</span>
                </button>
              ))}
            </section>

            <button
              className="promo-banner"
              onClick={() => setPage("plans")}
            >
              <span className="promo-copy">
                <span className="eyebrow">WORK.VPN EXPERIENCE</span>
                <strong>Твой мир.</strong>
                <strong className="promo-blue">Твои правила.</strong>
                <span className="promo-link">
                  Подробнее <Icon name="arrow" size={17} />
                </span>
              </span>
              <span className="promo-globe">
                <Icon name="globe" size={90} />
              </span>
            </button>

            <div className="home-footer">
              <span>WORK.VPN</span>
              <span>PREMIUM DIGITAL EXPERIENCE</span>
            </div>
          </section>
        </>
      )}

      {page !== "home" && (
        <section className="subpage">
          <div className="subpage-top">
            <button
              className="back-button"
              onClick={() => setPage("home")}
            >
              <Icon name="back" size={20} />
              На главную
            </button>
            <div className="subpage-logo">
              WORK<span>.</span>VPN
            </div>
          </div>

          {page === "plans" && (
            <>
              <span className="eyebrow">WORK.VPN MEMBERSHIP</span>
              <h1 className="subpage-title">Тарифы</h1>
              <p className="subpage-description">
                Выбери подходящий вариант подписки.
              </p>

              <div className="plan-card">
                <div className="plan-card-top">
                  <div className="premium-pill">
                    <Icon name="crown" size={15} />
                    PREMIUM
                  </div>
                  <span className="plan-badge">РЕКОМЕНДУЕМ</span>
                </div>
                <h2>WORK Premium</h2>
                <p>Премиальный доступ к возможностям сервиса.</p>
                <div className="plan-divider" />
                <div className="plan-benefit">
                  <Icon name="check" size={17} /> Управление подпиской
                </div>
                <div className="plan-benefit">
                  <Icon name="check" size={17} /> Удобный личный кабинет
                </div>
                <div className="plan-benefit">
                  <Icon name="check" size={17} /> Поддержка пользователей
                </div>
                <button className="primary-button" onClick={() => setPage("connect")}>
                  Продолжить <Icon name="arrow" size={19} />
                </button>
              </div>
              <p className="demo-caption">
                Демонстрационный интерфейс. Подключение оплаты появится после настройки сервиса.
              </p>
            </>
          )}

          {page === "connect" && (
            <>
              <span className="eyebrow">WORK.VPN</span>
              <h1 className="subpage-title">Подключение</h1>
              <p className="subpage-description">
                Здесь будет отображаться информация о подключении.
              </p>
              <div className="info-card">
                <div className="info-icon"><Icon name="connect" size={28} /></div>
                <h2>Пока не подключено</h2>
                <p>Раздел подключения будет активирован после настройки сервиса.</p>
                <span className="coming-soon">СКОРО</span>
              </div>
            </>
          )}

          {page === "profile" && (
            <>
              <span className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</span>
              <h1 className="subpage-title">Профиль</h1>
              <p className="subpage-description">
                Информация о твоём аккаунте.
              </p>
              <div className="info-card profile-card">
                <div className="profile-avatar">
                  <Icon name="user" size={34} />
                </div>
                <h2>{tg?.initDataUnsafe?.user?.first_name || "Пользователь"}</h2>
                <p>
                  {tg?.initDataUnsafe?.user?.username
                    ? `@${tg.initDataUnsafe.user.username}`
                    : "WORK.VPN account"}
                </p>
                <div className="plan-divider" />
                <div className="profile-line">
                  <span>Статус аккаунта</span>
                  <strong>Создан</strong>
                </div>
                <div className="profile-line">
                  <span>Подписка</span>
                  <strong>Не активна</strong>
                </div>
              </div>
            </>
          )}
        </section>
      )}

      <nav className="bottom-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-item ${page === tab.id ? "active" : ""}`}
            onClick={() => setPage(tab.id)}
          >
            <Icon name={tab.icon} size={22} />
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </main>
  );
}