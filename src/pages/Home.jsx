import { Link } from 'react-router-dom';
import { LeaderCards, Photo, SampleTag } from '../components/Blocks.jsx';
import { useLang, useMeta, fmtDate } from '../i18n/lang.jsx';
import { ui } from '../i18n/ui.js';
import { person, intro, earlyLife, organisations, facts, journey, quotes, brand } from '../data/profile.js';
import { CountUp, Rotator, Marquee, useParallax } from '../components/Motion.jsx';
import { news, albums, photo, PORTRAIT } from '../data/samples.js';
import { Divider, Finial } from '../components/Ornament.jsx';

const RULER = [1953, 1980, 1985, 1996, 2024];
const unquote = (s) => s.replace(/[“”"]/g, '');

// Sample photo per organisation (swap for his own photographs before launch).
const FIELD_PHOTO = { rss: 'g3', bks: 'g6', gb: 'g14', apus: 'i3' };

/* ---------- Cover: the poster ---------- */
function Cover() {
  const { t, to, lang } = useLang();
  const portraitRef = useParallax(-0.05);
  const start = 1950, end = 2026;
  const pos = (y) => `${((y - start) / (end - start)) * 100}%`;
  return (
    <section className="cover">
      <div className="wrap cover-grid">
        <figure className="cover-arch" ref={portraitRef}>
          <Finial className="arch-finial" />
          <div className="arch-frame">
            <img src={PORTRAIT} alt={t({ te: 'శ్రీ గడ్డం నరసింహ చిత్రం', en: 'Portrait of Shri Gaddam Narsimha' })} width="1086" height="1448" fetchpriority="high" />
          </div>
        </figure>
        <div className="cover-text">
          <p className="cover-tag">{t(person.tagline)}</p>
          <h1 className="cover-name" lang="te">
            <span className="ln-mask"><span className="hl">గడ్డం నరసింహ</span></span>
          </h1>
          {lang === 'te' && <p className="cover-en" lang="en">Shri Gaddam Narsimha</p>}
          <Divider className="cover-divider" />
          <dl className="cover-aka">
            <div><dt>{t({ te: 'ప్రజాదరణ పొందిన పేరు', en: 'Popularly known as' })}</dt><dd>{unquote(t(person.knownAs))}</dd></div>
            <div><dt>{t({ te: 'ప్రజలు పిలిచే పేరు', en: 'Public call' })}</dt><dd>{unquote(t(person.publicCall))}</dd></div>
          </dl>
          <p className="cover-roles">
            <span>{t(brand.rolesLead)}</span>
            <Rotator words={t(brand.roles)} />
          </p>
          <div className="cover-ctas">
            <Link to={to('/about')} className="btn btn-gold">{t(ui.knowMore)}</Link>
            <Link to={to('/journey')} className="btn btn-ghost">{t(ui.exploreJourney)}</Link>
          </div>
        </div>
      </div>
      <div className="cover-foot">
        <div className="wrap">
          <div className="ruler" aria-label={t({ te: 'జీవన రేఖ 1953 నుండి', en: 'Life line from 1953' })}>
            <div className="ruler-line" />
            <i className="ruler-runner" aria-hidden="true" />
            {Array.from({ length: (end - start) / 2 + 1 }, (_, i) => start + i * 2).map((y, i) => (
              <i key={y} className={`tick ${y % 10 === 0 ? 'tick-10' : ''}`} style={{ left: pos(y), animationDelay: `${0.9 + i * 0.015}s` }} />
            ))}
            {RULER.map((y, i) => {
              const j = journey.find((x) => x.year === y);
              return (
                <Link key={y} to={to('/journey')} className={`ruler-stop ${i % 2 ? 'low' : ''}`} style={{ left: pos(y), animationDelay: `${1.1 + i * 0.15}s` }}>
                  <b>{y}</b>
                  <span>{t(j.title)}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- The record in four lines, on a saffron field ---------- */
function Record() {
  const { t } = useLang();
  return (
    <section className="record-band" aria-label={t({ te: 'ముఖ్యాంశాలు', en: 'At a glance' })}>
      <div className="wrap">
        <p className="record-lede">{t(brand.positioning)}</p>
        <Divider />
        <dl className="record-rows">
          {facts.map((f) => (
            <div key={f.value} className="record-row">
              <dt>{t(f.label)}</dt>
              <CountUp value={f.value} />
            </div>
          ))}
        </dl>
      </div>
      <Marquee items={t(brand.places)} speed={50} />
    </section>
  );
}

/* ---------- Where it began ---------- */
function Origin() {
  const { t, to } = useLang();
  const [first, ...rest] = t(earlyLife);
  return (
    <section className="section origin">
      <div className="wrap origin-grid">
        <div className="origin-photo">
          <Photo src={photo('g14')} alt="" />
          <p className="origin-place">{t({ te: 'అరుట్ల, 1953', en: 'Arutla, 1953' })}</p>
        </div>
        <div className="origin-text">
          <h2>{t({ te: 'అరుట్ల నుంచి మొదలైన ప్రయాణం', en: 'A journey that began in Arutla' })}</h2>
          <Divider />
          <p className="serif-lede">{first}</p>
          {rest.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          <Link to={to('/about')} className="textlink">{t(ui.fullProfile)}</Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- Milestones: the register ---------- */
function Milestones() {
  const { t, to } = useLang();
  const key = journey.filter((j) => j.key);
  return (
    <section className="section register">
      <div className="wrap">
        <div className="sec-head">
          <h2>{t({ te: 'ప్రస్థానంలో మైలురాళ్లు', en: 'Milestones along the way' })}</h2>
          <Divider />
          <Link to={to('/journey')} className="textlink on-dark">{t(ui.fullJourney)}</Link>
        </div>
        <ol className="register-list">
          {key.map((j) => (
            <li key={j.year}>
              <span className="reg-year">{j.year}</span>
              <div className="reg-body">
                <h3>{t(j.title)}</h3>
                <p className="reg-place">{t(j.place)}</p>
                <p>{t(j.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Four fields of service ---------- */
function Fields() {
  const { t, to } = useLang();
  return (
    <section className="section fields2">
      <div className="wrap">
        <div className="sec-head">
          <h2>{t({ te: 'నాలుగు రంగాల్లో సేవ', en: 'Service in four fields' })}</h2>
          <Divider />
          <p className="sec-lead">{t({ te: 'సంఘ్, రైతులు, గ్రామాలు, విద్య. ప్రతి రంగంలో నాయకత్వ బాధ్యతలు.', en: 'The Sangh, farmers, villages and schools, with leadership roles in each.' })}</p>
        </div>
        <div className="field2-list">
          {organisations.map((o) => (
            <article key={o.id} className="field2">
              <p className="field2-span">{t(o.span)}</p>
              <div className="field2-body">
                <h3>{t(o.name)}</h3>
                <p>{t(o.body)}</p>
                <p className="field2-roles">{t(o.roles).join('; ')}</p>
              </div>
              <Photo src={photo(FIELD_PHOTO[o.id])} alt="" className="field2-photo" />
            </article>
          ))}
        </div>
        <Link to={to('/experience')} className="textlink">{t({ te: 'సంస్థాగత అనుభవం పూర్తిగా', en: 'Full organisational experience' })}</Link>
      </div>
    </section>
  );
}

function LedgerSection() {
  const { t, to } = useLang();
  return (
    <section className="section ledger-sec" id="elections">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>{t({ te: 'నాలుగు దశాబ్దాల ఎన్నికల సేవ', en: 'Four decades of election work' })}</h2>
          <Divider />
            <p className="sec-lead">{t({ te: 'ఏడుగురు నాయకుల ఎన్నికల్లో తెరవెనుక సమన్వయం, సంస్థాగత సహకారం. ఏడాది వారీగా.', en: 'Behind-the-scenes coordination and organisational support for seven leaders, year by year.' })}</p>
          </div>
        </div>
        <LeaderCards />
        <Link to={to('/experience')} className="textlink">{t({ te: 'ప్రతి ఎన్నిక వివరాలు', en: 'Details of every election' })}</Link>
      </div>
    </section>
  );
}

/* ---------- In his words ---------- */
function Words() {
  const { t, to } = useLang();
  return (
    <section className="section voice">
      <div className="wrap voice-grid">
        <Divider />
        <figure>
          <blockquote><p>{t(quotes[0])}</p></blockquote>
          <figcaption>{t(person.honorific)}</figcaption>
        </figure>
        <Link to={to('/vision')} className="textlink on-dark">{t({ te: 'ఆయన దృక్పథం', en: 'His perspective' })}</Link>
      </div>
    </section>
  );
}

function NewsPreview() {
  const { t, to, lang } = useLang();
  return (
    <section className="section news2">
      <div className="wrap">
        <div className="sec-head">
          <h2>{t({ te: 'తాజా వార్తలు', en: 'Latest news' })}</h2>
          <Divider />
          <Link to={to('/news')} className="textlink">{t(ui.allNews)}</Link>
        </div>
        <div className="news-grid">
          {news.slice(0, 3).map((n, i) => (
            <article key={n.slug} className={`news-item ${i === 0 ? 'lead-item' : ''}`}>
              <Photo src={n.img} alt="" />
              <div>
                <p className="meta"><time dateTime={n.date}>{fmtDate(n.date, lang)}</time> <SampleTag /></p>
                <h3><Link to={to('/news')}>{t(n.title)}</Link></h3>
                <p>{t(n.text)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  const { t, to } = useLang();
  const picks = albums.flatMap((a) => a.photos.slice(0, 2)).slice(0, 5);
  return (
    <section className="section gallery-prev">
      <div className="wrap">
        <div className="sec-head">
          <h2>{t({ te: 'ఫోటోలు', en: 'Photographs' })}</h2>
          <Divider />
          <Link to={to('/gallery')} className="textlink">{t(ui.allPhotos)}</Link>
        </div>
        <div className="mosaic">
          {picks.map((p, i) => (
            <Photo key={p} src={photo(p)} alt="" className={`m${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing: the phone number is the call to action ---------- */
export function Engage() {
  const { t, to } = useLang();
  const num = person.phones[0].replace(/(\d{5})(\d{5})/, '$1 $2');
  return (
    <section className="reach">
      <div className="wrap reach-grid">
        <div>
          <h2>{t({ te: 'కార్యాలయాన్ని సంప్రదించండి', en: 'Reach the office' })}</h2>
          <Divider />
          <p className="reach-lead">{t({ te: 'కార్యక్రమానికి ఆహ్వానం, సమావేశం, లేదా ఏ విషయమైనా. ఫోన్ చేయండి లేదా WhatsAppలో సందేశం పంపండి.', en: 'For an invitation, a meeting or anything else, call or send a WhatsApp message.' })}</p>
        </div>
        <div className="reach-actions">
          <a className="reach-number" href={`tel:+91${person.phones[0]}`}>{num}</a>
          <div className="reach-links">
            <a className="btn btn-gold" href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noopener">{t({ te: 'WhatsAppలో సందేశం', en: 'Message on WhatsApp' })}</a>
            <Link className="btn btn-ghost" to={to('/get-involved#invite')}>{t({ te: 'కార్యక్రమానికి ఆహ్వానించండి', en: 'Invite him to an event' })}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useLang();
  useMeta(null, t(intro));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Gaddam Narsimha', alternateName: ['గడ్డం నరసింహ', 'Narsimha Sir RSS'], birthDate: '1953-02-11', email: person.email }) }} />
      <Cover />
      <Record />
      <Origin />
      <Milestones />
      <Fields />
      <LedgerSection />
      <Words />
      <NewsPreview />
      <GalleryPreview />
      <Engage />
    </>
  );
}
