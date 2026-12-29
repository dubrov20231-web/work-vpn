
import { useState } from 'react'
import './App.css'

const tg = window.Telegram?.WebApp
tg?.ready()
tg?.expand()

function App() {
  const [page, setPage] = useState('home')

  const user = tg?.initDataUnsafe?.user
  const username = user?.first_name || 'Пользователь'

  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <div className="brandLogo">W</div>
          <span>WORK<span className="brandBlue">.VPN</span></span>
        </div>
        <div className="userName">{username}</div>
      </header>

      <section className="dashboard">
        {page === 'home' && (
          <>
            <div className="welcome">
              <span className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</span>
              <h1>Добро пожаловать,<br />{username}</h1>
              <p>Всё необходимое для управления подпиской в одном месте.</p>
            </div>

            <div className="subscription">
              <div className="subscriptionTop">
                <div>
                  <span className="muted">ТВОЯ ПОДПИСКА</span>
                  <h2>WORK Premium</h2>
                </div>
                <span className="status">DEMO</span>
              </div>

              <div className="subscriptionInfo">
                <div>
                  <span className="muted">Статус</span>
                  <strong>Не подключено</strong>
                </div>
                <div>
                  <span className="muted">Действует до</span>
                  <strong>—</strong>
                </div>
              </div>

              <button className="mainButton" onClick={() => setPage('plans')}>
                Выбрать тариф <span>→</span>
              </button>
            </div>

            <div className="sectionHeading">
              <h2>Возможности WORK.VPN</h2>
              <p>Всё для комфортного использования</p>
            </div>

            <div className="features">
              <article className="featureCard">
                <span className="featureIcon">ϟ</span>
                <h3>Высокая скорость</h3>
                <p>Комфортная работа в интернете.</p>
              </article>
              <article className="featureCard">
                <span className="featureIcon">◇</span>
                <h3>Защита соединения</h3>
                <p>Дополнительная приватность.</p>
              </article>
              <article className="featureCard">
                <span className="featureIcon">∞</span>
                <h3>Без ограничений</h3>
                <p>Удобный доступ к нужным ресурсам.</p>
              </article>
              <article className="featureCard">
                <span className="featureIcon">◎</span>
                <h3>Поддержка</h3>
                <p>Помощь по вопросам сервиса.</p>
              </article>
            </div>
          </>
        )}

        {page === 'plans' && (
          <>
            <div className="welcome">
              <span className="eyebrow">ПОДПИСКА</span>
              <h1>Выбери свой тариф</h1>
              <p>Подбери подходящий период использования.</p>
            </div>

            <div className="planCard">
              <span className="muted">WORK PREMIUM</span>
              <h2>1 месяц</h2>
              <p>Демонстрационный тариф</p>
              <button className="mainButton" disabled>Скоро будет доступно</button>
            </div>

            <div className="planCard">
              <span className="muted">WORK PREMIUM</span>
              <h2>3 месяца</h2>
              <p>Демонстрационный тариф</p>
              <button className="mainButton" disabled>Скоро будет доступно</button>
            </div>

            <div className="planCard">
              <span className="muted">WORK PREMIUM</span>
              <h2>12 месяцев</h2>
              <p>Демонстрационный тариф</p>
              <button className="mainButton" disabled>Скоро будет доступно</button>
            </div>
          </>
        )}

        {page === 'connect' && (
          <>
            <div className="welcome">
              <span className="eyebrow">ПОДКЛЮЧЕНИЕ</span>
              <h1>Твоё подключение</h1>
              <p>Вся информация о подключении будет здесь.</p>
            </div>

            <div className="subscription">
              <span className="muted">ТЕКУЩИЙ СТАТУС</span>
              <h2>Не подключено</h2>
              <p className="description">
                После активации подписки здесь появятся данные и инструкции для подключения.
              </p>
            </div>
          </>
        )}

        {page === 'profile' && (
          <>
            <div className="welcome">
              <span className="eyebrow">АККАУНТ</span>
              <h1>Мой профиль</h1>
              <p>Информация твоего Telegram-аккаунта.</p>
            </div>

            <div className="subscription profileCard">
              <div className="profileRow">
                <span className="muted">Имя</span>
                <strong>{username}</strong>
              </div>
              <div className="profileRow">
                <span className="muted">Telegram ID</span>
                <strong>{user?.id || 'Открой через Telegram'}</strong>
              </div>
              <div className="profileRow">
                <span className="muted">Статус</span>
                <strong>Демонстрационный</strong>
              </div>
            </div>
          </>
        )}
      </section>

      <nav className="bottomNav">
        <button className={page === 'home' ? 'selected' : ''} onClick={() => setPage('home')}>
          <span>⌂</span><small>Главная</small>
        </button>
        <button className={page === 'plans' ? 'selected' : ''} onClick={() => setPage('plans')}>
          <span>◇</span><small>Тарифы</small>
        </button>
        <button className={page === 'connect' ? 'selected' : ''} onClick={() => setPage('connect')}>
          <span>◎</span><small>Подключение</small>
        </button>
        <button className={page === 'profile' ? 'selected' : ''} onClick={() => setPage('profile')}>
          <span>♙</span><small>Профиль</small>
        </button>
      </nav>

      <footer>© 2026 WORK.VPN</footer>
    </main>
  )
}

export default App
