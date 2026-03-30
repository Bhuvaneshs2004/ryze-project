import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import WhatWeDo from './sections/WhatWeDo';
import OurProjects from './sections/OurProjects';
import LetsBuild from './sections/LetsBuild';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import LiquidEther from './components/Shuffle/LiquidEther';
import './index.css';

export default function App() {
  return (
<div style={{ width: '100%', height: 600, position: 'relative' }} className='app'>
      <Hero />
      <Navbar />
      <WhatWeDo />
      <OurProjects />
      <LetsBuild />
      <Contact />
      <Footer />
</div>
  );
}
