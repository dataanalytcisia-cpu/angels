import React from 'react';

const brands = [
  { name: "Ruby Rose", logo: "https://picsum.photos/seed/ruby/200/100" },
  { name: "Angels", logo: "https://picsum.photos/seed/angels-logo/200/100" },
  { name: "Samy", logo: "https://picsum.photos/seed/samy/200/100" },
  { name: "Atenea", logo: "https://picsum.photos/seed/atenea/200/100" },
  { name: "Dolce Bella", logo: "https://picsum.photos/seed/dolce/200/100" },
  { name: "Beauty Glazed", logo: "https://picsum.photos/seed/beauty/200/100" },
  { name: "Kleancolor", logo: "https://picsum.photos/seed/klean/200/100" },
  { name: "Beauty Creations", logo: "https://picsum.photos/seed/creations/200/100" }
];

export default function BrandsSection() {
  return (
    <section className="py-20 bg-white px-4 sm:px-8" id="stores">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-terracotta font-bold text-xs tracking-widest uppercase mb-2">Colaboraciones</p>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-gray-800 uppercase tracking-tight">NUESTRAS MARCAS ALIADAS</h3>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Trabajamos con las marcas más reconocidas del mercado para garantizarte productos de la más alta calidad y originalidad.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {brands.map((brand, i) => (
            <div 
              key={i} 
              className="group relative h-32 bg-gray-50 rounded-2xl p-6 flex items-center justify-center grayscale hover:grayscale-0 hover:bg-beige transition-all duration-500 cursor-pointer border border-transparent hover:border-terracotta/20"
            >
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-terracotta/5 transition-opacity rounded-2xl">
                <span className="bg-white px-4 py-1 rounded-full text-[10px] font-bold text-terracotta shadow-sm">
                  {brand.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Physical Stores Info */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-beige/30 p-8 sm:p-12 rounded-3xl border border-gray-100">
          <div>
            <h4 className="text-2xl font-display font-bold text-gray-800 mb-6">NUESTRAS TIENDAS FÍSICAS</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">📍</div>
                <div>
                  <h5 className="font-bold text-gray-800">Sede Principal - Bogotá</h5>
                  <p className="text-sm text-gray-600">CC Gran Estación, Local 2-45</p>
                  <p className="text-xs text-gray-400">Lun - Sáb: 10am - 8pm</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">📍</div>
                <div>
                  <h5 className="font-bold text-gray-800">Sede Norte - Bogotá</h5>
                  <p className="text-sm text-gray-600">Calle 140 # 11-45, Planta 1</p>
                  <p className="text-xs text-gray-400">Lun - Dom: 10am - 7pm</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center shrink-0">📍</div>
                <div>
                  <h5 className="font-bold text-gray-800">Sede Medellín</h5>
                  <p className="text-sm text-gray-600">CC El Tesoro, Local 304</p>
                  <p className="text-xs text-gray-400">Lun - Sáb: 10am - 9pm</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/store-interior/800/600" 
              alt="Store Interior" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
              <span className="text-white font-bold text-xl">¡Visítanos pronto!</span>
              <p className="text-white/80 text-sm">Contamos con asesores expertos para ti.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
