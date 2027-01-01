import { createContext, useContext, useEffect, useState } from "react";
import { apiConfigured, callApi, TERMS_VERSION, PLANS, VIP_PLANS, ALL_PLANS, isVipPlan, buildPreviewProfile, readPreviewProfile, savePreviewProfile, formatDate, formatExpiry, isActive } from "./workApi";
import "./App.css";

function Icon({ name, size = 22 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z" /></>,
    plans: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z" /><path d="M4 6h16M8 10h8M8 14h5" /></>,
    connect: <><circle cx="12" cy="12" r="9" /><path d="M8 12h8m-3-3 3 3-3 3" /></>,
    gift: <><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C5 8 6 2 9 4l3 4m0 0c7 0 6-6 3-4l-3 4"/></>,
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
  { id: "promo", label: "Промокод", icon: "gift" },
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

const NavigationContext = createContext({ go: () => {}, unread: false });

function Header({ title, subtitle, onBack }) {
  const { go, unread } = useContext(NavigationContext);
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
      <button className="icon-button notification-button" aria-label="Уведомления" onClick={() => go("notifications")}>
        <Icon name="bell" />
        {unread && <i />}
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

        <button className="promo-card" onClick={() => go("promo")}>
          <div className="promo-decoration">W</div>
          <div className="promo-copy">
            <span className="eyebrow">WORK BONUS</span>
            <strong>Есть промокод?</strong>
            <small>Активируй специальный доступ</small>
          </div>
          <span className="promo-arrow"><Icon name="arrow" size={22} /></span>
        </button>
      </section>
    </>
  );
}

function Section({ title, subtitle, go, children }) {
  return <section className="inner-page"><Header title={title} subtitle={subtitle} onBack={() => go("home")} />{children}</section>;
}

function PlansPage({ go, profile, selectPlan, busy }) {
  const [category, setCategory] = useState("standard");
  const [chosenVip, setChosenVip] = useState(null);
  const vip = category === "vip";
  return <Section title="ТАРИФЫ" subtitle="Управление подпиской" go={go}>
    <div className="inner-intro"><span className="eyebrow">WORK MEMBERSHIP</span><h1>Твой доступ.<br/><span>Твои правила.</span></h1><p>Выбери удобный период подписки.</p></div>
    {isActive(profile?.subscription) && <div className="work-panel"><strong>{isVipPlan(profile.subscription.planId) ? "VIP-доступ (демо)" : "Доступ активен"} до {formatExpiry(profile.subscription.expiresAt)}</strong><small>Выбери новый период доступа или используй промокод.</small></div>}
    <div className="plan-category" role="group" aria-label="Категория тарифов">
      <button type="button" aria-pressed={!vip} onClick={()=>setCategory("standard")}>Обычные ключи</button>
      <button type="button" aria-pressed={vip} onClick={()=>setCategory("vip")}>VIP-ключи <span>VIP</span></button>
    </div>
    {vip && <p className="vip-intro">WORK VIP · отдельный более производительный сервер (план). Годовой тариф экономит 2 000 ₽.</p>}
    <div className={`plans-list ${vip?"vip-plans":""}`}>{(vip?VIP_PLANS:PLANS).map((plan,index)=><article className={`plan-card ${vip?'vip-plan-card':index===1?'plan-featured':''}`} key={plan.id}>
      <div className="plan-top"><span className="plan-number">{vip?"VIP-КЛЮЧ":`0${index+1} / PLAN`}</span>{plan.tag && <span className="plan-tag">{plan.tag}</span>}</div>
      {vip?<><div className="plan-price">{plan.price}</div><p>{plan.name} · {plan.note}</p></>:<><h2>{plan.name}</h2><p>{plan.note}</p><div className="plan-price">{plan.price}</div></>}
      <button disabled={busy} className="button-secondary" onClick={()=>profile?(vip?setChosenVip(plan):selectPlan(plan.id)):go("profile")}>{profile?'Выбрать тариф':'Открыть профиль'} <Icon name="arrow" size={18}/></button>
    </article>)}</div>
    <button className="button-secondary work-spaced" onClick={()=>go("promo")}>У меня есть промокод <Icon name="gift"/></button>
    {chosenVip&&<div className="vip-confirm-overlay" onClick={()=>setChosenVip(null)}>
      <section role="dialog" aria-modal="true" aria-labelledby="vip-confirm-title" className="vip-confirm" onClick={e=>e.stopPropagation()}>
        <span className="eyebrow">WORK VIP</span><h2 id="vip-confirm-title">VIP-ключ · {chosenVip.name}</h2>
        <div className="plan-price">{chosenVip.price}</div><p>{chosenVip.days} дней · отдельный VIP-сервер (план).</p>
        <p className="vip-confirm-note">Это демонстрация. Деньги не списываются, действующий VPN-ключ не выдаётся.</p>
        <button className="button-primary" disabled={busy} onClick={()=>{const id=chosenVip.id;setChosenVip(null);selectPlan(id)}}>Активировать демо</button>
        <button className="button-secondary work-spaced" onClick={()=>setChosenVip(null)}>Отмена</button>
      </section>
    </div>}
  </Section>;
}

function ConnectPage({ go, profile }) {
  const active = isActive(profile?.subscription);
  const [copied,setCopied] = useState(false);
  const [copyError,setCopyError] = useState(false);
  const vip = isVipPlan(profile?.subscription?.planId);
  const key = vip ? "WORKVPN-VIP-PREVIEW-ACCESS" : "WORKVPN-PREVIEW-ACCESS";
  async function copy() {
    try { await navigator.clipboard.writeText(key); setCopied(true); setCopyError(false); }
    catch { setCopyError(true); }
  }
  return <Section title="МОИ КЛЮЧИ" subtitle="Управление доступом" go={go}>
    <div className="connect-visual"><div className="connect-ring ring-one"/><div className="connect-ring ring-two"/><div className="connect-core"><Icon name="shield" size={54}/></div><span className="connect-status"><i/>{active?'ДОСТУП АКТИВЕН':'НЕТ АКТИВНЫХ КЛЮЧЕЙ'}</span></div>
    <div className="connect-panel"><span className="eyebrow">MY KEYS</span><h1>Твои<br/><span>ключи</span></h1>
      {active ? <><div className="connect-info"><div><span>Статус</span><strong>{profile.subscription.planId==="promo"?"Пробный доступ":vip?"VIP (демо)":"Активен"}</strong></div><div><span>До</span><strong>{formatExpiry(profile.subscription.expiresAt)}</strong></div></div><div className="work-key"><small>{vip?"VIP · отдельный сервер (план) · образец ключа":"Образец ключа · VPN не подключён"}</small><code>{key}</code></div><button className="button-primary" onClick={copy}>{copied?'Скопировано':'Копировать ключ'} <Icon name={copied?'check':'copy'}/></button>{copyError&&<p role="status">Не удалось скопировать. Выдели текст ключа вручную.</p>}</> : <p>Выбери тариф или активируй промокод, чтобы получить доступ.</p>}
      <button className="button-secondary work-spaced" onClick={()=>go("plans")}>{active?'Управление подпиской':'Посмотреть тарифы'} <Icon name="arrow"/></button>
      {!active&&<button className="button-secondary work-spaced" onClick={()=>go("promo")}>Активировать промокод <Icon name="gift"/></button>}
    </div>
  </Section>;
}

function ProfilePage({ go, status, profile, startPreview, openConsent, signOut, cancelPlan, busy }) {
  const active = isActive(profile?.subscription);
  const statusText = ({pending:"Проверяем Telegram…",unavailable:"Открой Mini App через Telegram.",setup:"Сервер пока не подключён.",consent:"Для входа прими условия использования.",error:"Не удалось подключиться. Открой приложение заново.",expired:"Сессия истекла. Открой приложение заново.",signedout:"Ты вышел из аккаунта.",verified:"Telegram подтверждён",preview:"Аккаунт подтверждён"})[status];
  return <Section title="ПРОФИЛЬ" subtitle="Личный кабинет" go={go}>
    <div className="profile-card"><div className="profile-avatar"><Icon name="user" size={38}/></div><span className="eyebrow">WORK ACCOUNT</span><h1>{profile?.name || "Пользователь WORK"}</h1><p>{profile?.username?'@'+profile.username:'Аккаунт WORK.VPN'}</p><p>{statusText}</p><div className="profile-badge"><Icon name="crown" size={16}/> {active?'PREMIUM ACCOUNT':'STANDARD ACCOUNT'}</div></div>
    {!profile && <div className="work-panel">{status==="consent"?<button className="button-primary" onClick={openConsent}>Продолжить регистрацию <Icon name="arrow"/></button>:status!=="pending"&&<button className="button-secondary" onClick={startPreview}>Открыть личный кабинет <Icon name="arrow"/></button>}</div>}
    <div className="section-heading profile-heading"><div><span className="eyebrow">ACCOUNT DETAILS</span><h2>Мой аккаунт</h2></div></div>
    <div className="profile-options">
      <div className="profile-option"><span><Icon name="plans"/> Подписка</span><strong>{active?(profile.subscription.planId==='promo'?'Пробный доступ':isVipPlan(profile.subscription.planId)?'VIP (демо)':'Активна'):'Не активна'}</strong></div>
      <div className="profile-option"><span><Icon name="clock"/> Дата регистрации</span><strong>{formatDate(profile?.createdAt)}</strong></div>
      <div className="profile-option"><span><Icon name="shield"/> Согласие</span><strong>{profile?.consentVersion?'Есть':'—'}</strong></div>
      <div className="profile-option"><span><Icon name="headset"/> Поддержка</span><a href="https://t.me/Work_Vpn_Support">Написать</a></div>
    </div>
    <button className="button-secondary profile-plans-button" onClick={()=>go("plans")}>Посмотреть тарифы <Icon name="arrow"/></button>
    {isActive(profile?.paidSubscription)&&<button disabled={busy} className="button-secondary work-spaced" onClick={cancelPlan}>Отменить подписку</button>}
    <button className="button-secondary work-spaced" onClick={()=>go("promo")}>Промокод <Icon name="gift"/></button>
    {profile?.isAdmin&&<button className="button-secondary work-spaced" onClick={()=>go("admin")}>Панель администратора <Icon name="arrow"/></button>}
    <button className="button-secondary work-spaced" onClick={()=>go("docs")}>Документы и поддержка <Icon name="arrow"/></button>
    {profile&&<button disabled={busy} className="button-secondary work-spaced" onClick={signOut}>Выйти из аккаунта</button>}
  </Section>;
}

function DocumentsPage({ go, resumeConsent }) {
  return <Section title="ДОКУМЕНТЫ" subtitle="Условия и конфиденциальность" go={go}>
    <div className="inner-intro"><span className="eyebrow">WORK LEGAL</span><h1>Документы</h1><p>Предварительная редакция условий. Не публичная оферта.</p></div>
    <article className="work-panel"><h2>Условия использования</h2><p>В предпросмотре можно познакомиться с интерфейсом. Платежи не списываются, подключение к VPN недоступно.</p></article>
    <article className="work-panel"><h2>Данные аккаунта</h2><p>После подтверждения на подключённом сервере сохраняются Telegram ID, имя, username, дата регистрации, версия и время принятия условий, статус доступа. В предпросмотре используется локальный аккаунт без получения данных Telegram.</p><p>Контакты для вопросов и запроса удаления данных: поддержка WORK.VPN.</p></article>
    <a className="button-secondary work-link" href="https://t.me/Work_Vpn_Support">Написать в поддержку <Icon name="arrow"/></a>
    {resumeConsent&&<button className="button-primary work-spaced" onClick={resumeConsent}>Вернуться к условиям <Icon name="arrow"/></button>}<p className="demo-disclaimer">Версия: {TERMS_VERSION}. Перед публичным запуском нужны утверждённые условия, политика и юридическая проверка.</p>
  </Section>;
}

function NotificationsPage({ go, profile, markRead, busy }) {
  return <Section title="УВЕДОМЛЕНИЯ" subtitle="Центр событий" go={go}>
    <div className="inner-intro"><span className="eyebrow">WORK INBOX</span><h1>Уведомления</h1><p>Только события в приложении, без отправки сообщений через Telegram.</p></div>
    {profile?<><article className="work-panel"><small>{profile.notificationsRead?'Прочитано':'Новое'}</small><h2>Добро пожаловать в WORK.VPN</h2><p>Личный кабинет доступен.</p></article><article className="work-panel"><h2>Подписка</h2><p>{isActive(profile.subscription)?'Доступ до '+formatExpiry(profile.subscription.expiresAt):'Активного доступа нет.'}</p></article><button disabled={busy||profile.notificationsRead} className="button-secondary" onClick={markRead}>Отметить прочитанным <Icon name="check"/></button></>:<p className="demo-disclaimer">Войди в личный кабинет, чтобы увидеть события.</p>}
  </Section>;
}

function AdminPage({ go, profile, mode, token }) {
  const [data,setData] = useState(null);
  const [error,setError] = useState("");
  useEffect(()=>{
    if (!profile?.isAdmin || mode==="preview") return;
    const controller=new AbortController();
    callApi("/admin/summary",{token,signal:controller.signal}).then(setData).catch(e=>{if(!controller.signal.aborted)setError(e.message)});
    return ()=>controller.abort();
  },[profile?.isAdmin,mode,token]);
  const summary=mode==="preview"?{users:1,activeSubscriptions:isActive(profile?.subscription)?1:0}:data;
  return <Section title="АДМИНИСТРИРОВАНИЕ" subtitle="Панель управления" go={go}>
    <div className="inner-intro"><span className="eyebrow">WORK ADMIN</span><h1>Панель управления</h1><p>Статистика аккаунтов. Без доступа к токенам и секретам.</p></div>
    {!profile?.isAdmin?<p>Нет доступа.</p>:error?<p role="alert">{error}</p>:summary?<div className="feature-grid"><article className="work-panel"><span>Аккаунты</span><h2>{summary.users}</h2></article><article className="work-panel"><span>Активные подписки</span><h2>{summary.activeSubscriptions}</h2></article></div>:<p>Загрузка…</p>}
  </Section>;
}

function PromoPage({ go, profile, redeem, ensureAccount, busy }) {
  const [code,setCode]=useState("");
  const applied=!!profile?.promoRedeemed;
  return <Section title="ПРОМОКОД" subtitle="Специальные предложения" go={go}>
    <div className="inner-intro"><span className="eyebrow">WORK BONUS</span><h1>Твой бонус.<br/><span>Твой доступ.</span></h1><p>Введи промокод, чтобы активировать специальное предложение.</p></div>
    <div className="work-panel promo-panel">
      <div className="promo-gift"><Icon name="gift" size={36}/></div>
      <span className="eyebrow">WELCOME BONUS</span><h2>3 дня доступа</h2><p>Пробный период предоставляется один раз на аккаунт.</p>
      {applied?<div className="promo-result" role="status"><Icon name="check"/> Промокод уже активирован{profile.promoExpiresAt&&" · до "+formatExpiry(profile.promoExpiresAt)}</div>:
      <form onSubmit={e=>{e.preventDefault();if(profile){redeem(code);}else{ensureAccount();}}}>
        <label htmlFor="promo-input">Промокод</label>
        <input id="promo-input" type="text" value={code} onChange={e=>setCode(e.target.value.toUpperCase())} placeholder="Введи код" autoComplete="off" autoCapitalize="characters" maxLength={32} spellCheck={false}/>
        <button type="submit" className="button-primary" disabled={busy||!code.trim()}>{profile?"Активировать":"Продолжить регистрацию"} <Icon name="arrow"/></button>
      </form>}
      {applied&&<button className="button-secondary work-spaced" onClick={()=>go("connect")}>Мои ключи <Icon name="arrow"/></button>}
    </div>
  </Section>;
}

function ConsentDialog({ onAccept, onClose, busy, onDocs }) {
  return <div className="consent-overlay" role="dialog" aria-modal="true" aria-labelledby="consent-title">
    <div className="work-panel consent-panel consent-welcome">
      <div className="consent-emblem"><Icon name="shield" size={30}/></div>
      <span className="eyebrow">WORK.VPN</span>
      <h2 id="consent-title">Условия использования</h2>
      <p>Перед началом работы ознакомься с условиями сервиса и информацией об обработке данных.</p>
      <div className="consent-details">
        <p><strong>Условия сервиса</strong> В предпросмотре платежи не списываются, подключение VPN недоступно.</p>
        <p><strong>Данные аккаунта</strong> После принятия на подключённом сервере сохраняются Telegram ID, имя, username, дата регистрации и статус доступа. В предпросмотре данные хранятся локально.</p>
      </div>
      <button className="consent-doc-link" onClick={onDocs}>Подробнее об условиях и конфиденциальности</button>
      <p className="consent-note">Нажимая «Принять», я подтверждаю, что ознакомился с условиями и согласен на обработку данных аккаунта.</p>
      <button className="button-primary" disabled={busy} onClick={onAccept}>Принять <Icon name="check" size={18}/></button>
      <button className="consent-decline" disabled={busy} onClick={onClose}>Не сейчас</button>
    </div>
  </div>;
}

export default function App() {
  const [initial]=useState(()=>{
    const server=Boolean(window.Telegram?.WebApp?.initData&&apiConfigured);
    const saved=server?null:readPreviewProfile();
    // Owner-only preview link can show the agreement without resetting the saved account.
    const forceAgreement=!server&&new URLSearchParams(location.search).get("agreement")==="1";
    return {server,saved,showConsent:!server&&(!saved||forceAgreement)};
  });
  const [page,setPage]=useState("home");
  const [status,setStatus]=useState(initial.server?"pending":initial.saved?"preview":"consent");
  const [profile,setProfile]=useState(initial.saved);
  const [mode,setMode]=useState(initial.server?null:"preview");
  const [token,setToken]=useState(null);
  const [pendingToken,setPendingToken]=useState(null);
  const [showConsent,setShowConsent]=useState(initial.showConsent);
  const [afterConsent,setAfterConsent]=useState("home");
  const [busy,setBusy]=useState(false);
  const [feedback,setFeedback]=useState("");
  const go=next=>{setPage(next);setFeedback("");window.scrollTo(0,0)};
  useEffect(()=>{
    const tg=window.Telegram?.WebApp;
    tg?.ready();tg?.expand();
    const initData=tg?.initData;
    if (!initData || !apiConfigured) return;
    const controller=new AbortController();
    callApi("/session",{method:"POST",body:{initData},signal:controller.signal}).then(result=>{
      if(controller.signal.aborted)return;
      if(result.requiresConsent) {setPendingToken(result.pendingToken);setStatus("consent");setMode("server");setShowConsent(true);}
      else {setToken(result.token);setProfile(result.profile);setStatus("verified");setMode("server");}
    }).catch(()=>{if(!controller.signal.aborted)setStatus("error")});
    return ()=>controller.abort();
  },[]);
  function startPreview(next="profile") {
    setPendingToken(null);setToken(null);setMode("preview");setAfterConsent(next);
    const saved=readPreviewProfile();
    if(saved){setProfile(saved);setStatus("preview");go(next);}
    else {setStatus("consent");setShowConsent(true);}
  }
  function ensureAccount(next="profile") {
    setAfterConsent(next);
    if(status==="consent"){setShowConsent(true);return;}
    startPreview(next);
  }
  const updatePreview=patch=>setProfile(p=>savePreviewProfile({...p,...patch}));
  async function run(action) {
    if(busy)return;
    setBusy(true);setFeedback("");
    try {await action();}
    catch(e){setFeedback(e.message);if(e.status===401){setProfile(null);setToken(null);setStatus("expired");setShowConsent(false);}}
    finally{setBusy(false);}
  }
  const accept=()=>run(async()=>{
    if(mode==="preview"){setProfile(savePreviewProfile(profile||readPreviewProfile()||buildPreviewProfile()));setStatus("preview");}
    else {const r=await callApi("/register",{method:"POST",body:{version:TERMS_VERSION},token:pendingToken});setToken(r.token);setProfile(r.profile);setPendingToken(null);setStatus("verified");}
    setShowConsent(false);go(afterConsent);
  });
  const selectPlan=id=>run(async()=>{
    const plan=ALL_PLANS.find(p=>p.id===id);if(!plan)return;
    if(mode==="preview")updatePreview({paidSubscription:{planId:id,expiresAt:new Date(Date.now()+plan.days*86400000).toISOString()},notificationsRead:false});
    else {const r=await callApi("/subscription",{method:"POST",token,body:{planId:id}});setProfile(r.profile);}
    go("connect");
  });
  const cancelPlan=()=>run(async()=>{
    if(mode==="preview")updatePreview({paidSubscription:null,notificationsRead:false});
    else {const r=await callApi("/subscription",{method:"DELETE",token});setProfile(r.profile);}
    setFeedback("Подписка отменена.");
  });
  const markRead=()=>run(async()=>{
    if(mode==="preview")updatePreview({notificationsRead:true});
    else {const r=await callApi("/notifications/read",{method:"POST",token});setProfile(r.profile);}
  });
  const redeem=code=>run(async()=>{
    if(!profile)return;
    if(mode==="preview"){
      if(code.trim().toUpperCase()!=="WORKVPN")throw new Error("Промокод не найден.");
      if(profile.promoRedeemed)throw new Error("Промокод уже был активирован.");
      updatePreview({promoRedeemed:true,promoExpiresAt:new Date(Date.now()+3*86400000).toISOString(),notificationsRead:false});
    } else {
      const r=await callApi("/promo/redeem",{method:"POST",token,body:{code}});setProfile(r.profile);
    }
    go("connect");setFeedback("Промокод активирован. 3 дня доступа!");
  });
  const signOut=()=>run(async()=>{
    if(mode==="server")await callApi("/session",{method:"DELETE",token});
    setProfile(null);setToken(null);setPendingToken(null);setMode(null);setStatus("signedout");go("profile");
  });
  const blocked=!profile&&(status==="consent"||status==="pending");
  return <NavigationContext.Provider value={{go,unread:!!profile&&!profile.notificationsRead}}>
    <main className="app-shell"><div className="background-glow"/>
    <div className="work-banner">ПРЕДПРОСМОТР · ОПЛАТА И VPN НЕ ПОДКЛЮЧЕНЫ</div>
    {blocked&&page!=="docs"?<section className="consent-entry">
      <Brand/>
      <h2>{status==="pending"?"Проверяем аккаунт":"Добро пожаловать"}</h2>
      <p>{status==="pending"?"Подключаем личный кабинет…":"Чтобы продолжить, прими условия использования."}</p>
      {status==="consent"&&<button className="button-primary" onClick={()=>ensureAccount("home")}>Открыть соглашение <Icon name="arrow"/></button>}
    </section>:<div inert={showConsent||undefined}>
    {page==="home"&&<><HomePage go={go}/>{!profile&&status!=="pending"&&<div className="page-content"><button className="button-primary" onClick={()=>ensureAccount("profile")}>{status==="consent"?"Продолжить регистрацию":"Открыть личный кабинет"} <Icon name="arrow"/></button></div>}</>}
    {page==="plans"&&<PlansPage go={go} profile={profile} selectPlan={selectPlan} busy={busy}/>}
    {page==="connect"&&<ConnectPage go={go} profile={profile}/>}
    {page==="profile"&&<ProfilePage go={go} profile={profile} status={status} startPreview={()=>startPreview("profile")} openConsent={()=>ensureAccount("profile")} cancelPlan={cancelPlan} signOut={signOut} busy={busy}/>}
    {page==="notifications"&&<NotificationsPage go={go} profile={profile} markRead={markRead} busy={busy}/>}
    {page==="promo"&&<PromoPage go={go} profile={profile} redeem={redeem} ensureAccount={()=>ensureAccount("promo")} busy={busy}/>}
    {page==="admin"&&<AdminPage go={go} profile={profile} mode={mode} token={token}/>}
    {page==="docs"&&<DocumentsPage go={go} resumeConsent={mode&&(!profile||(mode==="preview"&&initial.showConsent))?()=>setShowConsent(true):undefined}/>}
    {!blocked&&<nav className="bottom-nav" aria-label="Основное меню">{tabs.map(tab=><button key={tab.id} aria-current={page===tab.id?"page":undefined} className={`nav-item ${page===tab.id?"active":""}`} onClick={()=>go(tab.id)}><Icon name={tab.icon} size={22}/><span>{tab.label}</span>{page===tab.id&&<i className="nav-indicator"/>}</button>)}</nav>}
    </div>}
    {feedback&&<div className="work-feedback" role="status">{feedback}</div>}
    {showConsent&&<ConsentDialog onAccept={accept} onClose={()=>{setShowConsent(false);if(!profile)go("home");}} onDocs={()=>{setShowConsent(false);go("docs")}} busy={busy}/>}
    </main>
  </NavigationContext.Provider>;
}
