import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Sparkles, ShoppingCart, Heart, ChevronDown, Wand2, Box } from 'lucide-react';
import { PRODUCTS } from '../constants';

interface AccessoriesViewProps {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onBack: () => void;
}

const ACCESSORY_CATEGORIES = [
  "Todo", "Brochas", "Pinceles", "Cosmetiqueras", "Esponjas", "Espejos", "Organizadores"
];

export default function AccessoriesView({ favorites, onToggleFavorite, onBack }: AccessoriesViewProps) {
  const [activeCat, setActiveCat] = useState("Todo");
  const [searchTerm, setSearchTerm] = useState("");

  const accessoryProducts = PRODUCTS.filter(p => p.category === "Accesorios");
  const filteredProducts = accessoryProducts.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Editorial Hero */}
      <section className="relative h-[60vh] w-full flex items-center overflow-hidden bg-gray-900">
        <img 
          src="https://picsum.photos/seed/accessories-hero/1920/1080?blur=2" 
          alt="Accessories Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-white/80 hover:text-white transition-colors font-bold mb-12 uppercase text-xs tracking-widest"
          >
            <ArrowLeft className="w-4 h-4" /> Volver al Inicio
          </button>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-4 py-1 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase mb-6 inline-block">
              Premium Tools & Storage
            </span>
            <h1 className="text-6xl sm:text-8xl font-display font-bold text-white leading-[0.85] mb-8 italic">
              LOS ALIADOS <br /> <span className="text-terracotta">PERFECTOS</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl mb-10 leading-relaxed">
              Toda gran obra de arte necesita las herramientas correctas. Descubre nuestra colección de accesorios diseñados para la organización y aplicación profesional.
            </p>
            <div className="flex gap-4">
              <button className="bg-terracotta text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-terracotta transition-all shadow-xl">
                Ver Colección
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Nav Bar */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 py-4 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
            {ACCESSORY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all tracking-widest ${
                  activeCat === cat 
                    ? 'bg-gray-800 text-white shadow-lg' 
                    : 'text-gray-400 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <input 
              type="text" 
              placeholder="Buscar accesorio..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 px-6 pr-12 focus:outline-none focus:ring-2 focus:ring-terracotta/10 transition-all font-medium"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16 px-4">
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-800 uppercase italic tracking-tighter">Accesorios Imprescindibles</h2>
            <p className="text-gray-400 font-medium">Eleva tu técnica con herramientas de calidad</p>
          </div>
          <button className="text-sm font-bold text-gray-500 flex items-center gap-2 hover:text-terracotta transition-colors">
            ORDENAR POR <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {filteredProducts.map((product, idx) => {
            const isFavorite = favorites.includes(product.id);
            return (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col"
              >
                <div className="aspect-square rounded-[2rem] overflow-hidden bg-gray-50 mb-6 relative border border-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute top-6 right-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <button 
                      onClick={() => onToggleFavorite(product.id)}
                      className={`p-3 rounded-2xl shadow-xl transition-all ${
                        isFavorite ? 'bg-terracotta text-white' : 'bg-white text-gray-800 hover:bg-terracotta hover:text-white'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all w-[85%]">
                    <button className="w-full bg-gray-900 text-white py-3.5 rounded-2xl text-xs font-bold tracking-widest shadow-2xl hover:bg-terracotta transition-colors flex items-center justify-center gap-2">
                       AÑADIR AL KIT <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="px-2">
                  <span className="text-[10px] font-bold text-terracotta/70 uppercase tracking-widest mb-1 block">Atenea Professional</span>
                  <h4 className="font-bold text-gray-800 line-clamp-1 mb-2 group-hover:text-terracotta transition-colors">{product.name}</h4>
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-display font-bold text-gray-900">${product.price.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Organization Section */}
      <section className="bg-gray-50 py-24 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 space-y-8">
            <h2 className="text-5xl font-display font-bold leading-tight italic">TU ESTACIÓN DE <br /> <span className="text-terracotta">MAQUILLAJE IDEAL</span></h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
              La organización es la clave de un buen maquillaje. Nuestras cosmetiqueras y organizadores no solo protegen tus productos, sino que lucen increíbles en tu tocador.
            </p>
            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-3">
                 <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-terracotta shadow-sm">
                   <Wand2 className="w-6 h-6" />
                 </div>
                 <h5 className="font-bold text-gray-800">Cerdas Sintéticas</h5>
                 <p className="text-xs text-gray-400 font-medium tracking-tight whitespace-pre-line">Calidad profesional{"\n"}anti-alérgica</p>
               </div>
               <div className="space-y-3">
                 <div className="w-12 h-12 rounded-2xl bg-white border border-gray-100 flex items-center justify-center text-terracotta shadow-sm">
                   <Box className="w-6 h-6" />
                 </div>
                 <h5 className="font-bold text-gray-800">Diseño Ergonómico</h5>
                 <p className="text-xs text-gray-400 font-medium tracking-tight whitespace-pre-line">Máximo confort en{"\n"}cada aplicación</p>
               </div>
            </div>
            <button className="bg-black text-white px-10 py-4 rounded-full font-bold hover:bg-terracotta transition-all shadow-2xl">
              Explorar Organizadores
            </button>
          </div>
          <div className="flex-1 relative">
            <div className="aspect-square bg-gray-200 rounded-[4rem] rotate-6">
              <img 
                src="https://picsum.photos/seed/acc-bags/800/800" 
                alt="Accessories Bags" 
                className="w-full h-full object-cover rounded-[4rem] -rotate-6 shadow-2xl transition-transform hover:rotate-0 duration-700" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 max-w-[180px]">
               <p className="text-[10px] font-bold text-terracotta mb-1">TIP PROFESIONAL</p>
               <p className="text-xs text-gray-600 font-medium italic">"Lava tus brochas cada 15 días con jabón neutro para evitar bacterias."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Showcase */}
      <section className="py-24 px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="relative h-80 rounded-[2.5rem] overflow-hidden group cursor-pointer">
              <img src="https://picsum.photos/seed/brsh/600/600" alt="Brochas" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <h4 className="text-2xl font-display font-bold text-white italic tracking-widest">BROCHAS</h4>
              </div>
           </div>
           <div className="relative h-80 rounded-[2.5rem] overflow-hidden group cursor-pointer">
              <img src="https://picsum.photos/seed/cosm/600/600" alt="Cosmetiqueras" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <h4 className="text-2xl font-display font-bold text-white italic tracking-widest">ORGANIZADORES</h4>
              </div>
           </div>
           <div className="relative h-80 rounded-[2.5rem] overflow-hidden group cursor-pointer">
              <img src="https://picsum.photos/seed/mrr/600/600" alt="Espejos" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <h4 className="text-2xl font-display font-bold text-white italic tracking-widest">ESPEJOS LED</h4>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
