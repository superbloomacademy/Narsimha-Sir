// SAMPLE CONTENT — every item in this file is a placeholder to show the layout.
// Replace with approved photographs, news and events. Nothing here is a factual claim.
//
// Images: swap `photo('seed')` for a real path such as '/images/gallery/meeting-2024.jpg'.

// TEMPORARY sample photos (Wikimedia Commons, credits in SAMPLE-PHOTO-CREDITS.md).
// They do not show Shri Narsimha — replace each with his own approved photograph.
const SAMPLE_PHOTOS = {
  // news
  news1: 'telangana-village', news2: 'paddy-3', news3: 'school-children', news4: 'saffron-rally-2',
  // media coverage
  m1: 'voters-queue-2', m2: 'polling-station', m3: 'saffron-rally-1', m4: 'voters-queue-1', m5: 'procession-2', m6: 'women-voters',
  // past events
  e1: 'saffron-rally-3', e2: 'procession-1',
  // initiatives (card image and detail-page image)
  i1: 'tractor-field', i2: 'telangana-fields', i3: 'school-children', i4: 'saffron-rally-3', i5: 'paddy-4', i6: 'paddy-1',
  'farmers-sample': 'tractor-field', 'village-sample': 'telangana-fields', 'teachers-sample': 'school-children',
  'training-sample': 'saffron-rally-3', 'rural-sample': 'paddy-4', 'awareness-sample': 'paddy-1',
  // gallery albums: programmes, farmers & villages, meetings, community
  g1: 'saffron-rally-1', g2: 'saffron-rally-2', g3: 'saffron-rally-3', g4: 'procession-2', g5: 'procession-1',
  g6: 'paddy-3', g7: 'tractor', g8: 'paddy-1', g9: 'paddy-2',
  g10: 'polling-station', g11: 'voters-queue-1', g12: 'voters-queue-2', g13: 'women-voters',
  g14: 'telangana-village', g15: 'village-road', g16: 'paddy-4', g17: 'charminar', g18: 'procession-3',
};
// `w`/`h` are kept so call sites don't change; the files are ~1024px wide.
export const photo = (seed) => `/images/samples/${SAMPLE_PHOTOS[seed] || 'telangana-fields'}.jpg`;

export const PORTRAIT = '/images/portrait.jpeg';

export const news = [
  {
    slug: 'sample-update-1',
    date: '2026-11-02',
    img: photo('news1'),
    title: { te: 'గ్రామ సందర్శన — నమూనా వార్త శీర్షిక', en: 'Village visit — sample news headline' },
    text: { te: 'ఇది నమూనా వార్త. ఆమోదించిన అధికారిక అప్‌డేట్‌తో ఈ పాఠ్యాన్ని మార్చండి.', en: 'This is a sample update. Replace this text with an approved official announcement.' },
    source: { te: 'కార్యాలయ ప్రకటన', en: 'Office announcement' },
  },
  {
    slug: 'sample-update-2',
    date: '2026-10-18',
    img: photo('news2'),
    title: { te: 'రైతులతో సమావేశం — నమూనా శీర్షిక', en: 'Meeting with farmers — sample headline' },
    text: { te: 'తేదీ, ప్రదేశం, పాల్గొన్నవారు మరియు ఏమి జరిగిందో ఇక్కడ రాయండి.', en: 'Write the date, place, who took part and what happened here.' },
    source: { te: 'పత్రికా ప్రకటన', en: 'Press release' },
  },
  {
    slug: 'sample-update-3',
    date: '2026-09-30',
    img: photo('news3'),
    title: { te: 'ఉపాధ్యాయుల సమావేశం — నమూనా శీర్షిక', en: 'Teachers’ meeting — sample headline' },
    text: { te: 'ప్రతి వార్తకు మూలం మరియు ప్రచురణ తేదీ తప్పనిసరి.', en: 'Every news item needs its source and publication date.' },
    source: { te: 'వార్తాపత్రిక', en: 'Newspaper' },
  },
  {
    slug: 'sample-update-4',
    date: '2026-09-04',
    img: photo('news4'),
    title: { te: 'స్వయంసేవకుల శిబిరం — నమూనా శీర్షిక', en: 'Volunteer camp — sample headline' },
    text: { te: 'నమూనా వార్త. ఆమోదించిన కంటెంట్‌తో మార్చండి.', en: 'Sample update. Replace with approved content.' },
    source: { te: 'కార్యాలయ ప్రకటన', en: 'Office announcement' },
  },
];

export const mediaKinds = {
  all: { te: 'అన్నీ', en: 'All' },
  paper: { te: 'పత్రికా కథనాలు', en: 'Newspaper coverage' },
  interview: { te: 'ఇంటర్వ్యూలు', en: 'Interviews' },
  speech: { te: 'ప్రసంగాలు', en: 'Speeches' },
  press: { te: 'పత్రికా ప్రకటనలు', en: 'Press releases' },
  video: { te: 'వీడియోలు', en: 'Videos' },
};

export const media = [
  { kind: 'paper', date: '2026-10-21', img: photo('m1'), outlet: { te: 'పత్రిక పేరు', en: 'Publication name' }, title: { te: 'నమూనా పత్రికా కథనం', en: 'Sample newspaper article' } },
  { kind: 'interview', date: '2026-08-11', img: photo('m2'), outlet: { te: 'ఛానల్ పేరు', en: 'Channel name' }, title: { te: 'నమూనా ఇంటర్వ్యూ', en: 'Sample interview' } },
  { kind: 'speech', date: '2026-07-02', img: photo('m3'), outlet: { te: 'కార్యక్రమం పేరు', en: 'Programme name' }, title: { te: 'నమూనా ప్రసంగం', en: 'Sample speech' } },
  { kind: 'press', date: '2026-06-15', img: photo('m4'), outlet: { te: 'కార్యాలయం', en: 'Office' }, title: { te: 'నమూనా పత్రికా ప్రకటన', en: 'Sample press release' } },
  { kind: 'video', date: '2026-05-09', img: photo('m5'), outlet: { te: 'YouTube', en: 'YouTube' }, title: { te: 'నమూనా వీడియో', en: 'Sample video' } },
  { kind: 'paper', date: '2026-04-27', img: photo('m6'), outlet: { te: 'పత్రిక పేరు', en: 'Publication name' }, title: { te: 'నమూనా పత్రికా కథనం', en: 'Sample newspaper article' } },
];

export const albums = [
  { id: 'programmes', title: { te: 'సంస్థాగత కార్యక్రమాలు', en: 'Organisational programmes' }, photos: ['g1', 'g2', 'g3', 'g4', 'g5'] },
  { id: 'farmers', title: { te: 'రైతులు, గ్రామాలు', en: 'Farmers and villages' }, photos: ['g6', 'g7', 'g8', 'g9'] },
  { id: 'meetings', title: { te: 'సమావేశాలు', en: 'Meetings' }, photos: ['g10', 'g11', 'g12', 'g13'] },
  { id: 'community', title: { te: 'సమాజ కార్యక్రమాలు', en: 'Community programmes' }, photos: ['g14', 'g15', 'g16', 'g17', 'g18'] },
];

export const events = [
  { upcoming: true, date: '2026-12-07', time: '10:00', title: { te: 'నమూనా కార్యక్రమం — గ్రామ సభ', en: 'Sample event — village meeting' }, place: { te: 'ప్రదేశం నిర్ధారించాలి', en: 'Venue to be confirmed' } },
  { upcoming: true, date: '2026-12-21', time: '17:30', title: { te: 'నమూనా కార్యక్రమం — ఉపాధ్యాయుల సమావేశం', en: 'Sample event — teachers’ meeting' }, place: { te: 'హైదరాబాద్', en: 'Hyderabad' } },
  { upcoming: false, date: '2026-10-05', time: '09:00', img: photo('e1'), title: { te: 'నమూనా గత కార్యక్రమం', en: 'Sample past event' }, place: { te: 'రంగారెడ్డి జిల్లా', en: 'Ranga Reddy district' } },
  { upcoming: false, date: '2026-08-15', time: '08:00', img: photo('e2'), title: { te: 'నమూనా గత కార్యక్రమం', en: 'Sample past event' }, place: { te: 'హైదరాబాద్', en: 'Hyderabad' } },
];

// Initiative pages. The four `area` values come from his real organisational work;
// the individual initiative entries are templates until documented activities are supplied.
export const initiatives = [
  { slug: 'farmers-sample', area: 'bks', img: photo('i1'), year: '—', title: { te: 'రైతు సమస్యలపై కార్యక్రమం (నమూనా)', en: 'Farmers’ issues programme (sample)' } },
  { slug: 'village-sample', area: 'gb', img: photo('i2'), year: '—', title: { te: 'గ్రామ స్వయంసమృద్ధి కార్యక్రమం (నమూనా)', en: 'Village self-reliance programme (sample)' } },
  { slug: 'teachers-sample', area: 'apus', img: photo('i3'), year: '—', title: { te: 'ఉపాధ్యాయ సంక్షేమ కార్యక్రమం (నమూనా)', en: 'Teacher welfare programme (sample)' } },
  { slug: 'training-sample', area: 'rss', img: photo('i4'), year: '—', title: { te: 'స్వయంసేవకుల శిక్షణ శిబిరం (నమూనా)', en: 'Swayamsevak training camp (sample)' } },
  { slug: 'rural-sample', area: 'gb', img: photo('i5'), year: '—', title: { te: 'గ్రామీణ కుటుంబాల కార్యక్రమం (నమూనా)', en: 'Rural families programme (sample)' } },
  { slug: 'awareness-sample', area: 'bks', img: photo('i6'), year: '—', title: { te: 'అవగాహన సదస్సు (నమూనా)', en: 'Awareness meeting (sample)' } },
];
