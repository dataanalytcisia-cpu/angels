import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoriesProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export default function Categories({ selectedCategory, onSelectCategory }: CategoriesProps) {
  return (
    <section className="py-12 px-4 sm:px-8 max-w-7xl mx-auto" id="categories">
      <div className="text-center mb-10">
        <p className="text-terracotta font-bold text-xs tracking-widest uppercase mb-2">Elige una categoría</p>
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-gray-800">COMPRA POR CATEGORÍA</h3>
        {selectedCategory && (
          <button 
            onClick={() => onSelectCategory(null)}
            className="mt-4 text-terracotta text-sm font-bold hover:underline"
          >
            Ver todas las categorías
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
        {CATEGORIES.map((cat, i) => (
          <div 
            key={i} 
            className="flex flex-col items-center group cursor-pointer"
            onClick={() => onSelectCategory(cat.name)}
          >
            <div className={`w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 transition-all duration-300 shadow-lg group-hover:scale-110 ${selectedCategory === cat.name ? 'border-terracotta scale-110' : 'border-white'}`}>
              <img 
                src={cat.icon} 
                alt={cat.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className={`mt-4 text-sm font-bold transition-colors ${selectedCategory === cat.name ? 'text-terracotta' : 'text-gray-700 group-hover:text-terracotta'}`}>
              {cat.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
