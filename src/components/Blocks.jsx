import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import Art from './Art.jsx';
import { useLang, useEmbed } from '../i18n/lang.jsx';
import { ui } from '../i18n/ui.js';
import { leaders, electionTypes, LEDGER_START, LEDGER_END, totalElections } from '../data/elections.js';
import { journey, journeyCats } from '../data/profile.js';
import { useInView, useScrollProgress } from './Motion.jsx';

/* ---------- Inner page header: title + huge illustration ---------- */
export function PageHead({ art, title, lead, crumbs = [] }) {
  const { t, to } = useLang();
  const embed = useEmbed();
  if (embed) {
    // Shown as one section of a combined page (see pages/Chapters.jsx).
    if (embed.hideHead) return null; // first section: the page title above already introduces it
    return (
      <header className="chapter-head">
        <div className="wrap chapter-head-grid">
          <div>
            <h2 className="chapter-title">{t(embed.title || title)}</h2>
            {/* a section can pass lead: null to hide it (e.g. when the page intro already says it) */}
            {(embed.lead !== undefined ? embed.lead : lead) && <p className="lead">{t(embed.lead !== undefined ? embed.lead : lead)}</p>}
          </div>
          {art && <Art name={art} size={150} className="chapter-art" />}
        </div>
      </header>
    );
  }
  return (
    <section className="pagehead">
      <div className="wrap pagehead-grid">
        <div>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to={to('/')}>{t(ui.home)}</Link>
            {crumbs.map((c) => (
              <Fragment key={c.label.en}>
                <span aria-hidden="true">/</span>
                {c.path ? <Link to={to(c.path)}>{t(c.label)}</Link> : <span aria-current="page">{t(c.label)}</span>}
              </Fragment>
            ))}
          </nav>
          <h1>{t(title)}</h1>
          {lead && <p className="lead">{t(lead)}</p>}
        </div>
        {art && <Art name={art} size={240} className="pagehead-art" />}
      </div>
    </section>
  );
}

/* ---------- Photograph with sample marker ---------- */
export function Photo({ src, alt, w = 900, h = 640, sample = true, className = '' }) {
  const { t } = useLang();
  return (
    <figure className={`photo ${className}`}>
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      {sample && <figcaption className="sample-tag">{t(ui.samplePhoto)}</figcaption>}
    </figure>
  );
}

export function SampleTag() {
  const { t } = useLang();
  return <span className="sample-pill">{t(ui.sample)}</span>;
}

/* ---------- The Election Ledger ---------- */
const years = Array.from({ length: LEDGER_END - LEDGER_START + 1 }, (_, i) => LEDGER_START + i);
const perYear = years.map((y) => leaders.reduce((n, l) => n + l.elections.filter((e) => e.year === y).length, 0));
const maxPerYear = Math.max(...perYear);

function Mark({ type }) {
  return <i className={`mark mark-${type}`} aria-hidden="true" />;
}

/* ---------- Leader cards: the election record, one card per leader ---------- */
const span = LEDGER_END - LEDGER_START;
const typeCounts = Object.keys(electionTypes).map((k) => [k, leaders.reduce((n, l) => n + l.elections.filter((e) => e.type === k).length, 0)]);

function YearStrip({ elections }) {
  const x = (y) => 4 + ((y - LEDGER_START) / span) * 192;
  return (
    <svg className="lc-strip" viewBox="0 0 200 22" aria-hidden="true">
      <path d="M4 11H196" stroke="currentColor" strokeWidth=".8" opacity=".45" />
      {[1980, 1990, 2000, 2010, 2020].map((y) => <path key={y} d={`M${x(y)} 7V15`} stroke="currentColor" strokeWidth=".8" opacity=".45" />)}
      <path d={`M${x(elections[0].year)} 11H${x(elections[elections.length - 1].year)}`} stroke="var(--gold)" strokeWidth="2" />
      {elections.map((e, i) => <circle key={i} className={`lc-dot lc-${e.type}`} cx={x(e.year)} cy="11" r="3.6" style={{ '--i': i }} />)}
    </svg>
  );
}

export function LeaderCards() {
  const { t } = useLang();
  const [ref, live] = useInView({ threshold: 0.15 });
  const sorted = [...leaders].sort((a, b) => a.elections[0].year - b.elections[0].year);
  return (
    <div ref={ref} className={`lcards ${live ? 'live' : ''}`}>
      {sorted.map((l, k) => {
        const first = l.elections[0].year;
        const last = l.elections[l.elections.length - 1].year;
        return (
          <article key={l.id} className="lcard" style={{ '--k': k }}>
            <p className="lc-years">{first === last ? first : `${first} – ${last}`}</p>
            <h3>{t(l.name)}</h3>
            <p className="lc-office">{t(l.office)}</p>
            <YearStrip elections={l.elections} />
            <ul className="lc-list">
              {l.elections.map((e, i) => (
                <li key={i}><b>{e.year}</b><span>{t(e.seat)}</span><Mark type={e.type} /></li>
              ))}
            </ul>
            {l.note && <p className="lc-note">{t(l.note)}</p>}
          </article>
        );
      })}
      <aside className="lcard lcard-sum" style={{ '--k': sorted.length }}>
        <p className="lc-total">{totalElections}</p>
        <p className="lc-total-label">{t({ te: `ఎన్నికలు, ${leaders.length} మంది నాయకులు`, en: `elections for ${leaders.length} leaders` })}</p>
        <p className="lc-range">{LEDGER_START} – {LEDGER_END}</p>
        <ul className="lc-types">
          {typeCounts.map(([k, n]) => (
            <li key={k}><Mark type={k} /><span>{t(electionTypes[k])}</span><b>{n}</b></li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export function Ledger({ compact = false }) {
  const { t, lang } = useLang();
  const [openId, setOpenId] = useState(null);
  const [ref, live] = useInView({ threshold: 0.25 });
  const cols = { gridTemplateColumns: `var(--ledger-name) repeat(${years.length}, minmax(14px, 1fr))` };

  return (
    <div ref={ref} className={`ledger ${compact ? 'is-compact' : ''} ${live ? 'live' : ''}`}>
      <div className="ledger-scroll" tabIndex={0} aria-label={lang === 'te' ? 'ఎన్నికల పట్టిక, అడ్డంగా స్క్రోల్ చేయండి' : 'Election ledger, scroll sideways'}>
        <div className="ledger-grid" style={cols} role="table" aria-label={t({ te: 'ఎన్నికల సేవా రికార్డు 1980–2024', en: 'Election service record 1980–2024' })}>
          <div className="ledger-corner" role="columnheader">{t({ te: 'నాయకుడు', en: 'Leader' })}</div>
          {years.map((y) => (
            <div key={y} className={`ledger-year ${y % 5 === 0 ? 'major' : ''}`} role="columnheader">
              {y % 5 === 0 ? y : ''}
            </div>
          ))}

          {leaders.map((l) => {
            const first = l.elections[0].year;
            const last = l.elections[l.elections.length - 1].year;
            const isOpen = openId === l.id;
            return (
              <Fragment key={l.id}>
                <div className="ledger-name" role="rowheader">
                  <button aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : l.id)}>
                    <span className="ln">{t(l.name)}</span>
                    <span className="lc">{l.elections.length} {t({ te: 'ఎన్నికలు', en: l.elections.length === 1 ? 'election' : 'elections' })}</span>
                  </button>
                </div>
                {years.map((y) => {
                  const hits = l.elections.filter((e) => e.year === y);
                  const inSpan = y >= first && y <= last;
                  return (
                    <div key={y} style={{ '--i': y - LEDGER_START }} className={`ledger-cell ${inSpan ? 'span' : ''} ${y === first ? 'span-start' : ''} ${y === last ? 'span-end' : ''} ${(y - LEDGER_START) % 10 < 5 ? 'band' : ''}`} role="cell">
                      {hits.map((e, i) => (
                        <span key={i} className="hit" tabIndex={0} aria-label={`${y} ${t(e.seat)} ${t(electionTypes[e.type])}`}>
                          <Mark type={e.type} />
                          <span className="tip" role="tooltip">
                            <b>{y}</b> {t(e.seat)}<br />{t(electionTypes[e.type])}
                          </span>
                        </span>
                      ))}
                    </div>
                  );
                })}
                {isOpen && (
                  <div className="ledger-detail" style={{ gridColumn: '1 / -1' }} role="cell">
                    <p className="ld-office">{t(l.office)}</p>
                    <ul>
                      {l.elections.map((e, i) => (
                        <li key={i}><Mark type={e.type} /> <b>{e.year}</b> {t(e.seat)}, {t(electionTypes[e.type])}</li>
                      ))}
                    </ul>
                    {l.note && <p className="ld-note">{t(l.note)}</p>}
                  </div>
                )}
              </Fragment>
            );
          })}

          {!compact && (
            <>
              <div className="ledger-name ledger-total" role="rowheader">{t({ te: 'ఏడాదికి', en: 'Per year' })}</div>
              {perYear.map((n, i) => (
                <div key={i} style={{ '--i': i }} className="ledger-bar" role="cell" aria-label={`${years[i]}: ${n}`}>
                  {n > 0 && <i style={{ height: `${(n / maxPerYear) * 100}%` }} />}
                </div>
              ))}
            </>
          )}
        </div>
      </div>
      <div className="ledger-foot">
        <ul className="ledger-legend">
          {Object.entries(electionTypes).map(([k, v]) => (
            <li key={k}><Mark type={k} /> {t(v)}</li>
          ))}
        </ul>
        <p>
          {t({
            te: `ప్రొఫైల్‌లో నమోదైన ${totalElections} ఎన్నికలు. వివరాలకు నాయకుడి పేరుపై నొక్కండి.`,
            en: `${totalElections} elections recorded in his profile. Select a leader’s name for details.`,
          })}
        </p>
      </div>
    </div>
  );
}

/* ---------- Journey timeline ---------- */
export function Timeline({ onlyKey = false, filterable = false }) {
  const { t } = useLang();
  const [cat, setCat] = useState('all');
  const spine = useScrollProgress();
  const dated = journey.filter((j) => (j.year || j.yearLabel) && (!onlyKey || j.key) && (cat === 'all' || j.cat === cat));
  const undated = journey.filter((j) => !j.year && !j.yearLabel && (cat === 'all' || j.cat === cat));

  return (
    <div className="timeline-wrap">
      {filterable && (
        <div className="chips" role="group" aria-label={t({ te: 'విభాగం ఎంచుకోండి', en: 'Filter by category' })}>
          {Object.entries(journeyCats).map(([k, v]) => (
            <button key={k} className="chip" aria-pressed={cat === k} onClick={() => setCat(k)}>{t(v)}</button>
          ))}
        </div>
      )}
      <ol className="timeline" ref={spine}>
        {dated.map((j) => (
          <li key={(j.year || '') + j.title.en} className={`tl-item cat-${j.cat}`}>
            <span className={`tl-year${j.yearLabel ? ' tl-year-word' : ''}`}>{j.year || t(j.yearLabel)}</span>
            <div className="tl-body">
              <h3>{t(j.title)}</h3>
              <p className="tl-place">{t(j.place)}</p>
              <p>{t(j.text)}</p>
            </div>
          </li>
        ))}
      </ol>
      {!onlyKey && undated.length > 0 && (
        <div className="undated">
          <h3>{t({ te: 'తేదీలు నిర్ధారించవలసిన బాధ్యతలు', en: 'Roles whose dates are still to be confirmed' })}</h3>
          <ul>
            {undated.map((j) => (
              <li key={j.title.en} className={`cat-${j.cat}`}>
                <b>{t(j.title)}</b>
                <span>{t(j.place)}. {t(j.text)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {dated.length === 0 && undated.length === 0 && <p>{t({ te: 'ఈ విభాగంలో ఇంకా అంశాలు లేవు.', en: 'Nothing in this category yet.' })}</p>}
    </div>
  );
}

/* ---------- Forms (front-end only; no data leaves the browser) ---------- */
export function Form({ fields, submitLabel, kind }) {
  const { t, lang } = useLang();
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs = {};
    fields.forEach((f) => {
      const v = (data.get(f.name) || '').toString().trim();
      if (f.required && !v) errs[f.name] = t({ te: 'ఈ వివరం తప్పనిసరి.', en: 'This field is required.' });
      else if (f.type === 'tel' && v && !/^[6-9]\d{9}$/.test(v.replace(/\D/g, '').slice(-10)))
        errs[f.name] = t({ te: '10 అంకెల మొబైల్ నంబర్ రాయండి.', en: 'Enter a 10-digit mobile number.' });
      else if (f.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) errs[f.name] = t({ te: 'సరైన ఈమెయిల్ రాయండి.', en: 'Enter a valid email address.' });
    });
    if (!data.get('consent')) errs.consent = t({ te: 'కొనసాగడానికి అంగీకారం తెలపండి.', en: 'Tick the consent box to continue.' });
    setErrors(errs);
    if (Object.keys(errs).length === 0) setDone(true);
    else e.currentTarget.querySelector(`[name="${Object.keys(errs)[0]}"]`)?.focus();
  };

  if (done)
    return (
      <div className="form-done" role="status">
        <Art name="mail" size={120} />
        <p><b>{t({ te: 'మీ వివరాలు నమోదయ్యాయి.', en: 'Your details are ready to send.' })}</b></p>
        <p>{t({ te: 'ఇది ప్రివ్యూ వెర్షన్ — ఫారాలు ఇంకా కార్యాలయానికి అనుసంధానం కాలేదు.', en: 'This is a preview — forms are not yet connected to the office.' })}</p>
        <button className="btn btn-line" onClick={() => setDone(false)}>{t({ te: 'మరొకటి పంపండి', en: 'Send another' })}</button>
      </div>
    );

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => {
        const id = `${kind}-${f.name}`;
        const err = errors[f.name];
        const common = { id, name: f.name, 'aria-invalid': !!err, 'aria-describedby': err ? `${id}-err` : undefined };
        return (
          <div key={f.name} className={`field ${f.wide ? 'wide' : ''}`}>
            <label htmlFor={id}>
              {t(f.label)} {!f.required && <span className="opt">({t({ te: 'ఐచ్ఛికం', en: 'optional' })})</span>}
            </label>
            {f.type === 'textarea' ? (
              <textarea rows={5} {...common} />
            ) : f.type === 'select' ? (
              <select {...common} defaultValue="">
                <option value="" disabled>{t({ te: 'ఎంచుకోండి', en: 'Choose one' })}</option>
                {f.options.map((o) => <option key={o.en} value={o.en}>{t(o)}</option>)}
              </select>
            ) : (
              <input
                type={f.type || 'text'}
                inputMode={f.type === 'tel' ? 'tel' : f.type === 'email' ? 'email' : undefined}
                autoComplete={f.auto}
                {...common}
              />
            )}
            {err && <p className="err" id={`${id}-err`}>{err}</p>}
          </div>
        );
      })}
      <div className="field wide consent">
        <label>
          <input type="checkbox" name="consent" aria-invalid={!!errors.consent} />
          <span>
            {t({
              te: 'ఈ అభ్యర్థనకు స్పందించడం కోసం మాత్రమే నా వివరాలను ఉపయోగించడానికి అంగీకరిస్తున్నాను. నన్ను ఏ జాబితాలోనూ స్వయంచాలకంగా చేర్చరు.',
              en: 'I agree that my details are used only to respond to this request. I will not be added to any list automatically.',
            })}
          </span>
        </label>
        {errors.consent && <p className="err">{errors.consent}</p>}
      </div>
      <div className="field wide">
        <button type="submit" className="btn btn-navy">{t(submitLabel)}</button>
        <p className="fine">{lang === 'te' ? 'మీ సమాచారం ఎలా ఉపయోగిస్తామో ' : 'How we use your information: '}<Link to={lang === 'te' ? '/privacy' : '/en/privacy'}>{lang === 'te' ? 'గోప్యతా విధానం' : 'privacy policy'}</Link>.</p>
      </div>
    </form>
  );
}

export const F = {
  name: { name: 'name', label: { te: 'పేరు', en: 'Name' }, required: true, auto: 'name' },
  phone: { name: 'phone', type: 'tel', label: { te: 'ఫోన్ నంబర్', en: 'Phone number' }, required: true, auto: 'tel' },
  email: { name: 'email', type: 'email', label: { te: 'ఈమెయిల్', en: 'Email' }, auto: 'email' },
  area: { name: 'area', label: { te: 'గ్రామం / ప్రాంతం', en: 'Village or area' }, required: true },
  message: { name: 'message', type: 'textarea', label: { te: 'సందేశం', en: 'Message' }, required: true, wide: true },
};
