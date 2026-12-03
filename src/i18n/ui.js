// Interface wording in both languages. Page body content lives in src/data.

// SITE STRUCTURE — five items in the main menu (+ the Contact button).
// A menu item can be ONE long page whose `sections` follow one after another;
// each section has an #id so links like /journey#experience land on it.
export const navGroups = [
  {
    id: "about",
    path: "/about",
    label: { te: "పరిచయం", en: "About" },
    title: { te: "శ్రీ గడ్డం నరసింహ గురించి", en: "About Shri Gaddam Narsimha" },
    sections: [
      { id: "story", label: { te: "జీవిత పరిచయం", en: "His story" } },
      { id: "vision", label: { te: "దృక్పథం", en: "Vision" } },
    ],
  },
  {
    id: "journey",
    path: "/journey",
    label: { te: "ప్రస్థానం", en: "Journey" },
    title: { te: "ప్రజా ప్రస్థానం", en: "Public journey" },
    sections: [
      { id: "timeline", label: { te: "కాలక్రమం", en: "Timeline" } },
      { id: "experience", label: { te: "సంస్థాగత అనుభవం", en: "Experience" } },
      { id: "achievements", label: { te: "గుర్తింపులు", en: "Achievements" } },
    ],
  },
  {
    id: "work",
    path: "/work",
    label: { te: "సేవ", en: "Work" },
    title: { te: "సేవా కార్యక్రమాలు", en: "Work and service" },
    sections: [
      { id: "service", label: { te: "సేవా కార్యక్రమాలు", en: "Service work" } },
      { id: "get-involved", label: { te: "భాగస్వాములు కండి", en: "Get involved" } },
    ],
  },
  {
    id: "events",
    path: "/events",
    label: { te: "కార్యక్రమాలు", en: "Events" },
    sections: [],
  },
  {
    id: "media",
    path: "/media",
    label: { te: "వార్తలు, మీడియా", en: "News & media" },
    title: { te: "వార్తలు మరియు మీడియా", en: "News and media" },
    sections: [
      { id: "news", label: { te: "వార్తలు", en: "News and updates" } },
      { id: "coverage", label: { te: "మీడియా కవరేజ్", en: "Media coverage" } },
      { id: "gallery", label: { te: "ఫోటోలు", en: "Photo gallery" } },
      { id: "press-kit", label: { te: "ప్రెస్ కిట్", en: "Press kit" } },
    ],
  },
];

// Old single-page addresses → their place on the combined pages.
// `to()` in i18n/lang.jsx rewrites links through this, and main.jsx redirects visits.
export const ALIASES = {
  "/vision": "/about#vision",
  "/experience": "/journey#experience",
  "/achievements": "/journey#achievements",
  "/get-involved": "/work#get-involved",
  "/news": "/media#news",
  "/gallery": "/media#gallery",
  "/press-kit": "/media#press-kit",
};

export const legal = [
  { path: '/privacy', label: { te: 'గోప్యతా విధానం', en: 'Privacy policy' } },
  { path: '/disclaimer', label: { te: 'నిరాకరణ', en: 'Disclaimer' } },
  { path: '/accessibility', label: { te: 'యాక్సెసిబిలిటీ', en: 'Accessibility' } },
  { path: '/terms', label: { te: 'నిబంధనలు', en: 'Terms' } },
];

export const ui = {
  skip: { te: 'ప్రధాన విషయానికి వెళ్లండి', en: 'Skip to content' },
  menu: { te: 'మెనూ', en: 'Menu' },
  close: { te: 'మూసివేయండి', en: 'Close' },
  contact: { te: 'సంప్రదించండి', en: 'Contact' },
  switchTo: { te: 'Read in English', en: 'తెలుగులో చదవండి' },
  knowMore: { te: 'నరసింహ గారి గురించి', en: 'Know Narsimha' },
  exploreJourney: { te: 'ప్రస్థానం చూడండి', en: 'Explore his journey' },
  fullJourney: { te: 'పూర్తి ప్రస్థానం', en: 'See the full journey' },
  fullProfile: { te: 'పూర్తి పరిచయం చదవండి', en: 'Read the full profile' },
  allNews: { te: 'అన్ని వార్తలు', en: 'All news' },
  allPhotos: { te: 'అన్ని ఫోటోలు', en: 'All photographs' },
  readMore: { te: 'పూర్తిగా చదవండి', en: 'Read more' },
  viewDetails: { te: 'వివరాలు', en: 'View details' },
  sample: { te: 'నమూనా', en: 'Sample' },
  samplePhoto: { te: 'నమూనా ఫోటో', en: 'Sample photo' },
  toConfirm: { te: 'తేదీలు నిర్ధారించాలి', en: 'Dates to be confirmed' },
  whatsapp: { te: 'WhatsAppలో సంప్రదించండి', en: 'Message on WhatsApp' },
  call: { te: 'కాల్ చేయండి', en: 'Call the office' },
  email: { te: 'ఈమెయిల్ పంపండి', en: 'Send an email' },
  home: { te: 'హోమ్', en: 'Home' },
  footerIntro: {
    te: 'శ్రీ గడ్డం నరసింహ అధికారిక వెబ్‌సైట్. ఇక్కడి సమాచారం ఆయన ఆమోదంతో ప్రచురించబడుతుంది.',
    en: 'The official website of Shri Gaddam Narsimha. Information here is published with his approval.',
  },
  draftNote: {
    te: 'ప్రివ్యూ వెర్షన్: “నమూనా” అని గుర్తించిన ఫోటోలు, వార్తలు తాత్కాలికమైనవి.',
    en: 'Preview build: photos and items marked “Sample” are placeholders.',
  },
};
