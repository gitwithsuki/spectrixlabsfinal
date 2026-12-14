/* SPECTRIX cloud: accounts + saved lab progress (Supabase).
   Bundled to public/spectrix-cloud.js (run `npm run build:cloud` after editing).
   Loaded as a plain script on the home page, hubs, labs and profile page.
   Config comes from public/spectrix-config.js (window.SPECTRIX_CONFIG). */
import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js';

/* eslint-disable @typescript-eslint/no-explicit-any */
const w = window as any;
const cfg = w.SPECTRIX_CONFIG || {};
const configured = !!(cfg.supabaseUrl && cfg.supabaseAnonKey);

const LS_DONE = 'spectrix-completed';
const LS_USER = 'spectrix-synced-user';
const LS_PENDING = 'spectrix-pending-sync';
export const TERMS_VERSION = '2026-12-14';

const client: SupabaseClient | null = configured
  ? createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null;

let user: User | null = null;
const emit = (name: string, detail?: unknown) => window.dispatchEvent(new CustomEvent(name, { detail }));

/* ---------- local cache ---------- */
function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}
function validIds(): Set<string> | null {
  const L = w.SPECTRIX_LEVELS;
  return Array.isArray(L) ? new Set(L.map((l: any) => l.id)) : null;
}

/* ---------- progress sync ---------- */
type Op = { id: string; done: boolean };
let flushing: Promise<void> | null = null;

function flushPending(): Promise<void> {
  if (flushing) return flushing;
  flushing = (async () => {
    const u = user;
    if (!client || !u) return;
    let queue = readJson<Op[]>(LS_PENDING, []);
    while (queue.length) {
      const op = queue[0];
      const res = op.done
        ? await client.from('progress').upsert({ user_id: u.id, lab_id: op.id }, { onConflict: 'user_id,lab_id', ignoreDuplicates: true })
        : await client.from('progress').delete().eq('user_id', u.id).eq('lab_id', op.id);
      if (res.error) return; // keep the queue; retry next time
      queue = readJson<Op[]>(LS_PENDING, []).slice(1);
      writeJson(LS_PENDING, queue);
    }
  })().finally(() => {
    flushing = null;
  });
  return flushing;
}

async function syncProgress() {
  const u = user;
  if (!client || !u) return;
  await flushPending();
  const { data, error } = await client.from('progress').select('lab_id');
  if (error) {
    console.warn('[SPECTRIX] could not load progress:', error.message);
    return;
  }
  const ids = validIds();
  const cloud = new Set<string>(((data as any[]) || []).map((r) => r.lab_id).filter((id) => !ids || ids.has(id)));
  const prev = localStorage.getItem(LS_USER);
  let merged: Record<string, boolean> = {};
  cloud.forEach((id) => (merged[id] = true));
  if (!prev) {
    // First sign-in on this browser: keep what the visitor already completed as a guest.
    const local = readJson<Record<string, boolean>>(LS_DONE, {});
    const extra = Object.keys(local).filter((id) => local[id] && !cloud.has(id) && (!ids || ids.has(id)));
    if (extra.length) {
      const up = await client.from('progress').upsert(extra.map((lab_id) => ({ user_id: u.id, lab_id })), { onConflict: 'user_id,lab_id', ignoreDuplicates: true });
      if (up.error) return;
      extra.forEach((id) => (merged[id] = true));
    }
  }
  if (!user || user.id !== u.id) return; // signed out / switched while syncing
  try {
    localStorage.setItem(LS_USER, u.id);
  } catch {
    /* ignore */
  }
  writeJson(LS_DONE, merged);
  emit('spectrix:progress-synced');
}

window.addEventListener('spectrix:progress', (e) => {
  const { id, done } = (e as CustomEvent).detail || {};
  if (!client || !user || !id) return;
  const queue = readJson<Op[]>(LS_PENDING, []).filter((o) => o.id !== id);
  queue.push({ id, done: !!done });
  writeJson(LS_PENDING, queue);
  void flushPending();
});

/* ---------- account actions ---------- */
type Result = { error?: string; needsConfirm?: boolean };
const msg = (e: { message?: string } | null | undefined) => (e && e.message ? e.message : undefined);
const home = () => location.origin + '/profile.html';

const api = {
  configured,
  get user() {
    return user;
  },
  get displayName(): string {
    if (!user) return '';
    const m: any = user.user_metadata || {};
    return m.full_name || m.name || (user.email ? user.email.split('@')[0] : 'Learner');
  },
  get avatarUrl(): string {
    const m: any = (user && user.user_metadata) || {};
    return m.avatar_url || m.picture || '';
  },
  ready: Promise.resolve() as Promise<void>,
  async signUp(email: string, password: string, name: string): Promise<Result> {
    if (!client) return { error: 'Accounts are not set up yet.' };
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: home(),
        data: { full_name: name, terms_accepted_at: new Date().toISOString(), terms_version: TERMS_VERSION },
      },
    });
    if (error) return { error: error.message };
    // Supabase returns an empty identities list (no error) when the email is already registered.
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
      return { error: 'An account with this email already exists. Please sign in instead.' };
    }
    return { needsConfirm: !data.session };
  },
  async signIn(email: string, password: string): Promise<Result> {
    if (!client) return { error: 'Accounts are not set up yet.' };
    const { error } = await client.auth.signInWithPassword({ email, password });
    return { error: msg(error) };
  },
  async signInWithGoogle(): Promise<Result> {
    if (!client) return { error: 'Accounts are not set up yet.' };
    const { error } = await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: home() } });
    return { error: msg(error) };
  },
  async resetPassword(email: string): Promise<Result> {
    if (!client) return { error: 'Accounts are not set up yet.' };
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: home() });
    return { error: msg(error) };
  },
  async updatePassword(password: string): Promise<Result> {
    if (!client) return { error: 'Accounts are not set up yet.' };
    const { error } = await client.auth.updateUser({ password });
    return { error: msg(error) };
  },
  async signOut(): Promise<Result> {
    if (!client) return {};
    const { error } = await client.auth.signOut();
    clearLocal();
    return { error: msg(error) };
  },
  async resetProgress(): Promise<Result> {
    if (!client || !user) return { error: 'Please sign in first.' };
    const { error } = await client.from('progress').delete().eq('user_id', user.id);
    if (error) return { error: error.message };
    writeJson(LS_DONE, {});
    writeJson(LS_PENDING, []);
    emit('spectrix:progress-synced');
    return {};
  },
  completed(): Record<string, boolean> {
    return readJson<Record<string, boolean>>(LS_DONE, {});
  },
};

function clearLocal() {
  try {
    localStorage.removeItem(LS_DONE);
    localStorage.removeItem(LS_USER);
    localStorage.removeItem(LS_PENDING);
  } catch {
    /* ignore */
  }
  emit('spectrix:progress-synced');
}

/* ---------- header "Sign in / name" link on static pages ---------- */
function injectStyles() {
  if (document.getElementById('sx-account-css')) return;
  const s = document.createElement('style');
  s.id = 'sx-account-css';
  s.textContent =
    '.sx-account-link{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:9px;font:600 13px var(--sx-font-sans,Inter,system-ui,sans-serif);' +
    'border:1px solid var(--sx-border,rgba(255,255,255,.18));color:var(--sx-heading,#f8fafc)!important;text-decoration:none;background:rgba(34,211,238,.10);white-space:nowrap}' +
    '.sx-account-link:hover{border-color:#22d3ee;background:rgba(34,211,238,.18)!important}' +
    '.sx-account-avatar{width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#8b5cf6);color:#03101c;font:700 11px var(--sx-font-sans,sans-serif);display:grid;place-items:center;overflow:hidden}' +
    '.sx-account-avatar img{width:100%;height:100%;object-fit:cover}';
  document.head.appendChild(s);
}

function paintAccountLink() {
  const a = document.querySelector<HTMLAnchorElement>('a[data-sx-account]');
  if (!a) return;
  if (user) {
    const name = api.displayName;
    const av = document.createElement('span');
    av.className = 'sx-account-avatar';
    if (api.avatarUrl) {
      const img = document.createElement('img');
      img.src = api.avatarUrl;
      img.alt = '';
      img.referrerPolicy = 'no-referrer';
      av.appendChild(img);
    } else {
      av.textContent = name.trim().charAt(0).toUpperCase() || 'U';
    }
    const label = document.createElement('span');
    label.textContent = name.split(' ')[0];
    a.replaceChildren(av, label);
    a.setAttribute('aria-label', 'My profile');
  } else {
    a.textContent = 'Sign in';
    a.setAttribute('aria-label', 'Sign in or create an account');
  }
}

function injectAccountLink() {
  if (!configured || document.querySelector('a[data-sx-account]')) return;
  const nav = document.querySelector('.sx-header-nav, .header-nav');
  if (!nav) return; // home page (React) renders its own button
  injectStyles();
  const a = document.createElement('a');
  a.href = '/profile.html';
  a.className = 'sx-account-link';
  a.setAttribute('data-sx-account', '');
  const cta = nav.querySelector('.sx-nav-cta, .nav-cta');
  nav.insertBefore(a, cta);
  paintAccountLink();
}

/* ---------- boot ---------- */
if (client) {
  api.ready = client.auth.getSession().then(async ({ data }) => {
    user = data.session ? data.session.user : null;
    paintAccountLink();
    emit('spectrix:auth', { user });
    if (user) await syncProgress();
  });
  client.auth.onAuthStateChange((event, session) => {
    if (event === 'INITIAL_SESSION') return;
    const prevId = user ? user.id : null;
    user = session ? session.user : null;
    // Don't call Supabase inside this callback synchronously.
    setTimeout(() => {
      paintAccountLink();
      emit('spectrix:auth', { user, event });
      if (event === 'PASSWORD_RECOVERY') emit('spectrix:recovery');
      if (user && (event === 'SIGNED_IN' || event === 'USER_UPDATED') && user.id !== prevId) void syncProgress();
      if (!user && event === 'SIGNED_OUT') clearLocal();
    }, 0);
  });
}

w.SpectrixCloud = api;
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectAccountLink);
else injectAccountLink();
