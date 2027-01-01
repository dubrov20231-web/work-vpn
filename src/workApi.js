export const TERMS_VERSION = 'preview-2026-12-30-2';
export const PLANS = [
  { id: 'w1', name: '1 неделя', price: '199 ₽', days: 7, note: '7 дней доступа' },
  { id: 'm1', name: '1 месяц', price: '399 ₽', days: 30, note: '30 дней доступа', tag: 'POPULAR' },
  { id: 'm6', name: '6 месяцев', price: '1 999 ₽', days: 180, note: '180 дней доступа' },
  { id: 'm12', name: '1 год', price: '2 990 ₽', days: 365, note: '365 дней доступа', tag: 'BEST VALUE' },
];
export const VIP_PLANS = [
  { id: 'vip1', name: '1 месяц', price: '1 000 ₽', days: 30, note: '30 дней доступа' },
  { id: 'vip2', name: '2 месяца', price: '2 000 ₽', days: 60, note: '60 дней доступа' },
  { id: 'vip3', name: '3 месяца', price: '3 000 ₽', days: 90, note: '90 дней доступа' },
  { id: 'vip5', name: '5 месяцев', price: '5 000 ₽', days: 150, note: '150 дней доступа' },
  { id: 'vip12', name: '1 год', price: '10 000 ₽', days: 365, note: '365 дней доступа', tag: 'ВЫГОДНО' },
];
export const ALL_PLANS = [...PLANS, ...VIP_PLANS];
export const isVipPlan = id => VIP_PLANS.some(plan => plan.id === id);
const base = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const apiConfigured = Boolean(base);
const previewStorageKey = 'workvpn.preview.account.v2';
export async function callApi(path, { method = 'GET', body, token, signal } = {}) {
  if (!base) throw new Error('Сервер пока не подключён.');
  const result = await fetch(base + '/api/v1' + path, {
    method, signal, cache: 'no-store', credentials: 'omit',
    headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });
  const data = await result.json().catch(() => ({}));
  if (!result.ok) {
    const message = ({PROMO_INVALID:'Промокод не найден.',PROMO_ALREADY_USED:'Промокод уже был активирован.',DOCUMENT_VERSION_MISMATCH:'Обнови приложение и повтори.'})[data.error] || ({401:'Сессия истекла. Открой приложение заново.',403:'Нет доступа.',409:'Не удалось выполнить действие.',429:'Слишком много запросов. Попробуй позже.',503:'Сервер пока недоступен.'})[result.status] || 'Не удалось выполнить запрос.';
    const error = new Error(message); error.status = result.status; throw error;
  }
  return data;
}
export function formatDate(value) {
  const d = new Date(value);
  return value && Number.isFinite(d.getTime()) ? d.toLocaleDateString('ru-RU') : '—';
}
export function formatExpiry(value) {
  const d = new Date(value);
  return value && Number.isFinite(d.getTime()) ? d.toLocaleString('ru-RU',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}) : '—';
}
export function isActive(subscription) {
  return !!subscription?.expiresAt && Date.parse(subscription.expiresAt) > Date.now();
}
export function effectiveAccess(paid, promoExpiresAt) {
  const promo = promoExpiresAt ? {planId:'promo',expiresAt:promoExpiresAt} : null;
  if (isActive(promo) && (!isActive(paid) || Date.parse(promo.expiresAt) > Date.parse(paid.expiresAt))) return promo;
  return paid || promo;
}
export function readPreviewProfile() {
  try {
    const p = JSON.parse(localStorage.getItem(previewStorageKey));
    if(p?.consentVersion === TERMS_VERSION && Number.isFinite(Date.parse(p.createdAt))) {
      return {...p,subscription:effectiveAccess(p.paidSubscription,p.promoExpiresAt)};
    }
  } catch { /* Local storage can be disabled. */ }
  return null;
}
export function savePreviewProfile(p) {
  const next={...p,subscription:effectiveAccess(p.paidSubscription,p.promoExpiresAt)};
  try {localStorage.setItem(previewStorageKey,JSON.stringify(next));} catch { /* In-memory fallback. */ }
  return next;
}
export function buildPreviewProfile() {
  return { name:'Пользователь WORK', username:null, createdAt:new Date().toISOString(), consentVersion:TERMS_VERSION, paidSubscription:null, subscription:null, promoExpiresAt:null, promoRedeemed:false, notificationsRead:false, isAdmin:true, demo:true };
}
