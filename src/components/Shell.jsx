import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useLang } from '../i18n/lang.jsx';
import { navGroups, legal, ui } from '../i18n/ui.js';
import { person } from '../data/profile.js';
import { useAutoReveal } from './Motion.jsx';

export function Monogram({ size = 44 }) {
  // Seal: maroon disc, double gold ring, the Telugu letter ga, and the kumkum dot.
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className="monogram">
      <circle cx="32" cy="32" r="31" fill="var(--navy)" />
      <circle cx="32" cy="32" r="27.5" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="var(--gold)" strokeWidth=".6" strokeDasharray="1.5 2.2" />
      <text x="32" y="42" textAnchor="middle" fontFamily="'Tiro Telugu', serif" fontSize="26" fill="var(--gold-soft)">గ</text>
      <circle cx="32" cy="14.5" r="2.4" fill="var(--kumkum)" />
    </svg>
  );
}

// Main menu: five items, always visible in the header (no dropdowns).
// Each one is a single long page; see navGroups in i18n/ui.js.
function MainNav() {
  const { t, to, lang } = useLang();
  return (
    <nav className="mainnav" aria-label={lang === "te" ? "ప్రధాన మెనూ" : "Main"}>
      <ul className="mainnav-list">
        {navGroups.map((g) => (
          <li key={g.id}><NavLink to={to(g.path)}>{t(g.label)}</NavLink></li>
        ))}
      </ul>
    </nav>
  );
}

function Header() {
  const { t, to, other, lang } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="masthead">
      <a className="skip" href="#main">{t(ui.skip)}</a>
      <div className="kolam-band kolam-band-top" aria-hidden="true" />
      <div className="masthead-inner wrap">
        <Link
          to={to('/')}
          className="brand"
          aria-label={t(person.name)}
          onClick={() => {
            // Already on the home page: the route doesn't change, so scroll up ourselves.
            if (pathname === to('/') || pathname === '/en') {
              const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
            }
          }}
        >
          <Monogram />
          <span className="brand-names">
            <span className="brand-te" lang="te">గడ్డం నరసింహ</span>
            <span className="brand-en" lang="en">Gaddam Narsimha</span>
          </span>
        </Link>
        <MainNav />
        <div className="masthead-actions">
          <Link className="lang-switch" to={other} hrefLang={lang === 'te' ? 'en' : 'te'} lang={lang === 'te' ? 'en' : 'te'}>
            <span className={lang === 'te' ? 'on' : ''}>తె</span>
            <span className={lang === 'en' ? 'on' : ''}>EN</span>
          </Link>
          <Link to={to('/contact')} className="btn btn-gold btn-sm hide-sm">{t(ui.contact)}</Link>
          <button className="menu-btn" aria-expanded={open} aria-controls="sheet" onClick={() => setOpen(!open)}>
            <span className="bars" aria-hidden="true"><i /><i /></span>
            <span className="sr">{t(open ? ui.close : ui.menu)}</span>
          </button>
        </div>
      </div>
      <div id="sheet" className={`sheet ${open ? 'open' : ''}`} hidden={!open}>
        <div className="wrap sheet-grid">
          <div className="sheet-groups">
            <ul className="sheet-list sheet-top">
              <li><NavLink to={to('/')} end>{t(ui.home)}</NavLink></li>
              <li><NavLink to={to('/contact')}>{t(ui.contact)}</NavLink></li>
            </ul>
            {navGroups.map((g) => (
              <div key={g.id} className="sheet-group">
                <ul className="sheet-list">
                  <li><NavLink to={to(g.path)}>{t(g.label)}</NavLink></li>
                </ul>
                {g.sections.length > 0 && (
                  <ul className="sheet-sub">
                    {g.sections.map((x) => (
                      <li key={x.id}><Link to={to(`${g.path}#${x.id}`)}>{t(x.label)}</Link></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="sheet-side">
            <p className="sheet-name" lang="te">గడ్డం నరసింహ</p>
            <p>{t(person.knownAs)}</p>
            <a href={`tel:+91${person.phones[0]}`} className="big-link">{person.phones[0]}</a>
            <a href={`mailto:${person.email}`} className="big-link small">{person.email}</a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { t, to } = useLang();
  return (
    <footer className="footer">
      <div className="kolam-band" aria-hidden="true" />
      <div className="wrap footer-top">
        <div className="footer-id">
          <Monogram size={60} />
          <div>
            <p className="footer-name" lang="te">గడ్డం నరసింహ</p>
            <p className="footer-name-en" lang="en">Shri Gaddam Narsimha</p>
          </div>
          <p className="footer-intro">{t(ui.footerIntro)}</p>
        </div>
        <nav className="footer-col" aria-label={t({ te: 'పేజీలు', en: 'Pages' })}>
          <p className="footer-h">{t({ te: 'పేజీలు', en: 'Pages' })}</p>
          <ul>
            <li><Link to={to('/')}>{t(ui.home)}</Link></li>
            {navGroups.map((g) => <li key={g.id}><Link to={to(g.path)}>{t(g.label)}</Link></li>)}
            <li><Link to={to('/contact')}>{t(ui.contact)}</Link></li>
          </ul>
        </nav>
        <div className="footer-col">
          <p className="footer-h">{t({ te: 'కార్యాలయం', en: 'Office' })}</p>
          <ul>
            {person.phones.map((p) => <li key={p}><a className="footer-phone" href={`tel:+91${p}`}>{p.replace(/(\d{5})(\d{5})/, '$1 $2')}</a></li>)}
            <li><a href={`mailto:${person.email}`}>{person.email}</a></li>
            <li><a href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noopener">WhatsApp</a></li>
            <li className="footer-city">{t(person.city)}</li>
          </ul>
        </div>
        <div className="footer-col">
          <p className="footer-h">{t({ te: 'సోషల్ మీడియా', en: 'Follow' })}</p>
          <ul>
            {['Facebook', 'Instagram', 'X', 'YouTube'].map((s) => (
              <li key={s}><a href="#" aria-disabled="true" title={t({ te: 'లింక్ జోడించాలి', en: 'Link to be added' })}>{s}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {t(person.honorific)}. {t(ui.draftNote)}</p>
        <ul>{legal.map((l) => <li key={l.path}><Link to={to(l.path)}>{t(l.label)}</Link></li>)}</ul>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  const { t } = useLang();
  return (
    <a className="wa-fab" href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noopener" aria-label={t(ui.whatsapp)}>
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.7 14.7 0 0 0 5.6 5c2.1.9 2.9 1 4 .8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.4z"/></svg>
      <span className="wa-label">WhatsApp</span>
    </a>
  );
}

// PREVIEW TOOL — lets the client compare colour palettes live. Remove before launch.
const PALETTES = [
  { id: 'saffron', te: 'మెరూన్ & బంగారం', en: 'Maroon & Gold', sw: ['#5c1420', '#c39a45', '#f7efe1'] },
  { id: 'institutional', te: 'నేవీ & బంగారం', en: 'Navy & Gold', sw: ['#14294a', '#c39a45', '#f7efe1'] },
  { id: 'field', te: 'పచ్చ & పసుపు', en: 'Green & Turmeric', sw: ['#1d4031', '#c9921f', '#f7efe1'] },
];
function PaletteSwitcher() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [cur, setCur] = useState(() => document.documentElement.dataset.palette || 'saffron');
  const pick = (id) => {
    document.documentElement.dataset.palette = id;
    try { localStorage.setItem('gn-palette', id); } catch (e) { /* storage blocked */ }
    setCur(id);
  };
  return (
    <div className={`palette ${open ? 'open' : ''}`}>
      <button className="palette-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="palette-dots" aria-hidden="true">{PALETTES.find((p) => p.id === cur).sw.map((c) => <i key={c} style={{ background: c }} />)}</span>
        {t({ te: 'రంగులు', en: 'Colours' })}
      </button>
      {open && (
        <ul className="palette-list">
          {PALETTES.map((p) => (
            <li key={p.id}>
              <button aria-pressed={cur === p.id} onClick={() => pick(p.id)}>
                <span className="palette-dots" aria-hidden="true">{p.sw.map((c) => <i key={c} style={{ background: c }} />)}</span>
                {t(p)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Shell() {
  useAutoReveal();
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) return void requestAnimationFrame(() => el.scrollIntoView());
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <div className="page-enter" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
      <WhatsAppFab />
      <PaletteSwitcher />
    </>
  );
}
