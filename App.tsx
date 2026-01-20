import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Cooperation from './components/Cooperation';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen font-sans selection:bg-apple-blue selection:text-white">
      {/* Global Ambient Background to make glass effects pop */}
      <div className="fixed inset-0 z-[-1] bg-[#fbfbfd]">
        <div className="absolute top-[-20%] right-[-10%] w-[1000px] h-[1000px] rounded-full bg-blue-50/50 blur-3xl opacity-60 pointer-events-none mix-blend-multiply"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full bg-gray-100/80 blur-3xl opacity-60 pointer-events-none mix-blend-multiply"></div>
      </div>

      <Header />
      <main className="relative z-10">
        <Hero />
        <Services />
        <Pricing />
        <Cooperation />
        <Stats />
        <About />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;