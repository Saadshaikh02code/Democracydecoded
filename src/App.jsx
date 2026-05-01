import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import Roadmap from './components/Roadmap';
import FlipCards from './components/FlipCards';
import Checklist from './components/Checklist';
import './index.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToRoadmap = () => {
    document.getElementById('roadmap-section').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app-container">
      {/* Hero Section */}
      <section className="hero">
        <h1 className="text-gradient-cyan">DemocracyDecoded</h1>
        <p>Your interactive journey from registration to Election Day. Because your voice matters.</p>
        <div 
          className="scroll-indicator" 
          style={{ opacity: scrolled ? 0 : 1, transition: 'opacity 0.3s', cursor: 'pointer' }}
          onClick={scrollToRoadmap}
        >
          <ChevronDown size={48} />
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap-section" className="section">
        <h2 className="section-title text-gradient-red">The Civic Roadmap</h2>
        <Roadmap />
      </section>

      {/* Myth vs Fact Section */}
      <section className="section">
        <h2 className="section-title text-gradient-cyan">Myth vs. Fact</h2>
        <FlipCards />
      </section>

      {/* Checklist Section */}
      <section className="section">
        <h2 className="section-title text-gradient-red">Voter Readiness</h2>
        <Checklist />
      </section>
    </div>
  );
}

export default App;
