
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sectors from './components/Sectors';
import NavigationHub from './components/NavigationHub';
import About from './components/About';
import Mentorships from './components/Mentorships';
import Lectures from './components/Lectures';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-primary">
      <Navbar />
      <main>
        <Hero />
        <Sectors />
        <NavigationHub />
        <About />
        <Mentorships />
        <Lectures />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default App;
