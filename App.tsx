import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Carousel } from './components/Carousel';
import { Advantages } from './components/Advantages';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Carousel />
        <Advantages />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;