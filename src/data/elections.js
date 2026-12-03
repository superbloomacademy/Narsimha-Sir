// The election ledger. Each entry = one election in which organisational / election
// support is attributed to Shri Narsimha in the supplied profile.
// type: ls = Lok Sabha, as = Assembly, by = by-election, mlc = Legislative Council

export const electionTypes = {
  ls: { te: 'లోక్‌సభ', en: 'Lok Sabha' },
  as: { te: 'అసెంబ్లీ', en: 'Assembly' },
  by: { te: 'ఉపఎన్నిక', en: 'By-election' },
  mlc: { te: 'శాసనమండలి', en: 'Legislative Council' },
};

export const leaders = [
  {
    id: 'narendra',
    name: { te: 'దివంగత శ్రీ టైగర్ ఆలే నరేంద్ర', en: 'Late Shri Tiger Ale Narendra' },
    office: { te: 'ప్రజానాయకుడు', en: 'Public leader' },
    elections: [
      { year: 1980, type: 'ls', seat: { te: 'హైదరాబాద్', en: 'Hyderabad' } },
      { year: 1983, type: 'as', seat: { te: 'హిమాయత్‌నగర్', en: 'Himayatnagar' } },
      { year: 1988, type: 'by', seat: { te: 'హిమాయత్‌నగర్', en: 'Himayatnagar' } },
      { year: 1992, type: 'by', seat: { te: 'హిమాయత్‌నగర్', en: 'Himayatnagar' } },
      { year: 1996, type: 'ls', seat: { te: 'మెదక్', en: 'Medak' } },
      { year: 1998, type: 'ls', seat: { te: 'మెదక్', en: 'Medak' } },
      { year: 1999, type: 'ls', seat: { te: 'మెదక్', en: 'Medak' } },
    ],
  },
  {
    id: 'indrasena',
    name: { te: 'శ్రీ నల్లు ఇంద్రసేనారెడ్డి', en: 'Shri Nallu Indrasena Reddy' },
    office: { te: 'త్రిపుర గవర్నర్; మలక్‌పేట మాజీ MLA', en: 'Governor of Tripura; former Malakpet MLA' },
    elections: [
      { year: 1983, type: 'as', seat: { te: 'మలక్‌పేట', en: 'Malakpet' } },
      { year: 1985, type: 'as', seat: { te: 'మలక్‌పేట', en: 'Malakpet' } },
      { year: 1994, type: 'as', seat: { te: 'మలక్‌పేట', en: 'Malakpet' } },
      { year: 1999, type: 'as', seat: { te: 'మలక్‌పేట', en: 'Malakpet' } },
    ],
    note: {
      te: '2000వ దశకం నుంచి నల్గొండ, భువనగిరి, మల్కాజ్‌గిరి లోక్‌సభ ఎన్నికలకు సంబంధించిన సంస్థాగత పని (సంవత్సరాలు నిర్ధారించాలి).',
      en: 'From the 2000s, organisational work on Lok Sabha elections in Nalgonda, Bhongir and Malkajgiri (exact years to be confirmed).',
    },
  },
  {
    id: 'balreddy',
    name: { te: 'దివంగత శ్రీ బద్దం బాల్ రెడ్డి', en: 'Late Shri Baddam Bal Reddy' },
    office: { te: 'ప్రజానాయకుడు', en: 'Public leader' },
    elections: [
      { year: 1985, type: 'as', seat: { te: 'కార్వాన్', en: 'Karwan' } },
      { year: 1989, type: 'as', seat: { te: 'కార్వాన్', en: 'Karwan' } },
      { year: 1991, type: 'ls', seat: { te: 'హైదరాబాద్', en: 'Hyderabad' } },
      { year: 1994, type: 'as', seat: { te: 'కార్వాన్', en: 'Karwan' } },
      { year: 1998, type: 'ls', seat: { te: 'హైదరాబాద్', en: 'Hyderabad' } },
      { year: 1999, type: 'ls', seat: { te: 'హైదరాబాద్', en: 'Hyderabad' } },
      { year: 2004, type: 'as', seat: { te: 'కార్వాన్', en: 'Karwan' } },
      { year: 2014, type: 'as', seat: { te: 'కార్వాన్', en: 'Karwan' } },
    ],
  },
  {
    id: 'dattatreya',
    name: { te: 'శ్రీ బండారు దత్తాత్రేయ', en: 'Shri Bandaru Dattatraya' },
    office: { te: 'మాజీ కేంద్ర మంత్రి; హర్యానా, హిమాచల్ ప్రదేశ్ మాజీ గవర్నర్', en: 'Former Union Minister; former Governor of Haryana and Himachal Pradesh' },
    elections: [1991, 1998, 1999, 2004, 2009].map((year) => ({ year, type: 'ls', seat: { te: 'పార్లమెంటు', en: 'Parliament' } })),
  },
  {
    id: 'venkaiah',
    name: { te: 'శ్రీ ఎం. వెంకయ్య నాయుడు', en: 'Shri M. Venkaiah Naidu' },
    office: { te: 'భారత మాజీ ఉపరాష్ట్రపతి', en: 'Former Vice-President of India' },
    elections: [{ year: 1996, type: 'ls', seat: { te: 'హైదరాబాద్ (భాగ్యనగర్)', en: 'Hyderabad (Bhagyanagar)' } }],
  },
  {
    id: 'ramchander',
    name: { te: 'శ్రీ ఎన్. రాంచందర్ రావు', en: 'Shri N. Ramchander Rao' },
    office: { te: 'తెలంగాణ రాష్ట్ర BJP అధ్యక్షుడు; మాజీ MLC', en: 'Telangana State BJP President; former MLC' },
    elections: [
      { year: 2009, type: 'mlc', seat: { te: 'శాసనమండలి', en: 'Legislative Council' } },
      { year: 2014, type: 'as', seat: { te: 'మల్కాజ్‌గిరి', en: 'Malkajgiri' } },
      { year: 2015, type: 'mlc', seat: { te: 'శాసనమండలి', en: 'Legislative Council' } },
      { year: 2021, type: 'mlc', seat: { te: 'శాసనమండలి', en: 'Legislative Council' } },
    ],
  },
  {
    id: 'boora',
    name: { te: 'శ్రీ డా. బూర నరసయ్య గౌడ్', en: 'Shri Dr. Boora Narsaiah Goud' },
    office: { te: 'భువనగిరి మాజీ MP; తెలంగాణ BJP ఉపాధ్యక్షుడు', en: 'Former Bhongir MP; Telangana BJP Vice-President' },
    elections: [{ year: 2024, type: 'ls', seat: { te: 'భువనగిరి', en: 'Bhongir' } }],
  },
];

export const LEDGER_START = 1980;
export const LEDGER_END = 2024;
export const totalElections = leaders.reduce((n, l) => n + l.elections.length, 0);
