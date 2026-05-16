import React from 'react';

const catalogs = [
  { name: "CATÁLOGO EMPRENDEDOR", icon: "https://picsum.photos/seed/cat1/300/300", color: "bg-purple-100" },
  { name: "CATÁLOGO DISTRIBUIDOR", icon: "https://picsum.photos/seed/cat2/300/300", color: "bg-orange-100" },
  { name: "EXCEL MAYORISTA", icon: "https://picsum.photos/seed/cat3/300/300", color: "bg-green-100" },
  { name: "POLÍTICAS", icon: "https://picsum.photos/seed/cat4/300/300", color: "bg-blue-100" }
];

export default function CatalogSection() {
  return (
    <section className="py-20 px-4 sm:px-8 max-w-7xl mx-auto" id="catalogs">
      <div className="text-center mb-16">
        <h3 className="text-3xl sm:text-4xl font-display font-bold text-gray-800 uppercase tracking-tight">DESCARGAR NUESTROS CATÁLOGOS</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {catalogs.map((cat, i) => (
          <div key={i} className="flex flex-col items-center text-center">
            <div className={`w-40 h-40 sm:w-48 sm:h-48 rounded-full ${cat.color} flex items-center justify-center p-8 mb-6 relative group cursor-pointer`}>
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-gray-300 group-hover:border-terracotta transition-colors"></div>
              <img 
                src={cat.icon} 
                alt={cat.name} 
                className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <h4 className="text-sm font-bold text-gray-700 mb-4">{cat.name}</h4>
            <button className="border-2 border-terracotta text-terracotta px-6 py-2 rounded-full text-xs font-bold hover:bg-terracotta hover:text-white transition-all uppercase">
              Ver catálogo
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
