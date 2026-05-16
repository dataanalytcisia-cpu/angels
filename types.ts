import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-footer text-white pt-16 pb-8 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Brand & Social */}
        <div>
          <h2 className="text-5xl font-cursive text-white mb-6">Angels</h2>
          <div className="flex gap-4 mb-8">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-terracotta transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-terracotta transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-terracotta transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-terracotta transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <div className="w-8 h-8 bg-white/10 rounded flex items-center justify-center">🇨🇴</div>
            <span>Industria y Comercio</span>
          </div>
        </div>

        {/* Info */}
        <div>
          <h4 className="text-lg font-bold mb-6">Información</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Términos y condiciones</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Políticas de privacidad</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Manual de atención para PQRs</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Políticas mayoristas</a></li>
          </ul>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-lg font-bold mb-6">Enlaces de interés</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Quiénes somos</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Nuestras tiendas</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Trabaja con nosotros</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Preguntas frecuentes</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h4 className="text-lg font-bold mb-6">Atención al cliente</h4>
          <div className="text-gray-400 text-sm space-y-4">
            <p>Horario:</p>
            <p>Lunes a viernes de 7:30 a.m. a 5:00 p.m.</p>
            <p>Sábados de 8:00 a.m. a 12:30 p.m.</p>
            <p>No tenemos atención los días festivos</p>
          </div>
          
          <div className="mt-8 flex gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" alt="Mastercard" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 text-center text-xs text-gray-500">
        <p>© 2026 Angels Shop. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
