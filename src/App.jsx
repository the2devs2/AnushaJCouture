import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Collections from './components/Collections';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-light text-dark font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Collections />
      <Footer />
    </div>
  );
}

export default App;
