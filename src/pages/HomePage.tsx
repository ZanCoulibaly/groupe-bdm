import Hero from '../components/Hero';
import Stats from '../components/Stats';
import About from '../components/About';
import Banks from '../components/Banks';
import Metiers from '../components/Metiers';
import Implantations from '../components/Implantations';
import News from '../components/News';
import PromoPopup from '../components/PromoPopup';
import { usePageTitle } from '../components/ui';

export default function HomePage() {
  usePageTitle();
  return (
    <>
      <Hero />
      <Stats />
      <About />
      <Banks />
      <Metiers />
      <Implantations />
      <News />
      <PromoPopup />
    </>
  );
}
