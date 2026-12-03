// All biographical content lives here, in both languages.
// Source: client-supplied Telugu/English profile + biodata PDF (FBDD.pdf).
// Everything below is "as supplied" and must be approved by Shri Narsimha before launch.
// Deliberately NOT published: residential address, community category, the NCBC
// application text (a private application record) — see the README.

export const person = {
  name: { te: 'గడ్డం నరసింహ', en: 'Gaddam Narsimha' },
  honorific: { te: 'శ్రీ గడ్డం నరసింహ', en: 'Shri Gaddam Narsimha' },
  knownAs: { te: '“నరసింహ సర్”', en: '“Narsimha Sir”' },
  // The name people call him in public — shown beside the name in the hero.
  publicCall: { te: '“రంగారెడ్డి టైగర్”', en: '“Rangareddy Tiger”' },
  tagline: { te: 'ప్రజలతో… ప్రజల కోసం…', en: 'With the people. For the people.' },
  born: { te: '11 ఫిబ్రవరి 1953, అరుట్ల గ్రామం', en: '11 February 1953, Arutla village' },
  profession: { te: 'పదవీ విరమణ పొందిన ప్రభుత్వ ఉపాధ్యాయుడు', en: 'Retired government teacher' },
  city: { te: 'హస్తినాపురం, హైదరాబాద్', en: 'Hastinapuram, Hyderabad' },
  phones: ['9866295792'],
  whatsapp: '919866295792',
  email: 'gaddamnarsimhaoffice@gmail.com',
};

export const intro = {
  te: 'నాలుగు దశాబ్దాలకు పైగా క్షేత్రస్థాయి సామాజిక సేవ, సమాజ సాధికారత మరియు దేశ నిర్మాణానికి అంకితమైన జీవితం. ఒక మారుమూల గ్రామంలోని వ్యవసాయ కుటుంబం నుంచి సంఘ్ కార్యకర్తగా, ఉపాధ్యాయుడిగా, రైతు మరియు గ్రామీణ సంస్థల నాయకుడిగా సాగిన ప్రయాణం.',
  en: 'More than four decades given to grassroots social service, community empowerment and nation-building — a journey from a farming family in a remote village to Sangh karyakarta, government teacher, and leader of farmers’ and rural organisations.',
};

export const earlyLife = {
  te: [
    'శ్రీ గడ్డం నరసింహ 11 ఫిబ్రవరి 1953న వ్యవసాయ కుటుంబంలో జన్మించారు. దివంగత శ్రీమతి రాములమ్మ, శ్రీ మల్లయ్య దంపతుల చిన్న కుమారుడు.',
    'అప్పట్లో రంగారెడ్డి–నల్గొండ జిల్లాల సరిహద్దులో, అభివృద్ధికి దూరంగా ఉన్న మారుమూల అరుట్ల గ్రామంలో పెరిగారు. గ్రామీణ జీవితంలోని కష్టాలను ప్రత్యక్షంగా అనుభవించడం ఆయనలో సానుభూతి, పట్టుదల, ప్రజా సంక్షేమం పట్ల జీవితకాల నిబద్ధతను పెంపొందించింది.',
  ],
  en: [
    'Shri Gaddam Narsimha was born on 11 February 1953 into a farming family, the youngest son of the late Smt. Ramulamma and Shri Mallaiah.',
    'He grew up in Arutla — at the time a remote, underdeveloped village on the border of Ranga Reddy and Nalgonda districts. Living through rural hardship first-hand shaped his empathy, his resilience and a lifelong commitment to public welfare.',
  ],
};

// The four organisations. `art` keys map to the large illustrations in components/Art.jsx
export const organisations = [
  {
    id: 'rss',
    art: 'sangh',
    name: { te: 'రాష్ట్రీయ స్వయంసేవక్ సంఘ్', en: 'Rashtriya Swayamsevak Sangh' },
    short: { te: 'RSS', en: 'RSS' },
    span: { te: '40+ సంవత్సరాలు', en: '40+ years' },
    roles: {
      te: ['ప్రథమ, ద్వితీయ, తృతీయ వర్ష సంఘ్ శిక్షా వర్గాలు (1983–85)', 'దండ, నియుద్ధ శిక్షక్', 'జిల్లా కార్యవాహ, ఉమ్మడి రంగారెడ్డి జిల్లా', 'భాగ్యనగర్ విభాగ్ సహ-కార్యవాహ'],
      en: ['Prathama, Dwitiya and Tritiya Varsha Sangh Shiksha Vargs (1983–85)', 'Danda and Niyuddha Shikshak', 'Zilla Karyavaha, undivided Ranga Reddy district', 'Bhagyanagar Vibhag Saha-Karyavaha'],
    },
    body: {
      te: 'RSSతో 40 ఏళ్లకు పైగా అనుబంధం ఆయన క్రమశిక్షణకు, నాయకత్వానికి, ప్రజా సేవకు పునాది. ఉమ్మడి రంగారెడ్డి జిల్లా కార్యవాహగా, జిల్లా పునర్వ్యవస్థీకరణ తర్వాత భాగ్యనగర్ విభాగ్ సహ-కార్యవాహగా విస్తృత ప్రాంతంలో సంఘ్ కార్యకలాపాలను సమన్వయం చేశారు.',
      en: 'Forty-plus years with the RSS are the foundation of his discipline, leadership and public service. As Zilla Karyavaha of undivided Ranga Reddy district — and, after the district was reorganised, as Bhagyanagar Vibhag Saha-Karyavaha — he coordinated Sangh work across a wide region.',
    },
  },
  {
    id: 'bks',
    art: 'farm',
    name: { te: 'భారతీయ కిసాన్ సంఘ్, తెలంగాణ', en: 'Bharatiya Kisan Sangh, Telangana' },
    short: { te: 'BKS', en: 'BKS' },
    span: { te: '5+ సంవత్సరాలు', en: '5+ years' },
    roles: { te: ['రాష్ట్ర వైస్ ప్రెసిడెంట్'], en: ['State Vice-President'] },
    body: {
      te: 'తెలంగాణ రాష్ట్ర భారతీయ కిసాన్ సంఘ్ వైస్ ప్రెసిడెంట్‌గా ఐదేళ్లకు పైగా రైతుల హక్కులు, ఆర్థిక శ్రేయస్సు, సంక్షేమం మరియు గ్రామీణ జీవనోపాధి అంశాలపై పనిచేశారు.',
      en: 'For more than five years as State Vice-President of BKS Telangana, he worked on farmers’ rights, economic wellbeing, welfare and rural livelihoods — gaining a first-hand understanding of the difficulties farming families face.',
    },
  },
  {
    id: 'gb',
    art: 'village',
    name: { te: 'గ్రామ భారతి, తెలంగాణ', en: 'Grama Bharathi, Telangana' },
    short: { te: 'గ్రామ భారతి', en: 'Grama Bharathi' },
    span: { te: '7+ సంవత్సరాలు', en: '7+ years' },
    roles: { te: ['రాష్ట్ర వైస్ ప్రెసిడెంట్', 'రంగారెడ్డి జిల్లా అధ్యక్షుడు'], en: ['State Vice-President', 'Ranga Reddy District President'] },
    body: {
      te: 'గ్రామ భారతి తెలంగాణ రాష్ట్ర వైస్ ప్రెసిడెంట్‌గా ఏడేళ్లకు పైగా, రంగారెడ్డి జిల్లా అధ్యక్షుడిగా కూడా — గ్రామస్థాయి సాధికారత, స్వయంసమృద్ధి, ఆర్థికంగా వెనుకబడిన గ్రామీణ కుటుంబాల జీవన ప్రమాణాల మెరుగుదలపై పనిచేశారు.',
      en: 'More than seven years as State Vice-President of Grama Bharathi Telangana, and its Ranga Reddy District President — working on village-level empowerment, self-reliance and better living conditions for economically disadvantaged rural families.',
    },
  },
  {
    id: 'apus',
    art: 'school',
    name: { te: 'ఆంధ్రప్రదేశ్ ఉపాధ్యాయ సంఘం (APUS)', en: 'Andhra Pradesh Upadhyaya Sangam (APUS)' },
    short: { te: 'APUS', en: 'APUS' },
    span: { te: 'వ్యవస్థాపక సభ్యుడు', en: 'Founding member' },
    roles: { te: ['వ్యవస్థాపక సభ్యుడు', 'రంగారెడ్డి జిల్లా అధ్యక్షుడు', 'ప్రభుత్వ ఉపాధ్యాయుడు (పదవీ విరమణ)'], en: ['Founding member', 'Ranga Reddy District President', 'Government teacher (retired)'] },
    body: {
      te: 'ప్రభుత్వ ఉపాధ్యాయుడిగా సేవలందించి పదవీ విరమణ పొందారు. APUS వ్యవస్థాపక సభ్యుల్లో ఒకరు, రంగారెడ్డి జిల్లా అధ్యక్షుడు. APUS ప్రస్తుతం తెలంగాణ ప్రాంత ఉపాధ్యాయ సంఘం (TPUS)గా కొనసాగుతోంది.',
      en: 'He served as a government teacher until retirement. A founding member of APUS and its Ranga Reddy District President, he worked on education and teacher welfare. APUS continues today as Telangana Prantha Upadhyaya Sangam (TPUS).',
    },
  },
];

export const sanghRoles = [
  {
    title: { te: 'సంఘ్ శిక్షా వర్గాలు', en: 'Sangh Shiksha Vargs' },
    when: { te: '1983, 1984, 1985', en: '1983, 1984, 1985' },
    text: {
      te: '1983లో ప్రథమ వర్ష, 1984లో ద్వితీయ వర్ష, 1985లో నాగపూర్‌లో తృతీయ వర్ష పూర్తి చేశారు.',
      en: 'Completed Prathama Varsha in 1983, Dwitiya Varsha in 1984, and Tritiya Varsha at Nagpur in 1985.',
    },
  },
  {
    title: { te: 'దండ, నియుద్ధ శిక్షక్', en: 'Danda and Niyuddha Shikshak' },
    when: { te: 'అనేక సంవత్సరాలు', en: 'Several years' },
    text: {
      te: 'దండ, నియుద్ధ విద్యల్లో శిక్షకుడిగా వందలాది మంది స్వయంసేవకులకు శారీరక క్రమశిక్షణలో శిక్షణ ఇచ్చారు.',
      en: 'As instructor in Danda (staff) and Niyuddha (unarmed combat), he trained hundreds of swayamsevaks in physical discipline.',
    },
  },
  {
    title: { te: 'జిల్లా కార్యవాహ', en: 'Zilla Karyavaha' },
    when: { te: 'ఉమ్మడి రంగారెడ్డి జిల్లా', en: 'Undivided Ranga Reddy district' },
    text: {
      te: 'అప్పటి ఉమ్మడి రంగారెడ్డి జిల్లాకు జిల్లా కార్యవాహగా క్షేత్రస్థాయి కార్యకలాపాలను సమన్వయం చేశారు. ఈ బాధ్యతలో ఉండగానే 1990లో అయోధ్య రామ జన్మభూమి కర సేవలో పాల్గొన్నారు.',
      en: 'District secretary for the erstwhile undivided Ranga Reddy district, coordinating grassroots work across a large area. In this role, in 1990, he took part in the Ayodhya Ram Janmabhoomi Kar Seva.',
    },
  },
  {
    title: { te: 'భాగ్యనగర్ విభాగ్ సహ-కార్యవాహ', en: 'Bhagyanagar Vibhag Saha-Karyavaha' },
    when: { te: 'జిల్లా పునర్వ్యవస్థీకరణ తర్వాత', en: 'After district reorganisation' },
    text: {
      te: 'రంగారెడ్డి జిల్లా మేడ్చల్-మల్కాజ్‌గిరి, వికారాబాద్, రంగారెడ్డిగా విభజించిన తర్వాత విభాగ్ స్థాయిలో సంఘ్ కార్యకలాపాలను సమన్వయం చేశారు.',
      en: 'After Ranga Reddy was reorganised into Medchal-Malkajgiri, Vikarabad and Ranga Reddy, he coordinated Sangh work at the division level.',
    },
  },
];

export const hardship = {
  te: 'రంగారెడ్డి జిల్లా ఆగ్నేయ ప్రాంతం (ఇబ్రహీంపట్నం నియోజకవర్గం, మంచాల మండలం, ఆరుట్ల గ్రామం)లో నక్సలైట్ల తీవ్ర ముప్పు ఉన్న సమయంలో, తనపై రెండు సార్లు జరిగిన తీవ్ర దాడులను సైతం తట్టుకుని ప్రజాసేవలో నిలబడ్డారు.',
  en: 'During a period of severe Naxalite threat in the southeastern part of Ranga Reddy district — specifically around Arutla village in Manchal mandal of the Ibrahimpatnam constituency — Shri Gaddam Narsimha stood firm in his commitment to public service. Despite surviving two severe attacks on his life, he remained undeterred and continued his social and organisational duties with exemplary courage.',
};

// 1990 — Ayodhya Ram Janmabhoomi Kar Seva.
export const karSeva = {
  te: '1990లో అప్పటి ఉమ్మడి రంగారెడ్డి జిల్లా కార్యవాహగా కీలక బాధ్యతలో ఉన్న సమయంలో, శ్రీ గడ్డం నరసింహ చారిత్రాత్మక అయోధ్య రామ జన్మభూమి కర సేవలో చురుకుగా పాల్గొన్నారు.',
  en: 'In 1990, while serving in the key position of Karyavah for the erstwhile undivided Ranga Reddy District, Shri Gaddam Narsimha actively participated in the historic Ayodhya Ram Janmabhoomi Kar Seva.',
};

// His own words — first-person passages from the supplied biodata (section 4).
export const quotes = [
  {
    te: 'సంఘ్‌తో నా అనుబంధం క్రమశిక్షణ, సామూహిక బాధ్యత, ప్రజా సేవ మరియు దేశ నిర్మాణం పట్ల నా దృక్పథాన్ని తీర్చిదిద్దింది.',
    en: 'My association with the Sangh has shaped my approach to discipline, collective responsibility, public service and nation-building.',
  },
  {
    te: 'ఈ బాధ్యతలను నిజాయితీతో, క్రమశిక్షణతో, సామూహిక సేవా భావంతో నిర్వర్తించడానికి ప్రయత్నించాను.',
    en: 'I have endeavoured to carry out these duties with sincerity, discipline and a spirit of collective service.',
  },
  {
    te: 'వెనక్కి తిరిగి చూస్తే, నా పనిని వృత్తి బాధ్యత, సంస్థాగత బాధ్యత మరియు సమాజ సేవల కలయికగా భావిస్తాను.',
    en: 'Looking back on these years, I regard my work as a combination of professional duty, organisational responsibility and service to society.',
  },
];

// Facts shown as large numbers. Each is derived directly from supplied information.
export const facts = [
  { value: '40+', label: { te: 'సంవత్సరాల RSS అనుబంధం', en: 'years with the RSS' } },
  { value: '4', label: { te: 'సామాజిక సంస్థల్లో బాధ్యతలు', en: 'organisations served in leadership roles' } },
  { value: '7', label: { te: 'నాయకుల ఎన్నికల్లో సంస్థాగత సహకారం', en: 'leaders supported in elections' } },
  { value: '1980–2024', label: { te: 'నమోదైన ఎన్నికల సేవా కాలం', en: 'span of recorded election work' } },
];

// Journey. `year: null` = dates not yet supplied; shown in a separate "to confirm" group.
export const journey = [
  { year: 1953, cat: 'life', title: { te: 'అరుట్లలో జననం', en: 'Born in Arutla' }, place: { te: 'అరుట్ల, రంగారెడ్డి–నల్గొండ సరిహద్దు', en: 'Arutla, Ranga Reddy–Nalgonda border' }, text: { te: 'వ్యవసాయ కుటుంబంలో, శ్రీమతి రాములమ్మ, శ్రీ మల్లయ్య దంపతుల చిన్న కుమారుడిగా జన్మించారు.', en: 'Born into a farming family, the youngest son of Smt. Ramulamma and Shri Mallaiah.' }, key: true },
  { year: 1980, cat: 'elections', title: { te: 'మొదటి నమోదైన ఎన్నికల పని', en: 'First recorded election work' }, place: { te: 'హైదరాబాద్ లోక్‌సభ', en: 'Hyderabad Lok Sabha' }, text: { te: 'దివంగత శ్రీ టైగర్ ఆలే నరేంద్ర గారి ఎన్నికల్లో సంస్థాగత పని.', en: 'Organisational work for the late Shri Tiger Ale Narendra.' }, key: true },
  { year: 1983, cat: 'sangh', title: { te: 'ప్రథమ వర్ష', en: 'Prathama Varsha' }, place: { te: 'సంఘ్ శిక్షా వర్గ', en: 'Sangh Shiksha Varg' }, text: { te: 'సంఘ్ శిక్షణలో మొదటి దశ పూర్తి. అదే ఏడాది మలక్‌పేట, హిమాయత్‌నగర్ అసెంబ్లీ ఎన్నికల్లో పని.', en: 'First stage of Sangh training. The same year, election work in the Malakpet and Himayatnagar Assembly polls.' } },
  { year: 1984, cat: 'sangh', title: { te: 'ద్వితీయ వర్ష', en: 'Dwitiya Varsha' }, place: { te: 'సంఘ్ శిక్షా వర్గ', en: 'Sangh Shiksha Varg' }, text: { te: 'సంఘ్ శిక్షణలో రెండవ దశ పూర్తి.', en: 'Second stage of Sangh training completed.' } },
  { year: 1985, cat: 'sangh', title: { te: 'నాగపూర్‌లో తృతీయ వర్ష', en: 'Tritiya Varsha at Nagpur' }, place: { te: 'నాగపూర్', en: 'Nagpur' }, text: { te: 'సంఘ్ శిక్షా వర్గాల్లో అత్యున్నత దశ పూర్తి.', en: 'Completed the highest stage of the Sangh Shiksha Vargs.' }, key: true },
  { year: 1990, cat: 'sangh', title: { te: 'అయోధ్య రామ జన్మభూమి కర సేవ', en: 'Ayodhya Ram Janmabhoomi Kar Seva' }, place: { te: 'అయోధ్య · ఉమ్మడి రంగారెడ్డి జిల్లా కార్యవాహ', en: 'Ayodhya · Karyavah, undivided Ranga Reddy district' }, text: { te: 'ఉమ్మడి రంగారెడ్డి జిల్లా కార్యవాహగా పనిచేస్తూ అయోధ్య రామ జన్మభూమి కర సేవలో పాల్గొన్నారు.', en: 'Served as the Karyavah for undivided Ranga Reddy District and participated in the Ayodhya Ram Janmabhoomi Kar Seva.' }, key: true },
  { year: null, yearLabel: { te: 'ధైర్యం', en: 'Courage' }, cat: 'life', title: { te: 'కష్టాల్లోనూ వెనకడుగు వేయని ధైర్యం', en: 'Courage Under Adversity' }, place: { te: 'ఆరుట్ల, మంచాల మండలం, ఇబ్రహీంపట్నం నియోజకవర్గం', en: 'Arutla, Manchal Mandal, Ibrahimpatnam Constituency' }, text: { te: 'ఆగ్నేయ రంగారెడ్డి జిల్లాలోని అధిక ముప్పు ప్రాంతాల్లో ప్రజలకు సేవ చేస్తూ, నక్సలైట్ల రెండు తీవ్ర దాడులను తట్టుకుని నిలబడ్డారు.', en: 'Survived two severe Naxalite attacks while actively serving the community in the high-risk areas of Arutla village (Manchal Mandal, Ibrahimpatnam Constituency) in southeastern Ranga Reddy district.' } },
  { year: 1996, cat: 'elections', title: { te: 'శ్రీ ఎం. వెంకయ్య నాయుడు గారితో', en: 'With Shri M. Venkaiah Naidu' }, place: { te: 'హైదరాబాద్ (భాగ్యనగర్) పార్లమెంటు', en: 'Hyderabad (Bhagyanagar) parliamentary seat' }, text: { te: 'ఎన్నికల మరియు సంస్థాగత సమన్వయం.', en: 'Election and organisational coordination.' }, key: true },
  { year: 2024, cat: 'elections', title: { te: 'భువనగిరి లోక్‌సభ', en: 'Bhongir Lok Sabha' }, place: { te: 'భువనగిరి', en: 'Bhongir' }, text: { te: 'శ్రీ డా. బూర నరసయ్య గౌడ్ గారికి సంస్థాగత, ఎన్నికల సహకారం — నాలుగు దశాబ్దాల ఎన్నికల సేవలో తాజాది.', en: 'Organisational and election support for Shri Dr. Boora Narsaiah Goud — the latest in four decades of election work.' }, key: true },
  { year: null, cat: 'sangh', title: { te: 'దండ, నియుద్ధ శిక్షక్', en: 'Danda and Niyuddha Shikshak' }, place: { te: 'RSS', en: 'RSS' }, text: { te: 'వందలాది మంది స్వయంసేవకులకు శిక్షణ.', en: 'Trained hundreds of swayamsevaks.' } },
  { year: null, cat: 'sangh', title: { te: 'జిల్లా కార్యవాహ', en: 'Zilla Karyavaha' }, place: { te: 'ఉమ్మడి రంగారెడ్డి జిల్లా', en: 'Undivided Ranga Reddy district' }, text: { te: 'జిల్లా స్థాయి సంఘ్ బాధ్యత.', en: 'District-level Sangh responsibility.' } },
  { year: null, cat: 'sangh', title: { te: 'భాగ్యనగర్ విభాగ్ సహ-కార్యవాహ', en: 'Bhagyanagar Vibhag Saha-Karyavaha' }, place: { te: 'భాగ్యనగర్ విభాగ్', en: 'Bhagyanagar Vibhag' }, text: { te: 'జిల్లా పునర్వ్యవస్థీకరణ తర్వాత విభాగ్ స్థాయి బాధ్యత.', en: 'Division-level role after district reorganisation.' } },
  { year: null, cat: 'farm', title: { te: 'BKS రాష్ట్ర వైస్ ప్రెసిడెంట్', en: 'BKS State Vice-President' }, place: { te: 'తెలంగాణ', en: 'Telangana' }, text: { te: 'ఐదేళ్లకు పైగా.', en: 'More than five years.' } },
  { year: null, cat: 'farm', title: { te: 'గ్రామ భారతి రాష్ట్ర వైస్ ప్రెసిడెంట్', en: 'Grama Bharathi State Vice-President' }, place: { te: 'తెలంగాణ', en: 'Telangana' }, text: { te: 'ఏడేళ్లకు పైగా; రంగారెడ్డి జిల్లా అధ్యక్షుడిగా కూడా.', en: 'More than seven years; also Ranga Reddy District President.' } },
  { year: null, cat: 'education', title: { te: 'APUS వ్యవస్థాపక సభ్యుడు', en: 'Founding member of APUS' }, place: { te: 'రంగారెడ్డి జిల్లా', en: 'Ranga Reddy district' }, text: { te: 'జిల్లా అధ్యక్షుడిగా ఉపాధ్యాయ సంక్షేమంపై పని.', en: 'District President; teacher welfare.' } },
  { year: null, cat: 'education', title: { te: 'ప్రభుత్వ ఉపాధ్యాయుడిగా పదవీ విరమణ', en: 'Retired as a government teacher' }, place: { te: 'తెలంగాణ', en: 'Telangana' }, text: { te: 'సామాజిక సేవ కొనసాగిస్తూనే ఉపాధ్యాయ వృత్తి.', en: 'Taught in government service alongside his social work.' } },
];

export const journeyCats = {
  all: { te: 'అన్నీ', en: 'All' },
  life: { te: 'జీవితం', en: 'Life' },
  sangh: { te: 'సంఘ్', en: 'Sangh' },
  elections: { te: 'ఎన్నికలు', en: 'Elections' },
  farm: { te: 'రైతులు, గ్రామాలు', en: 'Farmers & villages' },
  education: { te: 'విద్య', en: 'Education' },
};

// ---------------------------------------------------------------------------
// BRAND & POSITIONING
// Core idea: "Narsimha Sir" — the teacher who became an organiser of a region.
// The people's own nickname (with "Sir") is the brand: it carries respect,
// teaching and approachability at once. Every claim below maps to supplied facts.
// ---------------------------------------------------------------------------
export const brand = {
  nickname: { te: 'నరసింహ సర్', en: 'Narsimha Sir' },
  positioning: {
    te: 'అరుట్ల నుంచి ప్రతి గ్రామం వరకు — నలభై ఏళ్ల సేవ.',
    en: 'From Arutla to every village — forty years of service.',
  },
  rolesLead: { te: 'నాలుగు దశాబ్దాల ప్రజా జీవితంలో', en: 'Four decades of public life as' },
  roles: {
    te: ['ఉపాధ్యాయుడు', 'స్వయంసేవక్', 'రైతు నేస్తం', 'గ్రామ సేవకుడు', 'సంస్థాగత నిర్వాహకుడు'],
    en: ['Teacher', 'Swayamsevak', 'Farmers’ ally', 'Village worker', 'Organiser'],
  },
  pillars: [
    { word: { te: 'సేవ', en: 'Service' }, text: { te: '40 ఏళ్లకు పైగా క్షేత్రస్థాయి సామాజిక సేవ.', en: 'Over 40 years of grassroots social work.' } },
    { word: { te: 'క్రమశిక్షణ', en: 'Discipline' }, text: { te: 'వందలాది స్వయంసేవకులకు దండ, నియుద్ధ శిక్షణ.', en: 'Trained hundreds of swayamsevaks in Danda and Niyuddha.' } },
    { word: { te: 'గ్రామం', en: 'Village' }, text: { te: 'గ్రామ భారతి, BKS ద్వారా రైతులు, గ్రామాల కోసం.', en: 'For farmers and villages, through Grama Bharathi and BKS.' } },
    { word: { te: 'విద్య', en: 'Learning' }, text: { te: 'ప్రభుత్వ ఉపాధ్యాయుడు, APUS వ్యవస్థాపక సభ్యుడు.', en: 'Government teacher and founding member of APUS.' } },
  ],
  // Places named in his record — used in the moving band.
  places: {
    te: ['అరుట్ల', 'రంగారెడ్డి', 'నాగపూర్', 'భాగ్యనగర్', 'మలక్‌పేట', 'కార్వాన్', 'హిమాయత్‌నగర్', 'మెదక్', 'నల్గొండ', 'భువనగిరి', 'మల్కాజ్‌గిరి', 'వికారాబాద్', 'హస్తినాపురం'],
    en: ['Arutla', 'Ranga Reddy', 'Nagpur', 'Bhagyanagar', 'Malakpet', 'Karwan', 'Himayatnagar', 'Medak', 'Nalgonda', 'Bhongir', 'Malkajgiri', 'Vikarabad', 'Hastinapuram'],
  },
};
