import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
          <a href="#collections" className="hover:text-[var(--color-primary)] transition-colors">Collections</a>
          <a href="#bespoke" className="hover:text-[var(--color-primary)] transition-colors">Bespoke</a>
        </div>
        
        <div className="text-2xl md:text-3xl font-serif font-bold text-center flex-1 md:flex-none">
          <a href="#" className="tracking-wide">ANUSHA J COUTURE</a>
        </div>
        
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium items-center">
          <a href="#about" className="hover:text-[var(--color-primary)] transition-colors">About</a>
          <a href="#contact" className="hover:text-[var(--color-primary)] transition-colors">Contact</a>
          <button className="hover:text-[var(--color-primary)] transition-colors">
            <ShoppingBag size={20} />
          </button>
        </div>

        <button 
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg py-6 flex flex-col items-center space-y-6 md:hidden">
          <a href="#collections" className="uppercase tracking-widest text-sm hover:text-[var(--color-primary)]">Collections</a>
          <a href="#bespoke" className="uppercase tracking-widest text-sm hover:text-[var(--color-primary)]">Bespoke</a>
          <a href="#about" className="uppercase tracking-widest text-sm hover:text-[var(--color-primary)]">About</a>
          <a href="#contact" className="uppercase tracking-widest text-sm hover:text-[var(--color-primary)]">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
