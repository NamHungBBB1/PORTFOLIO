import { useCallback, useEffect, useState } from 'react';
import Preloader from './components/Preloader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Lightbox from './components/Lightbox.jsx';
import StatusBar from './components/StatusBar.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import SignalField from './components/SignalField.jsx';
import ClaudeBuddy from './components/ClaudeBuddy.jsx';
import { useReveals } from './hooks.js';
import { initLenis } from './lenis.js';

export default function App() {
  const [ready, setReady] = useState(false);
  const [heroDelay, setHeroDelay] = useState(0.1);
  const [lbIndex, setLbIndex] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useReveals();

  useEffect(() => {
    const lenis = initLenis();
    return () => lenis?.destroy();
  }, []);

  /* ⌘K / Ctrl+K mở bảng lệnh */
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if (e.key === 'Escape') setPaletteOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handlePreloaderDone = useCallback((delay) => {
    setHeroDelay(delay);
    setReady(true);
  }, []);

  return (
    <>
      <SignalField />
      <Preloader onDone={handlePreloaderDone} />
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      <main>
        <Hero ready={ready} delay={heroDelay} />
        <About />
        <Skills />
        <Projects onOpen={setLbIndex} />
        <Contact />
      </main>
      <Lightbox index={lbIndex} onClose={() => setLbIndex(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={(i) => setLbIndex(i)}
      />
      <ClaudeBuddy hidden={lbIndex !== null || paletteOpen} />
      <StatusBar />
    </>
  );
}
