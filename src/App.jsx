import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import LogoMarquee from './components/LogoMarquee.jsx';
import Services from './components/Services.jsx';
import Stats from './components/Stats.jsx';
import Work from './components/Work.jsx';
import Testimonials from './components/Testimonials.jsx';
import Team from './components/Team.jsx';
import Insights from './components/Insights.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // If a photo ever fails to load, hide the broken image so the CSS gradient fallback shows.
  useEffect(() => {
    const onError = (e) => {
      if (e.target && e.target.tagName === 'IMG') e.target.classList.add('img-missing');
    };
    document.addEventListener('error', onError, true);
    return () => document.removeEventListener('error', onError, true);
  }, []);

  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <LogoMarquee />
        <Services />
        <Stats />
        <Work />
        <Testimonials />
        <Team />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
