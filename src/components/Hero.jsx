import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/30 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1594938298596-70f56d0ca30e?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Bridal Wear" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 text-center px-6 text-white mt-20">
        <span className="uppercase tracking-[0.3em] text-sm md:text-base mb-4 block text-[var(--color-accent)]">Elegance Redefined</span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 max-w-4xl mx-auto leading-tight">
          Handcrafted <br/><span className="italic font-light">Luxury Couture</span>
        </h1>
        <p className="text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 text-gray-200">
          Bespoke bridal and festive wear tailored for the modern silhouette.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#collections" className="bg-white text-black px-8 py-4 uppercase tracking-widest text-sm hover:bg-[var(--color-accent)] transition-colors duration-300">
            View Collection
          </a>
          <a href="#contact" className="border border-white text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors duration-300">
            Book Appointment
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
