import React, { useState } from 'react';
import { Search, Heart, User, ShoppingBag, Menu, ChevronRight } from 'lucide-react';

interface NavbarProps {
  onShowHome?: () => void;
  onSelectCategory?: (category: string | null) => void;
  onShowOffers?: () => void;
  onShowCatalogs?: () => void;
  onShowFavorites?: () => void;
  onShowProfile?: () => void;
  onShowOrders?: () => void;
  onShowWholesale?: () => void;
  onShowNewArrivals?: () => void;
  onShowBrands?: () => void;
  onShowMakeup?: () => void;
  onShowSkinCare?: () => void;
  onShowAccessories?: () => void;
  favoritesCount?: number;
  ordersCount?: number;
}

export default function Navbar({ 
  onShowHome,
  onSelectCategory, 
  onShowOffers, 
  onShowCatalogs, 
  onShowFavorites,
  onShowProfile,
  onShowOrders,
  onShowWholesale,
  onShowNewArrivals,
  onShowBrands,
  onShowMakeup,
  onShowSkinCare,
  onShowAccessories,
  favoritesCount = 0,
  ordersCount = 0
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="w-full flex flex-col relative">
      {/* Top Bar */}
      <div className="bg-terracotta text-white py-2 px-4 text-center text-xs sm:text-sm font-medium">
        <p>Envíos GRATIS por compras superiores a $400.000 COP. Tiempo de entrega 5 días hábiles</p>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-gray-100 py-4 px-4 sm:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0 cursor-pointer" onClick={() => onSelectCategory?.(null)}>
          <h1 className="text-4xl sm:text-6xl font-cursive text-gray-800">
            Angels
          </h1>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-2xl relative">
          <input 
            type="text" 
            placeholder="¿Qué estás buscando?" 
            className="w-full bg-gray-50 border border-gray-200 rounded-full py-2 px-6 pr-12 focus:outline-none focus:ring-2 focus:ring-terracotta/20 transition-all"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-600">
            <button 
              onClick={() => onShowHome?.()} 
              className="hover:text-terracotta transition-colors cursor-pointer"
            >
              Inicio
            </button>
            <button 
              onClick={() => {
                onSelectCategory?.(null);
                onShowOffers?.();
              }} 
              className="hover:text-terracotta transition-colors cursor-pointer"
            >
              Ofertas
            </button>
            <button 
              onClick={() => onShowCatalogs?.()} 
              className="hover:text-terracotta transition-colors cursor-pointer"
            >
              Catálogos
            </button>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-4 text-gray-700">
            <div className="relative">
              <Heart 
                onClick={() => onShowFavorites?.()}
                className="w-6 h-6 cursor-pointer hover:text-terracotta transition-colors" 
              />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {favoritesCount}
                </span>
              )}
            </div>
            <User 
              onClick={() => onShowProfile?.()}
              className="w-6 h-6 cursor-pointer hover:text-terracotta transition-colors" 
            />
            <div className="relative">
              <ShoppingBag 
                onClick={() => onShowOrders?.()}
                className="w-6 h-6 cursor-pointer hover:text-terracotta transition-colors" 
              />
              {ordersCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-terracotta text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {ordersCount}
                </span>
              )}
            </div>
            <button 
              onClick={() => onShowWholesale?.()}
              className="hidden sm:flex items-center gap-2 bg-angels-pink text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-angels-pink/90 transition-all shadow-lg shadow-angels-pink/20"
            >
              Hazte mayorista <ChevronRight className="w-4 h-4" />
            </button>
            <Menu className="md:hidden w-6 h-6 cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)} />
          </div>
        </div>
      </div>

      {/* Mobile Nav / Action Bar */}
      <div className="bg-gray-50 py-2 px-4 sm:px-8 flex items-center gap-4 overflow-x-auto no-scrollbar border-b border-gray-100">
        <div className="flex items-center gap-6 text-xs sm:text-sm font-medium text-gray-500 shrink-0">
          <button 
            onClick={() => onShowHome?.()}
            className="hover:text-terracotta transition-colors font-bold text-gray-800"
          >
            Inicio
          </button>
          <button 
            onClick={() => onShowNewArrivals?.()}
            className="hover:text-terracotta transition-colors font-bold text-gray-800"
          >
            Novedades
          </button>
          <button 
            onClick={() => onShowMakeup?.()} 
            className="hover:text-terracotta transition-colors"
          >
            Maquillaje
          </button>
          <button 
            onClick={() => onShowSkinCare?.()} 
            className="hover:text-terracotta transition-colors"
          >
            Skin Care
          </button>
          <button 
            onClick={() => onShowAccessories?.()} 
            className="hover:text-terracotta transition-colors"
          >
            Accesorios
          </button>
          <button 
            onClick={() => onShowBrands?.()}
            className="hover:text-terracotta transition-colors"
          >
            Marcas
          </button>
        </div>
      </div>
    </nav>
  );
}
