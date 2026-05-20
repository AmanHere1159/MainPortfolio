import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      const { clientX: x, clientY: y } = e;
      if (dot.current) {
        dot.current.style.left = x + 'px';
        dot.current.style.top = y + 'px';
      }
      if (ring.current) {
        ring.current.style.left = x + 'px';
        ring.current.style.top = y + 'px';
      }
    };

    const onEnterLink = () => {
      if (dot.current) {
        dot.current.style.width = '12px';
        dot.current.style.height = '12px';
        dot.current.style.background = '#FF8FCB';
      }
      if (ring.current) {
        ring.current.style.width = '56px';
        ring.current.style.height = '56px';
        ring.current.style.borderColor = 'rgba(255,143,203,0.4)';
      }
    };

    const onLeaveLink = () => {
      if (dot.current) {
        dot.current.style.width = '8px';
        dot.current.style.height = '8px';
        dot.current.style.background = '#FF2D20';
      }
      if (ring.current) {
        ring.current.style.width = '36px';
        ring.current.style.height = '36px';
        ring.current.style.borderColor = 'rgba(255,45,32,0.5)';
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [class*="cursor-none"], input, textarea, select, label');
      if (target) {
        onEnterLink();
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, [class*="cursor-none"], input, textarea, select, label');
      if (target) {
        onLeaveLink();
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" ref={dot} />
      <div id="cursor-ring" ref={ring} />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Work />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
