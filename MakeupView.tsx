import React from 'react';
import { Heart, ShoppingCart, ArrowLeft, Ghost } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { motion } from 'motion/react';

interface FavoritesViewProps {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onBack: () => void;
}

export default function FavoritesView({ favorites, onToggleFavorite, onBack }: FavoritesViewProps) {
  const favoriteProducts = PRODUCTS.filter(p => favorites.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-terracotta transition-colors font-bold"
          >
            <ArrowLeft className="w-5 h-5" /> Volver a la tienda
          </button>
          <div className="text-right">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-800">MIS FAVORITOS</h2>
            <p className="text-terracotta font-medium">Productos que te encantan</p>
          </div>
        </div>

        {favoriteProducts.length > 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {favoriteProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden product-card-shadow group relative flex flex-col">
                {/* Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded">
                    {product.badge}
                  </span>
                </div>

                {/* Actions */}
                <div className="absolute top-4 right-4 z-10">
                  <button 
                    onClick={() => onToggleFavorite(product.id)}
                    className="bg-terracotta text-white p-2 rounded-full shadow-md hover:scale-110 transition-transform"
                  >
                    <Heart className="w-5 h-5 fill-current" />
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
                  <div className="mt-auto">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-lg font-bold text-terracotta">${product.price.toLocaleString()}</span>
                    </div>
                    <button className="w-full border-2 border-terracotta text-terracotta py-2 rounded-full text-sm font-bold hover:bg-terracotta hover:text-white transition-all flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" /> Agregar al carrito
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
            <Ghost className="w-20 h-20 text-gray-200 mx-auto mb-6" />
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-2">Parece que no hay nada aquí</h3>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Aún no tienes productos favoritos. ¡Explora nuestra tienda y dale amor a lo que más te guste!
            </p>
            <button 
              onClick={onBack}
              className="bg-terracotta text-white px-8 py-3 rounded-full font-bold hover:bg-terracotta/90 transition-all shadow-xl shadow-terracotta/20"
            >
              Explorar productos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
