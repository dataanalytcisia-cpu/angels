import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Droplets, ShieldCheck, Sparkles, ShoppingCart, Heart, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface SkinCareViewProps {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onBack: () => void;
}

const SKIN_CATEGORIES = [
  "Todo", "Limpieza", "Hidratación", "Serums", "Protección Solar", "Mascarillas", "Contorno de Ojos"
];

export default function SkinCareView({ favorites, onToggleFavorite, onBack }: SkinCareViewProps) {
  const [activeCat, setActiveCat] = useState("Todo");
  const [searchTerm, setSearchTerm] = useState("");

  const skinProducts = PRODUCTS.filter(p => p.category === "Cuidado de la Piel");
  const filteredProducts = skinProducts.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#FDFDFD] font-sans">
      {/* Zen & Clinical Hero */}
      <section className="relative h-[70vh] w-full overflow-hidden flex items-center justify-center text-center">
        <img 
          src="https://picsum.photos/seed/skincare-hero/1920/1080?grayscale" 
          alt="Skin Care Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/40 to-[#FDFDFD]" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-8">
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gray-500 hover:text-terracotta transition-colors font-bold mb-8 uppercase text-xs tracking-widest bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-gray-100"
          >
            <ArrowLeft className="w-4 h-4" /> Regresar al inicio
          </button>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl sm:text-8xl font-display font-medium text-gray-900 leading-[0.9] mb-8 tracking-tighter">
              EL RITUAL <br /> <span className="italic font-light text-terracotta">DEL CUIDADO</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-10 leading-relaxed font-medium">
              Ciencia y naturaleza se unen para revelar la salud real de tu piel. Fórmulas avanzadas, resultados visibles.
            </p>
            <div className="flex justify-center gap-6">
               <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                 <ShieldCheck className="w-4 h-4 text-green-500" /> Testeado
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                 <Droplets className="w-4 h-4 text-blue-500" /> Hidratante
               </div>
               <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                 <Sparkles className="w-4 h-4 text-amber-500" /> Iluminador
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navigation Bar */}
      <div className="sticky top-0 z-40 bg-white/70 backdrop-blur-2xl border-b border-gray-100 py-6">
        <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto">
            {SKIN_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-8 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                  activeCat === cat 
                    ? 'bg-gray-900 text-white shadow-xl shadow-gray-200' 
                    : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <input 
              type="text" 
              placeholder="¿Buscas algún tratamiento?" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-3 px-6 pr-12 focus:outline-none focus:ring-4 focus:ring-gray-100 transition-all font-medium"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16 px-4">
          <div>
            <h2 className="text-4xl font-display font-medium text-gray-900 italic">Tu Rutina Diaria</h2>
            <p className="text-gray-400 mt-2 font-medium">Fórmulas seleccionadas para tu tipo de piel</p>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Filtrar por:</span>
             <button className="flex items-center gap-2 font-bold text-sm text-gray-800 border-b-2 border-gray-800 pb-1">
               RELEVANCIA <ChevronDown className="w-4 h-4" />
             </button>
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
                className="group flex flex-col"
              >
                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden bg-gray-50 mb-8 relative border border-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 grayscale-[0.2] group-hover:grayscale-0"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Elements on Hover */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <button 
                    onClick={() => onToggleFavorite(product.id)}
                    className={`absolute top-6 right-6 p-3 rounded-2xl shadow-xl transition-all ${
                      isFavorite ? 'bg-terracotta text-white' : 'bg-white/90 backdrop-blur-md text-gray-800 hover:bg-terracotta hover:text-white'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>

                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[80%] translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <button className="w-full bg-gray-900 text-white py-4 rounded-2xl text-[10px] font-bold tracking-widest shadow-2xl hover:bg-terracotta transition-colors">
                      AÑADIR A MI RUTINA
                    </button>
                  </div>
                </div>

                <div className="px-4 space-y-2">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">{product.badge || 'Skin Solution'}</p>
                  <h4 className="font-bold text-gray-800 group-hover:text-terracotta transition-colors line-clamp-2 leading-snug">{product.name}</h4>
                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-xl font-display font-medium text-gray-900">${product.price.toLocaleString()}</span>
                    <ShoppingCart className="w-5 h-5 text-gray-300 group-hover:text-terracotta cursor-pointer" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Routine Guide Section */}
      <section className="bg-gray-50 py-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative">
             <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-[16px] border-white scale-95 hover:scale-100 transition-transform duration-1000">
               <img 
                 src="https://picsum.photos/seed/skincare-routine/800/1000" 
                 alt="Routine Guide" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
             </div>
             <div className="absolute -top-12 -left-12 w-64 h-64 bg-terracotta/5 rounded-full blur-[80px]"></div>
          </div>
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-terracotta font-bold text-xs uppercase tracking-[0.3em]">Educación de la Piel</span>
              <h2 className="text-5xl sm:text-6xl font-display font-medium text-gray-900 leading-[0.9] italic">CONOCE TU PIEL, <br /> POTENCIA TU LUZ</h2>
            </div>
            
            <div className="space-y-10">
              <div className="flex gap-8 group">
                <div className="w-14 h-14 rounded-full bg-white border border-gray-100 flex items-center justify-center font-display font-bold text-2xl text-terracotta group-hover:bg-terracotta group-hover:text-white transition-all shadow-sm">01</div>
                <div>
                  <h5 className="font-bold text-gray-900 text-lg mb-2">Limpieza Profunda</h5>
                  <p className="text-gray-500 max-w-sm leading-relaxed">El primer paso esencial para eliminar impurezas y preparar el lienzo de tu rostro para el tratamiento.</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-14 h-14 rounded-full bg-white border border-gray-100 flex items-center justify-center font-display font-bold text-2xl text-terracotta group-hover:bg-terracotta group-hover:text-white transition-all shadow-sm">02</div>
                <div>
                  <h5 className="font-bold text-gray-900 text-lg mb-2">Tratamiento Activo</h5>
                  <p className="text-gray-500 max-w-sm leading-relaxed">Serums saturados con activos potentes para tratar necesidades específicas como manchas, líneas o acné.</p>
                </div>
              </div>
              <div className="flex gap-8 group">
                <div className="w-14 h-14 rounded-full bg-white border border-gray-100 flex items-center justify-center font-display font-bold text-2xl text-terracotta group-hover:bg-terracotta group-hover:text-white transition-all shadow-sm">03</div>
                <div>
                  <h5 className="font-bold text-gray-900 text-lg mb-2">Sellado e Hidratación</h5>
                  <p className="text-gray-500 max-w-sm leading-relaxed">Crea una barrera protectora que mantiene el agua en tu piel y la protege de agentes externos nocivos.</p>
                </div>
              </div>
            </div>

            <button className="bg-gray-900 text-white px-12 py-5 rounded-full font-bold text-sm tracking-widest hover:bg-terracotta transition-all shadow-2xl flex items-center gap-3">
              DESCUBRE TU TIPO DE PIEL 🧪
            </button>
          </div>
        </div>
      </section>

      {/* Brand Commitment */}
      <section className="py-24 px-8 text-center border-t border-gray-50">
        <div className="max-w-3xl mx-auto">
          <Sparkles className="w-8 h-8 text-terracotta mx-auto mb-8" />
            <h3 className="text-3xl font-display font-medium text-gray-900 mb-6 italic">Compromiso Angels con la Salud Dérmica</h3>
          <p className="text-gray-500 leading-relaxed font-medium">
            No solo vendemos productos, promovemos hábitos saludables. Todas nuestras marcas aliadas son rigurosamente seleccionadas por sus formulaciones dermatológicamente estables y éticas.
          </p>
        </div>
      </section>
    </div>
  );
}
