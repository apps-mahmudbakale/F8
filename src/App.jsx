import { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Nav from './components/navigation/Nav.jsx';
import Hero from './components/hero/Hero.jsx';
import About from './components/about/About.jsx';
import Divisions from './components/divisions/Divisions.jsx';
import Portfolio from './components/portfolio/Portfolio.jsx';
import Capabilities from './components/services/Capabilities.jsx';
import Events from './components/events/Events.jsx';
import WhyF8 from './components/why/WhyF8.jsx';
import Process from './components/process/Process.jsx';
import Contact from './components/contact/Contact.jsx';
import Footer from './components/footer/Footer.jsx';
import ArtworkDetail from './pages/ArtworkDetail.jsx';
import ImageryPage from './pages/ImageryPage.jsx';
import MediaArtsPage from './pages/MediaArtsPage.jsx';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Divisions />
        <Portfolio />
        <Capabilities />
        <Events />
        <WhyF8 />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/imagery" element={<ImageryPage />} />
        <Route path="/media-arts" element={<MediaArtsPage />} />
        <Route path="/artwork/:id" element={<ArtworkDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
