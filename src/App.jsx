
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
          <div className="planet">W</div>
          <span>WORK<span className="blue">.VPN</span></span>
        </div>
        <span className="userName">{username}</span>
      </header>

      <section className="dashboard">

        {page === 'home' && (
          <>
            <div className="welcome">
              <span className="tag">WORK.VPN</span>
              <h1>Привет, {username} 👋</h1>
              <p>Добро пожаловать в личный кабинет.</p>
            </div>

            <div className="account">
              <div className="accountTop">
                <div>
                  <span className="muted">ТВОЯ ПОДПИСКА</span>
                  <h2>WORK Premium</h2>
                </div>
                <span className="active">● Демо</span>
              </div>

              <div className="accountInfo">
                <div>
                  <span className="muted">Статус</span>
                  <strong>Демонстрационный режим</strong>
                </div>
                <div>
                  <span className="muted">Срок действия</span>
                  <strong>Не подключено</strong>
                </div>
              </div>

              <button className="mainButton" onClick={() => setPage('plans')}>
                Выбрать тариф →
              </button>
            </div>
          </>
        )}

        {page === 'plans' && (
          <>
            <div className="welcome">
              <span className="tag">ПОДПИСКА</span>
              <h1>Наши тарифы</h1>
              <p>Выбери подходящий вариант.</p>
            </div>

            <div className="feature">
              <span>💎</span>
              <h3>WORK Premium — 1 месяц</h3>
              <p>Демонстрационный тариф. Оплата пока не подключена.</p>
              <button className="mainButton" disabled>Скоро будет доступно</button>
            </div>

            <div className="feature">
              <span>🚀</span>
              <h3>WORK Premium — 3 месяца</h3>
              <p>Демонстрационный тариф. Оплата пока не подключена.</p>
              <button className="mainButton" disabled>Скоро будет доступно</button>
            </div>
          </>
        )}

        {page === 'connect' && (
          <>
            <div className="welcome">
              <span className="tag">ПОДКЛЮЧЕНИЕ</span>
              <h1>Твоё подключение</h1>
              <p>Здесь будет информация о состоянии подключения.</p>
            </div>

            <div className="account">
              <span className="muted">СТАТУС</span>
              <h2>Пока не подключено</h2>
              <p>После настройки сервиса здесь появятся инструкции.</p>
            </div>
          </>
        )}

        {page === 'profile' && (
          <>
            <div className="welcome">
              <span className="tag">АККАУНТ</span>
              <h1>Мой профиль</h1>
              <p>Информация твоего Telegram-аккаунта.</p>
            </div>

            <div className="account">
              <div className="accountInfo">
                <div>
                  <span className="muted">Имя</span>
                  <strong>{username}</strong>
                </div>
                <div>
                  <span className="muted">Telegram ID</span>
                  <strong>{user?.id || 'Открой через Telegram'}</strong>
                </div>
                <div>
                  <span className="muted">Статус аккаунта</span>
                  <strong>Демонстрационный</strong>
                </div>
              </div>
            </div>
          </>
        )}

      </section>

      <nav className="bottomNav">
        <button className={page === 'home' ? 'selected' : ''} onClick={() => setPage('home')}>
          ⌂<small>Главная</small>
        </button>
        <button className={page === 'plans' ? 'selected' : ''} onClick={() => setPage('plans')}>
          ◇<small>Тарифы</small>
        </button>
        <button className={page === 'connect' ? 'selected' : ''} onClick={() => setPage('connect')}>
          ◎<small>Подключение</small>
        </button>
        <button className={page === 'profile' ? 'selected' : ''} onClick={() => setPage('profile')}>
          ♙<small>Профиль</small>
        </button>
      </nav>

      <footer>© 2026 WORK.VPN</footer>
    </main>
  )
}

export default App
