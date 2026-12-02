import { useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GroupePage from './pages/GroupePage';
import BanquesPage from './pages/BanquesPage';
import MetiersPage from './pages/MetiersPage';
import ImplantationsPage from './pages/ImplantationsPage';
import AmbitionsPage from './pages/AmbitionsPage';
import ActualitesPage from './pages/ActualitesPage';
import ContactPage from './pages/ContactPage';
import InvestisseursPage from './pages/InvestisseursPage';
import CarrieresPage from './pages/CarrieresPage';
import { AccessibilitePage, ConfidentialitePage, MentionsLegalesPage } from './pages/LegalPages';
import NotFoundPage from './pages/NotFoundPage';

/** Remonte en haut à chaque changement de page, ou défile jusqu'à l'ancre (#…) demandée. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), 50);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function Layout() {
  return (
    <>
      <ScrollManager />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    // basename : le site peut être servi dans un sous-dossier (GitHub Pages).
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="groupe" element={<GroupePage />} />
          <Route path="banques" element={<BanquesPage />} />
          <Route path="metiers" element={<MetiersPage />} />
          <Route path="implantations" element={<ImplantationsPage />} />
          <Route path="ambitions" element={<AmbitionsPage />} />
          <Route path="actualites" element={<ActualitesPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="investisseurs" element={<InvestisseursPage />} />
          <Route path="carrieres" element={<CarrieresPage />} />
          <Route path="mentions-legales" element={<MentionsLegalesPage />} />
          <Route path="confidentialite" element={<ConfidentialitePage />} />
          <Route path="accessibilite" element={<AccessibilitePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
