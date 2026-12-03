import { useLocation } from 'react-router-dom';
import { createContext, useContext, useEffect } from 'react';
import { ALIASES } from './ui.js';

// Set by <Chapters> when a page is shown as one section of a combined page.
// Pages then render a section heading instead of a page header, and skip useMeta.
export const EmbedContext = createContext(null);
export const useEmbed = () => useContext(EmbedContext);

// "/journey" → "/about#journey" etc. Keeps any #hash the caller passed.
export function resolvePath(path) {
  const [p, h] = path.split('#');
  const a = ALIASES[p];
  if (!a) return path;
  return h ? `${a.split('#')[0]}#${h}` : a;
}

// Telugu is the default and lives at "/"; English lives under "/en".
export function useLang() {
  const { pathname } = useLocation();
  const lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'te';
  const base = lang === 'en' ? pathname.replace(/^\/en/, '') || '/' : pathname;
  const t = (obj) => (obj && typeof obj === 'object' && 'te' in obj ? obj[lang] : obj);
  const to = (raw) => {
    const path = resolvePath(raw);
    return lang === 'en' ? (path === '/' ? '/en/' : `/en${path}`) : path;
  };
  const other = lang === 'en' ? base : base === '/' ? '/en/' : `/en${base}`;
  return { lang, t, to, base, other };
}

const SITE = 'https://gaddamnarsimha.in'; // replace with the final domain

// Per-page title, description, <html lang>, canonical and hreflang.
// When this moves to Next.js these become server-rendered metadata.
export function useMeta(title, description) {
  const { lang, base } = useLang();
  const embedded = useEmbed();
  useEffect(() => {
    if (embedded) return; // the combined page sets its own title
    const name = lang === 'te' ? 'గడ్డం నరసింహ' : 'Gaddam Narsimha';
    document.title = title ? `${title} | ${name}` : `${name} | ${lang === 'te' ? 'అధికారిక వెబ్‌సైట్' : 'Official website'}`;
    document.documentElement.lang = lang;
    const set = (sel, attr, make) => {
      let el = document.head.querySelector(sel);
      if (!el) { el = make(); document.head.appendChild(el); }
      Object.entries(attr).forEach(([k, v]) => el.setAttribute(k, v));
    };
    const meta = (n) => () => Object.assign(document.createElement('meta'), { name: n });
    const link = () => document.createElement('link');
    set('meta[name="description"]', { content: description || '' }, meta('description'));
    set('meta[property="og:title"]', { property: 'og:title', content: document.title }, () => document.createElement('meta'));
    const teUrl = SITE + base;
    const enUrl = SITE + (base === '/' ? '/en/' : `/en${base}`);
    set('link[rel="canonical"]', { rel: 'canonical', href: lang === 'te' ? teUrl : enUrl }, link);
    set('link[hreflang="te"]', { rel: 'alternate', hreflang: 'te', href: teUrl }, link);
    set('link[hreflang="en"]', { rel: 'alternate', hreflang: 'en', href: enUrl }, link);
    set('link[hreflang="x-default"]', { rel: 'alternate', hreflang: 'x-default', href: teUrl }, link);
  }, [title, description, lang, base, embedded]);
}

export const fmtDate = (iso, lang) =>
  new Date(iso + 'T00:00:00').toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
