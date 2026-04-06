import { useRef, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Philosophy from './components/Philosophy';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        setScrolled(scrollRef.current.scrollTop > 50);
      }
    };
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div 
      ref={scrollRef}
      className="h-[100dvh] w-full overflow-y-auto overflow-x-hidden snap-y snap-mandatory bg-surface font-body text-on-surface selection:bg-brand-accent selection:text-white scroll-smooth hide-scrollbar"
    >
      <Navbar scrolled={scrolled} />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
