import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-[var(--color-dark)] text-white pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-b border-gray-800 pb-16">
          
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif mb-6 tracking-wide">ANUSHA J COUTURE</h3>
            <p className="text-gray-400 font-light leading-relaxed mb-6">
              Defining luxury and elegance in every stitch. Visit our studio to experience bespoke fashion tailored for you.
            </p>
            <div className="flex space-x-4 uppercase tracking-widest text-xs">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="uppercase tracking-widest text-sm font-semibold mb-6">Visit Studio</h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-[var(--color-secondary)]" />
                <span>105, Princes Business Skypark,<br/>Agra Bombay Road, LIG Colony,<br/>Indore, Madhya Pradesh 452010</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[var(--color-secondary)]" />
                <span>+91 89596 50000<br/>+91 98269 63500</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[var(--color-secondary)]" />
                <span>anushajcouture@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="uppercase tracking-widest text-sm font-semibold mb-6">Newsletter</h4>
            <p className="text-gray-400 font-light mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border border-gray-700 px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
              />
              <button 
                type="button"
                className="bg-white text-black uppercase tracking-widest text-sm py-3 hover:bg-[var(--color-secondary)] hover:text-white transition-colors duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
          
        </div>
        
        <div className="text-center text-gray-500 text-sm font-light flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Anusha J Couture. All Rights Reserved.</p>
          <p className="mt-2 md:mt-0">Crafted with precision in Indore.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
