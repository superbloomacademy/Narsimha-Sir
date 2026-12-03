import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './styles/tokens.css';
import './styles/site.css';
import './styles/motion.css';
import './styles/brand.css';
import Shell from './components/Shell.jsx';
import Home from './pages/Home.jsx';
import { AboutPage, JourneyPage, WorkPage, MediaPage } from './pages/Chapters.jsx';
import { WorkDetail, Events, Contact, Legal, NotFound } from './pages/ContentPages.jsx';
import { useLang } from './i18n/lang.jsx';
import { ALIASES } from './i18n/ui.js';

// Old single-page addresses (e.g. /journey) jump to their section on the combined page.
function Alias({ from }) {
  const { to } = useLang();
  const { hash } = useLocation(); // keep e.g. #invite from /get-involved#invite
  return <Navigate to={to(from + hash)} replace />;
}

// Same page tree under "/" (Telugu) and "/en" (English).
const pages = (
  <>
    <Route index element={<Home />} />
    {/* Main menu: five items (+ Contact). See navGroups in i18n/ui.js. */}
    <Route path="about" element={<AboutPage />} />
    <Route path="journey" element={<JourneyPage />} />
    <Route path="work" element={<WorkPage />} />
    <Route path="work/:slug" element={<WorkDetail />} />
    <Route path="events" element={<Events />} />
    <Route path="media" element={<MediaPage />} />
    <Route path="contact" element={<Contact />} />
    {Object.keys(ALIASES).map((p) => (
      <Route key={p} path={p.slice(1)} element={<Alias from={p} />} />
    ))}
    {['privacy', 'disclaimer', 'accessibility', 'terms'].map((id) => (
      <Route key={id} path={id} element={<Legal id={id} />} />
    ))}
    <Route path="*" element={<NotFound />} />
  </>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/en" element={<Shell />}>{pages}</Route>
        <Route path="/" element={<Shell />}>{pages}</Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
