import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cyber-900 text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Contact />
      </main>
      <ChatWidget />
      
      {/* Footer */}
      <footer className="bg-black py-6 text-center text-slate-600 text-sm">
        <p>Designed & Built with React, Tailwind & Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;