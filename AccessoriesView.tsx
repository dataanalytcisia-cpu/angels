import React from 'react';
import { ArrowLeft, Search, Star, ExternalLink } from 'lucide-react';
import { ALL_BRANDS } from '../constants';
import { motion } from 'motion/react';

interface BrandsDirectoryViewProps {
  onBack: () => void;
}

export default function BrandsDirectoryView({ onBack }: BrandsDirectoryViewProps) {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredBrands = ALL_BRANDS.filter(brand => 
    brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    brand.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-gray-500 hover:text-terracotta transition-colors font-bold text-sm mb-4"
            >
              <ArrowLeft className="w-4 h-4" /> Regresar a la tienda
            </button>
            <h2 className="text-4xl sm:text-6xl font-display font-bold text-gray-800 tracking-tight flex items-center gap-4">
              NUESTRAS MARCAS <Star className="w-8 h-8 text-terracotta fill-current" />
            </h2>
            <p className="text-gray-500 mt-2 text-lg">Descubre el universo de aliados que hacen parte de Angels.</p>
          </div>

          <div className="relative max-w-md w-full">
            <input 
              type="text" 
              placeholder="Buscar marca o categoría..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-2xl py-4 px-6 pr-12 focus:outline-none focus:ring-2 focus:ring-terracotta/20 transition-all shadow-sm"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredBrands.length > 0 ? (
            filteredBrands.map((brand, idx) => (
              <motion.div 
                key={brand.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center group cursor-pointer hover:shadow-xl hover:shadow-terracotta/5 border border-gray-100 transition-all active:scale-95"
              >
                <div className="w-full aspect-[2/1] mb-6 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <h4 className="font-bold text-gray-800 mb-1">{brand.name}</h4>
                <p className="text-[10px] uppercase font-bold text-terracotta tracking-tighter opacity-70 mb-4">{brand.category}</p>
                <div className="mt-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[10px] font-bold text-gray-400 flex items-center gap-1">Ver productos <ExternalLink className="w-3 h-3" /></span>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-gray-400 font-medium">No se encontraron marcas con "{searchTerm}"</p>
            </div>
          )}
        </div>

        {/* Featured Brands Banner */}
        <div className="mt-24 p-8 sm:p-12 bg-footer rounded-[40px] text-white relative overflow-hidden shadow-2xl">
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-display font-bold italic mb-6">SOMOS ANGELS, SOMOS CALIDAD</h3>
                <p className="text-white/70 leading-relaxed mb-8">
                   Trabajamos directamente con laboratorios y marcas líderes a nivel mundial para garantizar que cada producto en nuestras estanterías cumpla con los más altos estándares de calidad y seguridad.
                </p>
                <div className="flex gap-4">
                  <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/10">100% ORIGINAL</div>
                  <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/10">CRUELTY FREE</div>
                  <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold border border-white/10">DERMATOLÓGICO</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white/5 rounded-3xl p-6 text-center">
                    <p className="text-4xl font-display font-bold text-terracotta mb-2">+50</p>
                    <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Marcas Aliadas</p>
                 </div>
                 <div className="bg-white/5 rounded-3xl p-6 text-center">
                    <p className="text-4xl font-display font-bold text-terracotta mb-2">+2.000</p>
                    <p className="text-xs font-bold text-white/50 uppercase tracking-widest">Productos</p>
                 </div>
              </div>
           </div>
           <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-terracotta/10 rounded-full blur-3xl"></div>
        </div>
      </div>
    </div>
  );
}
