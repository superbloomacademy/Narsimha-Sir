import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Art, { Arrow } from '../components/Art.jsx';
import { PageHead, Photo, SampleTag, Form, F } from '../components/Blocks.jsx';
import { useLang, useMeta, fmtDate } from '../i18n/lang.jsx';
import { ui, legal } from '../i18n/ui.js';
import { person, organisations } from '../data/profile.js';
import { news, media, mediaKinds, albums, events, initiatives, photo } from '../data/samples.js';
import { Engage } from './Home.jsx';

const orgName = (id) => organisations.find((o) => o.id === id);

/* ---------------- Work & initiatives ---------------- */
export function Work() {
  const { t, to } = useLang();
  const title = { te: 'సేవా కార్యక్రమాలు', en: 'Work and initiatives' };
  const lead = { te: 'ఆయన చేపట్టిన కార్యక్రమాలు — తేదీ, ప్రదేశం, ఫలితం, ఆధారాలతో.', en: 'Activities he has led — with date, place, outcome and evidence.' };
  useMeta(t(title), t(lead));
  const [area, setArea] = useState('all');
  const list = initiatives.filter((i) => area === 'all' || i.area === area);
  return (
    <>
      <PageHead art="hands" title={title} lead={lead} crumbs={[{ label: { te: 'సేవా కార్యక్రమాలు', en: 'Work' } }]} />
      <section className="section">
        <div className="wrap">
          <div className="chips" role="group" aria-label={t({ te: 'రంగం ఎంచుకోండి', en: 'Filter by field' })}>
            <button className="chip" aria-pressed={area === 'all'} onClick={() => setArea('all')}>{t({ te: 'అన్నీ', en: 'All' })}</button>
            {organisations.map((o) => (
              <button key={o.id} className="chip" aria-pressed={area === o.id} onClick={() => setArea(o.id)}>{t(o.short)}</button>
            ))}
          </div>
          <div className="work-grid">
            {list.map((i) => (
              <article key={i.slug} className="work-item">
                <Photo src={i.img} alt="" />
                <p className="meta">{t(orgName(i.area).short)} <SampleTag /></p>
                <h3><Link to={to(`/work/${i.slug}`)}>{t(i.title)}</Link></h3>
                <Link to={to(`/work/${i.slug}`)} className="textlink">{t(ui.viewDetails)} <Arrow /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function WorkDetail() {
  const { slug } = useParams();
  const { t, to } = useLang();
  const item = initiatives.find((i) => i.slug === slug);
  useMeta(item ? t(item.title) : '404', '');
  if (!item) return <NotFound />;
  const o = orgName(item.area);
  const parts = [
    [{ te: 'నేపథ్యం', en: 'Background' }, { te: 'ఈ కార్యక్రమం ఎందుకు అవసరమైంది?', en: 'Why was this programme needed?' }],
    [{ te: 'లక్ష్యం', en: 'Objective' }, { te: 'ఏం సాధించాలనుకున్నారు?', en: 'What did it set out to achieve?' }],
    [{ te: 'ఏం చేశారు', en: 'What was done' }, { te: 'కార్యక్రమంలో జరిగిన పనులు.', en: 'The work carried out.' }],
    [{ te: 'పాల్గొన్నవారు', en: 'People and organisations involved' }, { te: 'ఎవరు భాగస్వాములయ్యారు?', en: 'Who took part?' }],
    [{ te: 'నమోదైన ఫలితం', en: 'Documented outcome' }, { te: 'ఆధారాలతో కూడిన ఫలితం మాత్రమే.', en: 'Only outcomes that can be evidenced.' }],
  ];
  return (
    <>
      <PageHead art={o.art} title={item.title} lead={o.name} crumbs={[{ label: { te: 'సేవా కార్యక్రమాలు', en: 'Work' }, path: '/work' }, { label: item.title }]} />
      <section className="section">
        <div className="wrap detail-grid">
          <Photo src={photo(item.slug, 1200, 800)} alt="" w={1200} h={800} />
          <div className="prose">
            <dl className="details inline">
              <div><dt>{t({ te: 'తేదీ', en: 'Date' })}</dt><dd className="pending">{t(ui.toConfirm)}</dd></div>
              <div><dt>{t({ te: 'ప్రదేశం', en: 'Place' })}</dt><dd className="pending">{t({ te: 'జోడించాలి', en: 'To be added' })}</dd></div>
            </dl>
            {parts.map(([h, p]) => (
              <div key={h.en}>
                <h2>{t(h)}</h2>
                <p className="pending">{t(p)}</p>
              </div>
            ))}
            <h2>{t({ te: 'పత్రికా కథనాలు', en: 'Press coverage' })}</h2>
            <p className="pending">{t({ te: 'మూలం మరియు తేదీతో లింకులు.', en: 'Links with source and date.' })}</p>
            <Link to={to('/work')} className="textlink">{t({ te: 'అన్ని కార్యక్రమాలు', en: 'All initiatives' })} <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- News ---------------- */
export function News() {
  const { t, lang } = useLang();
  const title = { te: 'వార్తలు మరియు అప్‌డేట్స్', en: 'News and updates' };
  const lead = { te: 'అధికారిక ప్రకటనలు మరియు తాజా కార్యక్రమాలు.', en: 'Official announcements and recent activity.' };
  useMeta(t(title), t(lead));
  return (
    <>
      <PageHead art="paper" title={title} lead={lead} crumbs={[{ label: { te: 'వార్తలు', en: 'News' } }]} />
      <section className="section">
        <div className="wrap news-list">
          {news.map((n) => (
            <article key={n.slug} className="news-row">
              <Photo src={n.img} alt="" />
              <div>
                <p className="meta"><time dateTime={n.date}>{fmtDate(n.date, lang)}</time>, {t(n.source)} <SampleTag /></p>
                <h2>{t(n.title)}</h2>
                <p>{t(n.text)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

/* ---------------- Media coverage ---------------- */
export function Media() {
  const { t, lang } = useLang();
  const title = { te: 'మీడియా కవరేజ్', en: 'Media coverage' };
  const lead = { te: 'పత్రికా కథనాలు, ఇంటర్వ్యూలు, ప్రసంగాలు, వీడియోలు — మూలం, తేదీతో.', en: 'Articles, interviews, speeches and videos — each with its source and date.' };
  useMeta(t(title), t(lead));
  const [kind, setKind] = useState('all');
  const list = media.filter((m) => kind === 'all' || m.kind === kind);
  return (
    <>
      <PageHead art="camera" title={title} lead={lead} crumbs={[{ label: { te: 'మీడియా', en: 'Media' } }]} />
      <section className="section">
        <div className="wrap">
          <div className="chips" role="group">
            {Object.entries(mediaKinds).map(([k, v]) => (
              <button key={k} className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>{t(v)}</button>
            ))}
          </div>
          <div className="media-grid">
            {list.map((m, i) => (
              <article key={i} className="media-item">
                <div className="media-thumb">
                  <Photo src={m.img} alt="" />
                  {m.kind === 'video' && <span className="play" aria-hidden="true" />}
                </div>
                <p className="meta">{t(mediaKinds[m.kind])}, {t(m.outlet)} <SampleTag /></p>
                <h3>{t(m.title)}</h3>
                <p className="meta"><time dateTime={m.date}>{fmtDate(m.date, lang)}</time></p>
              </article>
            ))}
            {list.length === 0 && <p>{t({ te: 'ఈ విభాగంలో ఇంకా అంశాలు లేవు.', en: 'Nothing in this category yet.' })}</p>}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Gallery ---------------- */
export function Gallery() {
  const { t } = useLang();
  const title = { te: 'ఫోటో గ్యాలరీ', en: 'Photo gallery' };
  const lead = { te: 'కార్యక్రమాలు, సమావేశాలు, సేవా కార్యక్రమాల ఫోటోలు.', en: 'Photographs from programmes, meetings and community work.' };
  useMeta(t(title), t(lead));
  const [open, setOpen] = useState(null);
  return (
    <>
      <PageHead art="camera" title={title} lead={lead} crumbs={[{ label: { te: 'ఫోటోలు', en: 'Gallery' } }]} />
      {albums.map((a) => (
        <section key={a.id} className="section album">
          <div className="wrap">
            <h2>{t(a.title)} <span className="count">{a.photos.length}</span></h2>
            <div className="album-grid">
              {a.photos.map((p) => (
                <button key={p} className="album-btn" onClick={() => setOpen(p)} aria-label={t({ te: 'ఫోటో పెద్దదిగా చూడండి', en: 'View larger' })}>
                  <Photo src={photo(p, 700, 520)} alt="" w={700} h={520} />
                </button>
              ))}
            </div>
          </div>
        </section>
      ))}
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <img src={photo(open, 1600, 1100)} alt="" />
          <button className="btn btn-gold" autoFocus onClick={() => setOpen(null)}>{t(ui.close)}</button>
        </div>
      )}
    </>
  );
}

/* ---------------- Events ---------------- */
export function Events() {
  const { t, lang, to } = useLang();
  const title = { te: 'కార్యక్రమాలు', en: 'Events' };
  const lead = { te: 'రాబోయే మరియు గత కార్యక్రమాలు.', en: 'Upcoming and past events.' };
  useMeta(t(title), t(lead));
  const up = events.filter((e) => e.upcoming);
  const past = events.filter((e) => !e.upcoming);
  const d = (iso) => new Date(iso + 'T00:00:00');
  return (
    <>
      <PageHead art="calendar" title={title} lead={lead} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="wrap">
          <h2>{t({ te: 'రాబోయే కార్యక్రమాలు', en: 'Upcoming' })}</h2>
          <ul className="event-list">
            {up.map((e, i) => (
              <li key={i} className="event">
                <div className="event-date">
                  <b>{d(e.date).getDate()}</b>
                  <span>{d(e.date).toLocaleDateString(lang === 'te' ? 'te-IN' : 'en-IN', { month: 'short', year: 'numeric' })}</span>
                </div>
                <div>
                  <h3>{t(e.title)} <SampleTag /></h3>
                  <p>{e.time}, {t(e.place)}</p>
                </div>
                <a className="textlink" href="#" aria-disabled="true">{t({ te: 'మ్యాప్', en: 'Map' })}</a>
              </li>
            ))}
          </ul>
          <h2>{t({ te: 'గత కార్యక్రమాలు', en: 'Past events' })}</h2>
          <div className="news-grid">
            {past.map((e, i) => (
              <article key={i} className="news-item">
                <Photo src={e.img} alt="" />
                <p className="meta"><time dateTime={e.date}>{fmtDate(e.date, lang)}</time>, {t(e.place)}</p>
                <h3>{t(e.title)}</h3>
              </article>
            ))}
          </div>
          <Link to={to('/get-involved#invite')} className="btn btn-navy">{t({ te: 'మీ కార్యక్రమానికి ఆహ్వానించండి', en: 'Invite him to your event' })}</Link>
        </div>
      </section>
    </>
  );
}

/* ---------------- Get involved ---------------- */
export function GetInvolved() {
  const { t } = useLang();
  const title = { te: 'భాగస్వాములు కండి', en: 'Get involved' };
  const lead = { te: 'WhatsAppలో సంప్రదించండి లేదా కార్యక్రమానికి ఆహ్వానించండి.', en: 'Connect on WhatsApp, or invite him to a programme.' };
  useMeta(t(title), t(lead));
  const blocks = [
    {
      id: 'invite', art: 'calendar', title: { te: 'కార్యక్రమానికి ఆహ్వానం', en: 'Event invitation' }, submit: { te: 'ఆహ్వానం పంపండి', en: 'Send invitation' },
      fields: [F.name, F.phone, { name: 'location', label: { te: 'ప్రదేశం', en: 'Location' }, required: true },
        { name: 'etype', label: { te: 'కార్యక్రమం రకం', en: 'Event type' }, required: true },
        { name: 'date', type: 'date', label: { te: 'ప్రతిపాదిత తేదీ', en: 'Proposed date' }, required: true },
        { ...F.message, required: false }],
    },
  ];
  return (
    <>
      <PageHead art="hands" title={title} lead={lead} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="wrap wa-band">
          <Art name="chat" size={180} />
          <div>
            <h2>{t({ te: 'WhatsAppలో కలవండి', en: 'Connect on WhatsApp' })}</h2>
            <p>{t({ te: 'కార్యాలయ నంబర్‌కు నేరుగా సందేశం పంపవచ్చు. అప్‌డేట్స్ కావాలంటే మీరే అడగండి — ఎవరినీ స్వయంచాలకంగా జాబితాలో చేర్చం, అడగని సందేశాలు పంపం.', en: 'Message the office number directly. If you want updates, just ask — nobody is added to a list automatically, and we never send unsolicited messages.' })}</p>
            <a className="btn btn-gold" href={`https://wa.me/${person.whatsapp}`} target="_blank" rel="noopener">{t(ui.whatsapp)}</a>
          </div>
        </div>
      </section>
      {blocks.map((b, i) => (
        <section key={b.id} id={b.id} className={`section ${i % 2 === 0 ? 'tint' : ''}`}>
          <div className="wrap form-split">
            <div>
              <Art name={b.art} size={200} className="art-lg" />
              <h2>{t(b.title)}</h2>
            </div>
            <Form kind={b.id} fields={b.fields} submitLabel={b.submit} />
          </div>
        </section>
      ))}
    </>
  );
}

/* ---------------- Press kit ---------------- */
export function PressKit() {
  const { t } = useLang();
  const title = { te: 'ప్రెస్ కిట్', en: 'Press kit' };
  const lead = { te: 'జర్నలిస్టుల కోసం ఆమోదించిన జీవిత చరిత్రలు, ఫోటోలు, సంప్రదింపు వివరాలు.', en: 'Approved biographies, photographs and contact details for journalists.' };
  useMeta(t(title), t(lead));
  const bios = [
    { len: { te: 'సంక్షిప్త', en: 'Short' }, text: { te: 'శ్రీ గడ్డం నరసింహ (జ. 1953) — 40 ఏళ్లకు పైగా RSSతో అనుబంధం ఉన్న సామాజిక కార్యకర్త, పదవీ విరమణ పొందిన ప్రభుత్వ ఉపాధ్యాయుడు. భారతీయ కిసాన్ సంఘ్, గ్రామ భారతి తెలంగాణ రాష్ట్ర వైస్ ప్రెసిడెంట్‌గా పనిచేశారు.', en: 'Shri Gaddam Narsimha (b. 1953) is a social worker associated with the RSS for over 40 years and a retired government teacher. He has served as State Vice-President of Bharatiya Kisan Sangh and of Grama Bharathi in Telangana.' } },
    { len: { te: 'మధ్యస్థ', en: 'Medium' }, text: { te: 'రంగారెడ్డి–నల్గొండ సరిహద్దులోని అరుట్ల గ్రామంలో వ్యవసాయ కుటుంబంలో జన్మించిన శ్రీ గడ్డం నరసింహ, ఉమ్మడి రంగారెడ్డి జిల్లా కార్యవాహగా, భాగ్యనగర్ విభాగ్ సహ-కార్యవాహగా సంఘ్ బాధ్యతలు నిర్వర్తించారు. BKS, గ్రామ భారతి రాష్ట్ర వైస్ ప్రెసిడెంట్‌గా, APUS వ్యవస్థాపక సభ్యుడిగా పనిచేశారు. 1980 నుంచి 2024 వరకు పలువురు BJP నాయకుల ఎన్నికల్లో సంస్థాగత సహకారం అందించారు.', en: 'Born into a farming family in Arutla on the Ranga Reddy–Nalgonda border, Shri Gaddam Narsimha served the RSS as Zilla Karyavaha of undivided Ranga Reddy district and as Bhagyanagar Vibhag Saha-Karyavaha. He has been State Vice-President of BKS and Grama Bharathi in Telangana, and a founding member of APUS. Between 1980 and 2024 he gave organisational support in elections for several BJP leaders.' } },
  ];
  const downloads = [
    { te: 'తెలుగు ప్రొఫైల్ (PDF)', en: 'Telugu profile (PDF)' },
    { te: 'ఇంగ్లీష్ ప్రొఫైల్ (PDF)', en: 'English profile (PDF)' },
    { te: 'విస్తృత జీవిత చరిత్ర (PDF)', en: 'Detailed biography (PDF)' },
    { te: 'హై-రెజల్యూషన్ ఫోటోలు (ZIP)', en: 'High-resolution photographs (ZIP)' },
  ];
  return (
    <>
      <PageHead art="document" title={title} lead={lead} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="wrap">
          <h2>{t({ te: 'జీవిత చరిత్రలు', en: 'Biographies' })}</h2>
          <div className="bios">
            {bios.map((b) => (
              <article key={b.len.en} className="bio">
                <h3>{t(b.len)}</h3>
                <p>{t(b.text)}</p>
              </article>
            ))}
          </div>
          <h2>{t({ te: 'డౌన్‌లోడ్‌లు', en: 'Downloads' })}</h2>
          <ul className="downloads">
            {downloads.map((d) => (
              <li key={d.en}>
                <Art name="document" size={90} />
                <span>{t(d)}</span>
                <span className="pending">{t({ te: 'ఆమోదం తర్వాత', en: 'After approval' })}</span>
              </li>
            ))}
          </ul>
          <p className="fine">{t({ te: 'మీడియా సంప్రదింపు: ', en: 'Media contact: ' })}<a href={`mailto:${person.email}`}>{person.email}</a></p>
        </div>
      </section>
    </>
  );
}

/* ---------------- Contact ---------------- */
export function Contact() {
  const { t } = useLang();
  const title = { te: 'సంప్రదించండి', en: 'Contact' };
  const lead = { te: 'కార్యాలయాన్ని ఫోన్, WhatsApp లేదా ఈమెయిల్ ద్వారా సంప్రదించండి.', en: 'Reach the office by phone, WhatsApp or email.' };
  useMeta(t(title), t(lead));
  const channels = [
    { art: 'phone', label: ui.call, value: person.phones.map((p) => p.replace(/(\d{5})(\d{5})/, '$1 $2')).join(', '), href: `tel:+91${person.phones[0]}` },
    { art: 'chat', label: ui.whatsapp, value: person.phones[0].replace(/(\d{5})(\d{5})/, '$1 $2'), href: `https://wa.me/${person.whatsapp}`, ext: true },
    { art: 'mail', label: ui.email, value: person.email, href: `mailto:${person.email}` },
    { art: 'pin', label: { te: 'కార్యాలయం', en: 'Office' }, value: t({ te: 'హస్తినాపురం, హైదరాబాద్ — కార్యాలయ చిరునామా ఆమోదం తర్వాత', en: 'Hastinapuram, Hyderabad — office address after approval' }) },
  ];
  return (
    <>
      <PageHead title={title} lead={lead} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="wrap channels">
          {channels.map((c) => {
            const inner = (<><Art name={c.art} size={150} /><h2>{t(c.label)}</h2><p>{c.value}</p></>);
            return c.href ? (
              <a key={c.art} className="channel" href={c.href} target={c.ext ? '_blank' : undefined} rel={c.ext ? 'noopener' : undefined}>{inner}</a>
            ) : <div key={c.art} className="channel">{inner}</div>;
          })}
        </div>
      </section>
      <section className="section tint">
        <div className="wrap form-split">
          <div>
            <h2>{t({ te: 'సందేశం పంపండి', en: 'Send a message' })}</h2>
            <p>{t({ te: 'కార్యాలయ సమయం: సోమ–శని, ఉదయం 10 నుండి సాయంత్రం 6 వరకు (నిర్ధారించాలి).', en: 'Office hours: Monday to Saturday, 10 am to 6 pm (to be confirmed).' })}</p>
          </div>
          <Form kind="contact" submitLabel={{ te: 'సందేశం పంపండి', en: 'Send message' }}
            fields={[F.name, F.phone, F.email, { name: 'subject', label: { te: 'విషయం', en: 'Subject' }, required: true }, F.message]} />
        </div>
      </section>
    </>
  );
}

/* ---------------- Legal ---------------- */
const legalText = {
  privacy: {
    te: ['ఈ వెబ్‌సైట్‌లోని ఫారాల ద్వారా సేకరించిన సమాచారాన్ని మీ అభ్యర్థనకు స్పందించడానికి మాత్రమే ఉపయోగిస్తాం.', 'అవసరమైన వివరాలు మాత్రమే అడుగుతాం. అధీకృత కార్యాలయ సిబ్బంది మాత్రమే వాటిని చూడగలరు.', 'మీ అనుమతి లేకుండా ఏ సందేశ జాబితాలోనూ చేర్చం. మీ వివరాలు తొలగించాలంటే కార్యాలయాన్ని సంప్రదించండి.', 'ఈ విధానం న్యాయ సమీక్ష తర్వాత ఖరారు అవుతుంది.'],
    en: ['Information collected through forms on this website is used only to respond to your request.', 'We ask only for what is needed, and only authorised office staff can see it.', 'You will never be added to a messaging list without your consent. Contact the office to have your details deleted.', 'This policy will be finalised after legal review.'],
  },
  disclaimer: {
    te: ['ఈ వెబ్‌సైట్‌లోని జీవిత చరిత్ర సమాచారం శ్రీ గడ్డం నరసింహ అందించినది మరియు ఆమోదించినది.', 'ఇతర నాయకుల పేర్లు ఆయన పనిచేసిన ఎన్నికలను వివరించడానికి మాత్రమే ప్రస్తావించబడ్డాయి.'],
    en: ['Biographical information on this website is supplied and approved by Shri Gaddam Narsimha.', 'Other leaders are named only to describe the elections in which he worked.'],
  },
  accessibility: {
    te: ['ఈ వెబ్‌సైట్ మొబైల్‌లో, కీబోర్డ్‌తో, స్క్రీన్ రీడర్లతో ఉపయోగించేలా రూపొందించబడింది.', 'ఏదైనా భాగం ఉపయోగించడం కష్టంగా ఉంటే కార్యాలయానికి తెలియజేయండి.'],
    en: ['This website is designed to work on mobile, with a keyboard and with screen readers.', 'If any part is hard to use, please tell the office.'],
  },
  terms: {
    te: ['ఈ వెబ్‌సైట్‌లోని ఫోటోలు, పాఠ్యం అనుమతి లేకుండా వాణిజ్య అవసరాలకు ఉపయోగించకూడదు.'],
    en: ['Photographs and text on this website may not be used commercially without permission.'],
  },
};

export function Legal({ id }) {
  const { t } = useLang();
  const meta = legal.find((l) => l.path === `/${id}`);
  useMeta(t(meta.label), '');
  return (
    <>
      <PageHead title={meta.label} crumbs={[{ label: meta.label }]} />
      <section className="section">
        <div className="wrap narrow prose">
          {t(legalText[id]).map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>
    </>
  );
}

/* ---------------- 404 ---------------- */
export function NotFound() {
  const { t, to } = useLang();
  useMeta('404', '');
  return (
    <section className="section notfound">
      <div className="wrap narrow">
        <Art name="search" size={220} />
        <h1>{t({ te: 'ఈ పేజీ దొరకలేదు', en: 'This page could not be found' })}</h1>
        <p>{t({ te: 'లింక్ మారి ఉండవచ్చు. హోమ్ పేజీ నుంచి వెతకండి.', en: 'The link may have changed. Start again from the home page.' })}</p>
        <Link to={to('/')} className="btn btn-navy">{t({ te: 'హోమ్ పేజీకి వెళ్లండి', en: 'Go to the home page' })}</Link>
      </div>
    </section>
  );
}

export { Engage };
