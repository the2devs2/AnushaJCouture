import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-[var(--color-light)]">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2 relative">
          <div className="aspect-[3/4] relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop" 
              alt="Anusha J Couture Studio" 
              className="w-full h-full object-cover shadow-xl"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-2/3 h-2/3 bg-[var(--color-accent)] z-0 hidden md:block"></div>
        </div>
        
        <div className="md:w-1/2">
          <span className="uppercase tracking-[0.2em] text-[var(--color-primary)] font-semibold text-sm mb-4 block">The Heritage</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 text-[var(--color-dark)] leading-tight">
            Crafting Dreams in <br/><span className="italic">Indore</span>
          </h2>
          <p className="text-gray-600 mb-6 font-light leading-relaxed">
            Founded by visionary designer Anusha Jaisinghani, Anusha J Couture is a premier luxury fashion label based in the heart of Indore. We specialize in transforming exquisite fabrics into masterpieces of wearable art.
          </p>
          <p className="text-gray-600 mb-10 font-light leading-relaxed">
            From intricate bridal lehengas to contemporary ready-to-wear ensembles, every piece is meticulously handcrafted. Our bespoke services ensure that your garment is as unique as your personal story, blending traditional artistry with modern silhouettes.
          </p>
          
          <div className="flex items-center gap-6">
            <div className="w-16 h-[1px] bg-[var(--color-primary)]"></div>
            <span className="font-serif italic text-xl text-[var(--color-primary)]">Anusha Jaisinghani</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
