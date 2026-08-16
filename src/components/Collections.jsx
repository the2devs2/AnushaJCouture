import React from 'react';

const Collections = () => {
  const collections = [
    {
      id: 1,
      title: "Bridal Couture",
      image: "https://images.unsplash.com/photo-1583391733975-6b28eb04bc22?q=80&w=1000&auto=format&fit=crop",
      span: "md:col-span-2 md:row-span-2"
    },
    {
      id: 2,
      title: "Light Trousseau",
      image: "https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=1000&auto=format&fit=crop",
      span: "md:col-span-1 md:row-span-1"
    },
    {
      id: 3,
      title: "Festive Pret",
      image: "https://images.unsplash.com/photo-1610030469983-98e500b686d0?q=80&w=1000&auto=format&fit=crop",
      span: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section id="collections" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Our Collections</h2>
          <div className="w-24 h-[1px] bg-[var(--color-primary)] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {collections.map((item) => (
            <div 
              key={item.id} 
              className={`relative group overflow-hidden ${item.span}`}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 flex flex-col justify-end p-8">
                <h3 className="text-white text-2xl font-serif translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
                <div className="h-[2px] w-0 bg-[var(--color-secondary)] mt-4 group-hover:w-12 transition-all duration-500 delay-100"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a href="#" className="inline-block border-b border-[var(--color-dark)] pb-1 uppercase tracking-widest text-sm hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-colors">
            View All Collections
          </a>
        </div>
      </div>
    </section>
  );
};

export default Collections;
