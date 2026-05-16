import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';

import { Product } from '../types';

import { PRODUCTS } from '../constants';

interface ProductSectionProps {
  selectedCategory: string | null;
  favorites: number[];
  onToggleFavorite: (id: number) => void;
}

export default function ProductSection({ selectedCategory, favorites, onToggleFavorite }: ProductSectionProps) {
  const filteredProducts = selectedCategory 
    ? PRODUCTS.filter(p => p.category === selectedCategory)
    : PRODUCTS;

  return (
    <section className="py-16 bg-gray-50 px-4 sm:px-8" id="products">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-terracotta font-bold text-xs tracking-widest uppercase mb-2">
            {selectedCategory ? `Categoría: ${selectedCategory}` : '¡Los mejores precios!'}
          </p>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-gray-800">
            {selectedCategory ? `PRODUCTOS EN ${selectedCategory.toUpperCase()}` : 'DESCUBRE NUESTRAS OFERTAS'}
          </h3>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => {
              const isFavorite = favorites.includes(product.id);
              return (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden product-card-shadow group relative flex flex-col">
                  {/* Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                      {product.badge}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onToggleFavorite(product.id)}
                      className={`p-2 rounded-full shadow-md transition-colors ${isFavorite ? 'bg-terracotta text-white' : 'bg-white text-gray-700 hover:text-terracotta'}`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  {/* Image */}
                  <div className="aspect-square overflow-hidden bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h4 className="text-sm font-medium text-gray-800 mb-2 line-clamp-2">{product.name}</h4>
                    <div className="mt-auto flex items-center gap-3">
                      <span className="text-lg font-bold text-terracotta">${product.price.toLocaleString()}</span>
                      <span className="text-sm text-gray-400 line-through">${product.oldPrice.toLocaleString()}</span>
                    </div>
                    
                    <button className="mt-4 w-full border-2 border-terracotta text-terracotta py-2 rounded-full text-sm font-bold hover:bg-terracotta hover:text-white transition-all flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" /> Agregar al carrito
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500">No se encontraron productos en esta categoría.</p>
          </div>
        )}
      </div>
    </section>
  );
}
