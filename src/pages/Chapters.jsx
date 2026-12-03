import { PageHead } from '../components/Blocks.jsx';
import { EmbedContext, useLang, useMeta } from '../i18n/lang.jsx';
import { navGroups } from '../i18n/ui.js';
import { intro } from '../data/profile.js';
import { About, Journey, Experience, Vision, Achievements } from './ProfilePages.jsx';
import { Work, News, Media, Gallery, GetInvolved, PressKit } from './ContentPages.jsx';

/* One long page made of several sections, one after another.
   The first section flows straight on from the page title (its own header is
   hidden so the title isn't repeated); later sections get a section heading.
   Each section keeps an #id so links like /journey#experience land on it. */
function Chapters({ group, art, lead, parts }) {
  const { t } = useLang();
  const g = navGroups.find((x) => x.id === group);
  useMeta(t(g.title), t(lead));
  return (
    <>
      <PageHead art={art} title={g.title} lead={lead} crumbs={[{ label: g.label }]} />
      {g.sections.map((s, i) => (
        <section key={s.id} id={s.id} className="chapter">
          <EmbedContext.Provider value={{ hideHead: i === 0, title: parts[s.id].title, lead: parts[s.id].lead }}>
            {parts[s.id].el}
          </EmbedContext.Provider>
        </section>
      ))}
    </>
  );
}

export function AboutPage() {
  return (
    <Chapters
      group="about"
      lead={intro}
      parts={{
        story: { el: <About /> },
        vision: { el: <Vision /> },
      }}
    />
  );
}

export function JourneyPage() {
  return (
    <Chapters
      group="journey"
      art="road"
      lead={{ te: '1953లో అరుట్ల నుంచి నేటి వరకు — కాలక్రమం, సంస్థాగత అనుభవం, గుర్తింపులు.', en: 'From Arutla in 1953 to today — the timeline, his organisational experience and recognition.' }}
      parts={{
        timeline: { el: <Journey /> },
        experience: { el: <Experience /> },
        achievements: { el: <Achievements /> },
      }}
    />
  );
}

export function WorkPage() {
  return (
    <Chapters
      group="work"
      art="hands"
      lead={{ te: 'RSS, భారతీయ కిసాన్ సంఘ్, గ్రామ భారతి, APUS ద్వారా సేవ — మీరూ ఎలా భాగస్వాములు కావచ్చు.', en: 'Service through the RSS, Bharatiya Kisan Sangh, Grama Bharathi and APUS — and how you can take part.' }}
      parts={{
        service: { el: <Work /> },
        'get-involved': { el: <GetInvolved /> },
      }}
    />
  );
}

export function MediaPage() {
  return (
    <Chapters
      group="media"
      art="paper"
      lead={{ te: 'అధికారిక వార్తలు, మీడియా కవరేజ్, ఫోటోలు, జర్నలిస్టుల కోసం సమాచారం.', en: 'Official news, media coverage, photographs and material for journalists.' }}
      parts={{
        news: { el: <News /> },
        coverage: { el: <Media /> },
        gallery: { el: <Gallery /> },
        'press-kit': { el: <PressKit /> },
      }}
    />
  );
}
