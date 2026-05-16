import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Filter, ShoppingCart, Heart, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface MakeupViewProps {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onBack: () => void;
}

const SUB_CATEGORIES = [
  "Todos", "Rostro", "Ojos", "Labios", "Pestañas", "Sets de Maquillaje", "Accesorios"
];

export default function MakeupView({ favorites, onToggleFavorite, onBack }: MakeupViewProps) {
  const [activeSubCat, setActiveSubCat] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const makeupProducts = PRODUCTS.filter(p => p.category === "Maquillaje");
  
  // Simulated filtering
  const filteredProducts = makeupProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    // In a real app, we'd have subcategory data, for now we just show all if matches search
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Editorial Header */}
      <section className="relative h-[60vh] sm:h-[70vh] w-full overflow-hidden flex items-center">
        <img 
          src="https://wpjspoalrhvinvunnmyy.supabase.co/storage/v1/object/sign/video/28ebe4be-2d0d-4fcf-9900-045e40548a0c.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9mNmE1YjRmZi01YTE3LTQzNzEtOGU1NS1lNWRhZDc0MjU0YzEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJ2aWRlby8yOGViZTRiZS0yZDBkLTRmY2YtOTkwMC0wNDVlNDA1NDhhMGMuanBnIiwiaWF0IjoxNzc2NTMwNzUzLCJleHAiOjE3NzcxMzU1NTN9.dq349BOI6Q-eIldwvyQrk0ZtZ1RZ-rD_7cqVBhv6Htg" 
          alt="Makeup Editorial" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors font-bold mb-12 uppercase text-xs tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" /> Regresar
          </button>
          
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-terracotta font-bold tracking-[0.3em] uppercase mb-4">Cosméticos Profesionales</p>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold text-white leading-[0.9] italic mb-8">
              EL ARTE DE <br /> <span className="text-angels-pink">RESALTAR</span> <br /> TU BELLEZA
            </h1>
            <p className="text-white/70 max-w-lg text-lg mb-10">
              Descubre nuestra selección curada de maquillaje de alta gama. Desde texturas sedosas hasta pigmentos vibrantes, diseñados para cada tipo de piel.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-terracotta hover:text-white transition-all shadow-xl">
                Nuevos ingresos
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Control Bar */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-4 sm:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Sub Categories Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
            {SUB_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveSubCat(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeSubCat === cat 
                    ? 'bg-terracotta text-white shadow-lg shadow-terracotta/20' 
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <input 
                type="text" 
                placeholder="Buscar en maquillaje..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-full py-2 px-6 pr-12 focus:outline-none focus:ring-2 focus:ring-terracotta/10 transition-all font-medium text-sm"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            </div>
            <button className="p-2 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h3 className="text-3xl font-display font-bold text-gray-800 uppercase tracking-tight italic">Nuestra Colección</h3>
            <p className="text-gray-400 font-medium">Mostrando {filteredProducts.length} productos</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-bold text-gray-500 cursor-pointer hover:text-terracotta transition-colors">
            ORDENAR POR <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {filteredProducts.map((product, idx) => {
            const isFavorite = favorites.includes(product.id);
            return (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="aspect-[3/4] rounded-[2rem] overflow-hidden bg-gray-50 mb-6 relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
                  
                  {/* Action Buttons */}
                  <div className="absolute top-6 right-6 flex flex-col gap-3 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                    <button 
                      onClick={() => onToggleFavorite(product.id)}
                      className={`p-3 rounded-2xl shadow-xl backdrop-blur-md border border-white/30 transition-all ${
                        isFavorite ? 'bg-terracotta text-white' : 'bg-white/80 text-gray-800 hover:bg-terracotta hover:text-white'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-20 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 w-[80%]">
                    <button className="w-full bg-white py-4 rounded-2xl text-sm font-bold shadow-2xl hover:bg-terracotta hover:text-white transition-all flex items-center justify-center gap-2">
                       AÑADIR AL CARRITO <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="text-center px-4">
                  <p className="text-[10px] text-terracotta font-bold uppercase tracking-[0.2em] mb-2">Ruby Rose</p>
                  <h4 className="text-sm font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-terracotta transition-colors">{product.name}</h4>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-lg font-display font-bold text-gray-900">${product.price.toLocaleString()}</span>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through">${product.oldPrice.toLocaleString()}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Featured Trend */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
             <div className="aspect-square rounded-[3rem] overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-700 shadow-2xl">
               <img 
                 src="https://picsum.photos/seed/trend-makeup/800/800" 
                 alt="Trend" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
             </div>
             <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[2rem] shadow-2xl max-w-xs border border-gray-100">
               <p className="text-terracotta font-bold text-xs uppercase tracking-widest mb-2">Trend Alert</p>
               <h4 className="text-xl font-display font-bold text-gray-800 mb-4">GLAZED SKIN LOOK</h4>
               <p className="text-sm text-gray-500 leading-relaxed mb-6">
                 Consigue el acabado tendencia de la temporada con nuestros iluminadores cremosos y sueros hidratantes.
               </p>
               <button className="text-terracotta font-bold text-sm flex items-center gap-2 border-b-2 border-terracotta pb-1">
                 Ver tutorial y productos
               </button>
             </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl font-display font-bold leading-tight uppercase italic tracking-tighter">
              DALE VIDA A <br /> <span className="text-terracotta">CADA DETALLE</span> DE TU ROSTRO
            </h2>
            <div className="space-y-6">
              <div className="flex gap-6 items-start">
                 <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0">
                    <span className="text-xl">✨</span>
                 </div>
                 <div>
                   <h5 className="font-bold text-gray-800 mb-1 tracking-tight">Pigmentación Extrema</h5>
                   <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Larga duración garantizada</p>
                 </div>
              </div>
              <div className="flex gap-6 items-start">
                 <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0">
                    <span className="text-xl">🌿</span>
                 </div>
                 <div>
                   <h5 className="font-bold text-gray-800 mb-1 tracking-tight">Fórmulas Limpias</h5>
                   <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Amigables con tu piel</p>
                 </div>
              </div>
              <div className="flex gap-6 items-start">
                 <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center shrink-0">
                    <span className="text-xl">🐰</span>
                 </div>
                 <div>
                   <h5 className="font-bold text-gray-800 mb-1 tracking-tight">Cruelty Free</h5>
                   <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Compromiso ético real</p>
                 </div>
              </div>
            </div>
            <button className="bg-black text-white px-12 py-5 rounded-full font-bold hover:bg-terracotta transition-all shadow-2xl">
              Explorar todo el catálogo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
