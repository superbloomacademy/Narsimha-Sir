import { Link } from 'react-router-dom';
import Art, { Arrow } from '../components/Art.jsx';
import { PageHead, Ledger, Timeline } from '../components/Blocks.jsx';
import { useLang, useMeta } from '../i18n/lang.jsx';
import { person, intro, earlyLife, organisations, sanghRoles, hardship, karSeva, quotes } from '../data/profile.js';
import { leaders, electionTypes } from '../data/elections.js';
import { PORTRAIT } from '../data/samples.js';

/* ---------------- About ---------------- */
export function About() {
  const { t, to } = useLang();
  const title = { te: 'పరిచయం', en: 'About Shri Gaddam Narsimha' };
  useMeta(t(title), t(intro));
  const details = [
    [{ te: 'పూర్తి పేరు', en: 'Full name' }, person.honorific],
    [{ te: 'ప్రజాదరణ పొందిన పేరు', en: 'Popularly known as' }, person.knownAs],
    [{ te: 'ప్రజలు పిలిచే పేరు', en: 'Public call' }, person.publicCall],
    [{ te: 'జననం', en: 'Born' }, person.born],
    [{ te: 'తల్లిదండ్రులు', en: 'Parents' }, { te: 'దివంగత శ్రీమతి రాములమ్మ, శ్రీ మల్లయ్య', en: 'Late Smt. Ramulamma and Shri Mallaiah' }],
    [{ te: 'వృత్తి', en: 'Profession' }, person.profession],
    [{ te: 'నివాసం', en: 'Lives in' }, person.city],
  ];
  return (
    <>
      <PageHead title={title} lead={intro} crumbs={[{ label: { te: 'పరిచయం', en: 'About' } }]} />
      <section className="section">
        <div className="wrap about-grid">
          <div className="about-portrait">
            <img src={PORTRAIT} alt={t({ te: 'శ్రీ గడ్డం నరసింహ', en: 'Shri Gaddam Narsimha' })} width="1086" height="1448" />
            <dl className="details">
              {details.map(([k, v]) => (
                <div key={k.en}><dt>{t(k)}</dt><dd>{t(v)}</dd></div>
              ))}
            </dl>
          </div>
          <div className="prose">
            <h2>{t({ te: 'ప్రారంభ జీవితం', en: 'Early life' })}</h2>
            {t(earlyLife).map((p) => <p key={p.slice(0, 16)}>{p}</p>)}

            <h2>{t({ te: 'సంఘ్‌తో నాలుగు దశాబ్దాలు', en: 'Four decades with the Sangh' })}</h2>
            <p>{t(organisations[0].body)}</p>
            <p>{t(karSeva)}</p>
            <p>{t({ te: 'సంఘ్ బాధ్యతలతో పాటు ప్రభుత్వ ఉపాధ్యాయుడిగా సేవలందించారు; ఇప్పుడు పదవీ విరమణ పొందారు.', en: 'Alongside his Sangh responsibilities he served as a government teacher, and has since retired from government service.' })}</p>

            <aside className="callout">
              <Art name="lamp" size={110} />
              <div>
                <h3>{t({ te: 'నక్సల్ ప్రభావిత ప్రాంతంలో అకుంఠిత సేవ', en: 'Unwavering service in a Naxal-affected region' })}</h3>
                <p>{t(hardship)}</p>
              </div>
            </aside>

            <h2>{t({ te: 'రైతులు, గ్రామాలు, విద్య', en: 'Farmers, villages and schools' })}</h2>
            {organisations.slice(1).map((o) => <p key={o.id}>{t(o.body)}</p>)}

            <h2>{t({ te: 'ఎన్నికల సంస్థాగత అనుభవం', en: 'Election and organisational experience' })}</h2>
            <p>{t({ te: 'సామాజిక సేవతో పాటు, తెలంగాణలో భారతీయ జనతా పార్టీ నాయకుల ప్రజా, సంస్థాగత మరియు ఎన్నికల కార్యకలాపాలకు 1980 నుంచి 2024 వరకు సహకరించారు.', en: 'Alongside his social work, he has supported the public, organisational and election activities of Bharatiya Janata Party leaders in Telangana from 1980 to 2024.' })}</p>
            <Link to={to('/experience')} className="textlink">{t({ te: 'ఎన్నికల రికార్డు చూడండి', en: 'See the election record' })} <Arrow /></Link>

            <figure className="pullquote">
              <blockquote><p>{t(quotes[2])}</p></blockquote>
              <figcaption>{t(person.honorific)}</figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Journey ---------------- */
export function Journey() {
  const { t } = useLang();
  const title = { te: 'ప్రజా ప్రస్థానం', en: 'Public journey' };
  const lead = { te: '1953లో అరుట్ల నుంచి 2024 భువనగిరి ఎన్నికల వరకు — తేదీల వారీగా.', en: 'From Arutla in 1953 to the 2024 Bhongir election — in order.' };
  useMeta(t(title), t(lead));
  return (
    <>
      <PageHead art="road" title={title} lead={lead} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="wrap narrow">
          <Timeline filterable />
        </div>
      </section>
    </>
  );
}

/* ---------------- Organisational experience ---------------- */
export function Experience() {
  const { t } = useLang();
  const title = { te: 'సంస్థాగత అనుభవం', en: 'Organisational experience' };
  const lead = { te: 'నియమితమైన బాధ్యతలు, ఎన్నికల్లో అందించిన సహకారం — విడివిడిగా.', en: 'Formal appointments and election support, listed separately.' };
  useMeta(t(title), t(lead));
  return (
    <>
      <PageHead art="sangh" title={title} lead={lead} crumbs={[{ label: title }]} />

      <section className="section">
        <div className="wrap">
          <h2>{t({ te: 'రాష్ట్రీయ స్వయంసేవక్ సంఘ్ — బాధ్యతలు', en: 'Rashtriya Swayamsevak Sangh — responsibilities' })}</h2>
          <ol className="role-steps">
            {sanghRoles.map((r) => (
              <li key={r.title.en}>
                <h3>{t(r.title)}</h3>
                <p className="when">{t(r.when)}</p>
                <p>{t(r.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>{t({ te: 'సామాజిక సంస్థలు', en: 'Social organisations' })}</h2>
          <div className="org-table">
            {organisations.slice(1).map((o) => (
              <article key={o.id} className="org-row">
                <Art name={o.art} size={160} className="art-lg" />
                <div>
                  <h3>{t(o.name)}</h3>
                  <p className="field-span">{t(o.span)}</p>
                  <ul className="role-list">{t(o.roles).map((r) => <li key={r}>{r}</li>)}</ul>
                  <p>{t(o.body)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>{t({ te: 'ఎన్నికల సేవా రికార్డు', en: 'Election service record' })}</h2>
              <p className="sec-lead">{t({ te: 'ఇవి నియమిత పదవులు కావు — ఎన్నికల సమయంలో అందించిన సంస్థాగత, సమన్వయ సహకారం.', en: 'These are not formal party posts — they record organisational and coordination support given during elections.' })}</p>
            </div>
            <Art name="ballot" size={150} className="art-md hide-sm" />
          </div>
          <Ledger />
          <div className="leader-list">
            {leaders.map((l) => (
              <article key={l.id} className="leader">
                <h3>{t(l.name)}</h3>
                <p className="leader-office">{t(l.office)}</p>
                <p className="leader-years">
                  {l.elections.map((e) => `${e.year} ${t(e.seat)} (${t(electionTypes[e.type])})`).join('; ')}
                </p>
                {l.note && <p className="ld-note">{t(l.note)}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Vision ---------------- */
export function Vision() {
  const { t } = useLang();
  const title = { te: 'దృక్పథం మరియు ప్రాధాన్యతలు', en: 'Vision and priorities' };
  const lead = { te: 'ఆయన మాటల్లోనే — సేవ, క్రమశిక్షణ, సామూహిక బాధ్యత.', en: 'In his own words — service, discipline and collective responsibility.' };
  useMeta(t(title), t(lead));
  const areas = [
    { art: 'farm', title: { te: 'రైతుల సంక్షేమం', en: 'Farmers’ welfare' }, text: { te: 'BKS అనుభవం: రైతుల హక్కులు, ఆర్థిక శ్రేయస్సు, గ్రామీణ జీవనోపాధి.', en: 'From his BKS years: farmers’ rights, economic wellbeing and rural livelihoods.' } },
    { art: 'village', title: { te: 'స్వయంసమృద్ధ గ్రామాలు', en: 'Self-reliant villages' }, text: { te: 'గ్రామ భారతి అనుభవం: గ్రామస్థాయి సాధికారత, వెనుకబడిన కుటుంబాల అభ్యున్నతి.', en: 'From Grama Bharathi: village-level empowerment and uplifting disadvantaged families.' } },
    { art: 'school', title: { te: 'విద్య, ఉపాధ్యాయులు', en: 'Education and teachers' }, text: { te: 'ఉపాధ్యాయుడిగా, APUS వ్యవస్థాపక సభ్యుడిగా అనుభవం.', en: 'From his years as a teacher and founding member of APUS.' } },
    { art: 'hands', title: { te: 'వెనుకబడిన వర్గాల అభ్యున్నతి', en: 'Backward and marginalised communities' }, text: { te: 'వెనుకబడిన తరగతులు, గ్రామీణ పేదల సామాజిక-ఆర్థిక సవాళ్లపై క్షేత్రస్థాయి అవగాహన.', en: 'Grassroots understanding of the social and economic challenges faced by backward classes and the rural poor.' } },
  ];
  return (
    <>
      <PageHead art="lamp" title={title} lead={lead} crumbs={[{ label: { te: 'దృక్పథం', en: 'Vision' } }]} />
      <section className="section words">
        <div className="wrap quotes">
          {quotes.map((q) => (
            <figure key={q.en}>
              <blockquote><p>{t(q)}</p></blockquote>
              <figcaption>{t(person.honorific)}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>{t({ te: 'ఆయన పనిచేసిన రంగాలు', en: 'The areas he has worked in' })}</h2>
          <p className="sec-lead">{t({ te: 'ప్రతి రంగంపై ఆయన అభిప్రాయాన్ని ఆయనతో కలిసి రాసి, ఆమోదం తర్వాత ఇక్కడ ప్రచురిస్తాం.', en: 'His view on each area will be written with him and published here once approved.' })}</p>
          <div className="areas">
            {areas.map((a) => (
              <article key={a.art} className="area">
                <Art name={a.art} size={170} />
                <h3>{t(a.title)}</h3>
                <p>{t(a.text)}</p>
                <p className="pending">{t({ te: 'ఆయన అభిప్రాయం — ఆమోదం కోసం వేచి ఉంది', en: 'His perspective — awaiting approval' })}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------------- Achievements ---------------- */
export function Achievements() {
  const { t } = useLang();
  const title = { te: 'గుర్తింపులు మరియు మైలురాళ్లు', en: 'Achievements and milestones' };
  const lead = { te: 'ప్రతి గుర్తింపుకు జారీ చేసిన సంస్థ, తేదీ మరియు ఆధారం చూపుతాం.', en: 'Each entry shows the issuing organisation, the date and its evidence.' };
  useMeta(t(title), t(lead));
  const milestones = [
    { year: '1985', title: { te: 'తృతీయ వర్ష, నాగపూర్', en: 'Tritiya Varsha, Nagpur' }, org: { te: 'రాష్ట్రీయ స్వయంసేవక్ సంఘ్', en: 'Rashtriya Swayamsevak Sangh' } },
    { year: '—', title: { te: 'APUS వ్యవస్థాపక సభ్యుడు', en: 'Founding member, APUS' }, org: { te: 'ఆంధ్రప్రదేశ్ ఉపాధ్యాయ సంఘం', en: 'Andhra Pradesh Upadhyaya Sangam' } },
    { year: '—', title: { te: 'రాష్ట్ర వైస్ ప్రెసిడెంట్', en: 'State Vice-President' }, org: { te: 'భారతీయ కిసాన్ సంఘ్, తెలంగాణ', en: 'Bharatiya Kisan Sangh, Telangana' } },
    { year: '—', title: { te: 'రాష్ట్ర వైస్ ప్రెసిడెంట్', en: 'State Vice-President' }, org: { te: 'గ్రామ భారతి, తెలంగాణ', en: 'Grama Bharathi, Telangana' } },
  ];
  return (
    <>
      <PageHead art="medal" title={title} lead={lead} crumbs={[{ label: { te: 'గుర్తింపులు', en: 'Achievements' } }]} />
      <section className="section">
        <div className="wrap">
          <h2>{t({ te: 'సంస్థాగత మైలురాళ్లు', en: 'Organisational milestones' })}</h2>
          <table className="record">
            <thead><tr><th>{t({ te: 'సంవత్సరం', en: 'Year' })}</th><th>{t({ te: 'మైలురాయి', en: 'Milestone' })}</th><th>{t({ te: 'సంస్థ', en: 'Organisation' })}</th><th>{t({ te: 'ఆధారం', en: 'Evidence' })}</th></tr></thead>
            <tbody>
              {milestones.map((m, i) => (
                <tr key={i}><td>{m.year}</td><td>{t(m.title)}</td><td>{t(m.org)}</td><td className="pending">{t({ te: 'జోడించాలి', en: 'To be added' })}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <h2>{t({ te: 'పురస్కారాలు, ప్రశంసా పత్రాలు', en: 'Awards and letters of appreciation' })}</h2>
          <div className="empty">
            <Art name="medal" size={160} />
            <p>{t({ te: 'పురస్కారాలు, ధృవపత్రాలు, ప్రశంసా లేఖలు అందిన తర్వాత ఇక్కడ చేరుస్తాం. ప్రతి దానికి జారీ చేసిన సంస్థ, తేదీ, స్కాన్ కాపీ అవసరం.', en: 'Awards, certificates and appreciation letters will appear here once supplied. Each needs the issuing body, date and a scanned copy.' })}</p>
          </div>
        </div>
      </section>
    </>
  );
}
