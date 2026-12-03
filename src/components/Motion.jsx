import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Fires once when the element scrolls into view. */
export function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || !('IntersectionObserver' in window)) { setInView(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, options);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

/* Site-wide scroll reveal. Any element matching SELECTOR fades/rises in as it
   enters the viewport, staggered against its siblings. Runs on every route. */
const SELECTOR = [
  '.section h2', '.sec-lead', '.prose > p', '.field-row', '.stations li', '.news-item', '.news-row',
  '.engage-item', '.tl-item', '.role-steps li', '.org-row', '.area', '.leader', '.work-item',
  '.media-item', '.album-btn', '.event', '.channel', '.bio', '.downloads li', '.callout', '.pullquote',
  '.quotes figure', '.words-grid', '.mosaic .photo', '.undated li', '.record tbody tr', '.pillar',
  '.field2', '.register-list li', '.record-row', '.origin-text > *', '.voice figure',
].join(',');

export function useAutoReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (reduced() || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.classList.contains('rv')) return;
        const sibs = [...el.parentElement.children].filter((c) => c.matches(SELECTOR));
        el.style.setProperty('--rv-d', `${Math.min(sibs.indexOf(el), 6) * 80}ms`);
        el.classList.add('rv');
        // Already on screen: reveal on the next frame instead of waiting for the observer.
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('rv-in')));
        } else io.observe(el);
      });
    };
    const t = setTimeout(scan, 30);
    // Catch elements added later (filters, expanded rows) without hiding them.
    const mo = new MutationObserver(() => scan());
    mo.observe(document.getElementById('main'), { childList: true, subtree: true });
    return () => { clearTimeout(t); mo.disconnect(); io.disconnect(); };
  }, [pathname]);
}

/* Counts a number up when visible. Handles "40+", "7", "1980–2024". */
export function CountUp({ value, className }) {
  const [ref, inView] = useInView({ threshold: 0.5 });
  const m = value.match(/^(\d+)(.*?)(\d+)?(\D*)$/);
  const range = m && m[3];
  const from = range ? +m[1] : 0;
  const target = range ? +m[3] : m ? +m[1] : 0;
  const [n, setN] = useState(reduced() ? target : from);
  useEffect(() => {
    if (!inView || !m) return;
    if (reduced()) { setN(target); return; }
    let raf; const start = performance.now(); const dur = 1600;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setN(Math.round(from + (target - from) * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  if (!m) return <dd className={className}>{value}</dd>;
  return (
    <dd ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{range ? `${m[1]}${m[2]}${n}${m[4]}` : `${n}${m[2]}${m[4]}`}</span>
    </dd>
  );
}

/* Cycles through words with a vertical roll. */
export function Rotator({ words, interval = 2400 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const id = setInterval(() => setI((x) => (x + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="rotator" aria-live="off">
      {words.map((w, k) => (
        <span key={w} className={`rot-word ${k === i ? 'on' : ''} ${k === (i - 1 + words.length) % words.length ? 'off' : ''}`} aria-hidden={k !== i}>{w}</span>
      ))}
      <span className="rot-sizer" aria-hidden="true">{words.reduce((a, b) => (b.length > a.length ? b : a), '')}</span>
    </span>
  );
}

/* Endless band of words. Content is duplicated so the loop is seamless. */
export function Marquee({ items, speed = 40 }) {
  const row = (hidden) => (
    <ul className="mq-row" aria-hidden={hidden || undefined}>
      {items.map((it) => <li key={it}>{it}</li>)}
    </ul>
  );
  return (
    <div className="marquee" style={{ '--mq-speed': `${speed}s` }}>
      <div className="mq-track">{row(false)}{row(true)}</div>
    </div>
  );
}

/* Writes a 0→1 scroll progress for an element into --p (used by the timeline spine). */
export function useScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) { el?.style.setProperty('--p', 1); return; }
    let raf;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.7 - r.top) / r.height, 0), 1);
      el.style.setProperty('--p', p.toFixed(3));
      raf = null;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);
  return ref;
}

/* Gentle parallax: translates by a fraction of scroll. */
export function useParallax(factor = 0.08) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf;
    const update = () => { el.style.transform = `translate3d(0, ${window.scrollY * factor}px, 0)`; raf = null; };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [factor]);
  return ref;
}
