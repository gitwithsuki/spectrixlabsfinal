import Spectra from "./Spectra";
import Navbar from '@/components/Navbar';
import { TEAM, CONTACT_EMAIL, INSTITUTION, EVENT } from '@/data/site';
import Intro from '@/components/Intro';
import ScrollFx from '@/components/ScrollFx';
import TopicMarquee from '@/components/TopicMarquee';
import Hero from '@/components/Hero';
import Labs from '@/components/Labs';
import MiniProject from '@/components/MiniProject';
import About from '@/components/About';
import Highlights from '@/components/Highlights';
import Developers from '@/components/Developers';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-midnight-950">
      <Intro />
      <ScrollFx />
      <Navbar />
      <main>
        <Hero />
        <TopicMarquee />
        <Labs />
        <MiniProject />
        <About />
        <Highlights />
        {TEAM.length > 0 && <Developers />}
        {(CONTACT_EMAIL || INSTITUTION || EVENT) && <Contact />}
      </main>
      <Spectra />
      <Footer />
    </div>
  );
}

export default App;
