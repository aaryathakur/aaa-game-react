import { useEffect } from 'react';
import Home from './pages/Home';
import CustomCursor from './components/CustomCursor';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './index.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Smooth scroll polyfill (native-ish)
    // ScrollTrigger refresh on load
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      {/* Global film grain noise */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Main app */}
      <Home />
    </>
  );
}

export default App;
