import React from 'react';
import { ArrowLeft, CheckCircle2, ClipboardList, TrendingUp, Handshake, ShieldCheck, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';

interface WholesaleViewProps {
  onBack: () => void;
}

export default function WholesaleView({ onBack }: WholesaleViewProps) {
  const steps = [
    {
      icon: <ClipboardList className="w-8 h-8 text-terracotta" />,
      title: "1. Regístrate",
      desc: "Completa nuestro formulario de solicitud con tus datos básicos y de negocio."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-terracotta" />,
      title: "2. Validación",
      desc: "Nuestro equipo revisará tu información en menos de 24 horas hábiles."
    },
    {
      icon: <Handshake className="w-8 h-8 text-terracotta" />,
      title: "3. Acceso Exclusivo",
      desc: "Recibe tus credenciales para acceder a la plataforma mayorista con precios especiales."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-terracotta" />,
      title: "4. ¡Empieza a Vender!",
      desc: "Realiza tu primer pedido y haz crecer tu negocio con el respaldo de Angels."
    }
  ];

  const benefits = [
    "Descuentos de hasta el 50% sobre el precio al público.",
    "Acceso anticipado a nuevos lanzamientos y colecciones.",
    "Asesoría personalizada y material publicitario gratuito.",
    "Garantía de originalidad en todos nuestros productos.",
    "Envíos prioritarios a todo el país."
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-terracotta transition-colors font-bold mb-12"
        >
          <ArrowLeft className="w-5 h-5" /> Volver a la tienda
        </button>

        {/* Hero Section */}
        <div className="bg-footer rounded-3xl p-8 sm:p-16 relative overflow-hidden mb-16 shadow-2xl">
          <div className="relative z-10 text-white max-w-2xl">
            <h2 className="text-4xl sm:text-5xl font-display font-bold mb-6 italic">EMPRENDE CON ANGELS</h2>
            <p className="text-lg text-white/80 mb-8">
              Únete a nuestra red de más de 5.000 mayoristas en todo el país y transforma tu pasión por la belleza en un negocio rentable.
            </p>
            <button className="bg-terracotta text-white px-8 py-3 rounded-full font-bold hover:bg-terracotta/90 transition-all shadow-xl shadow-terracotta/20 flex items-center gap-2">
              Llenar formulario <CheckCircle2 className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 flex items-center justify-center">
            <span className="text-[200px]">💼</span>
          </div>
        </div>

        {/* Steps */}
        <div className="mb-20">
          <h3 className="text-3xl font-display font-bold text-gray-800 text-center mb-12 uppercase tracking-tight">Pasos para ser mayorista</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl product-card-shadow text-center border border-gray-100 hover:border-terracotta/20 transition-all"
              >
                <div className="w-16 h-16 bg-beige rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {step.icon}
                </div>
                <h4 className="font-bold text-gray-800 mb-4">{step.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Benefits & Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Benefits */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 product-card-shadow border border-gray-100">
            <h3 className="text-2xl font-display font-bold text-gray-800 mb-8 uppercase tracking-tight">Beneficios Exclusivos</h3>
            <ul className="space-y-6">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex gap-4">
                  <div className="shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <p className="text-gray-700 font-medium">{benefit}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">
            <div className="bg-terracotta text-white rounded-3xl p-8 sm:p-12 shadow-xl shadow-terracotta/30">
              <h3 className="text-2xl font-display font-bold mb-6 italic">¿Tienes dudas?</h3>
              <p className="mb-8 text-white/80">Escríbenos directamente y un asesor te atenderá personalmente.</p>
              <div className="space-y-4">
                <a href="#" className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-all border border-white/10">
                  <Mail className="w-6 h-6 text-white" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-white/60">Correo electrónico</p>
                    <p className="font-bold">mayorista@angels.cosmeticos</p>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl hover:bg-white/20 transition-all border border-white/10">
                  <Phone className="w-6 h-6 text-white" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-white/60">WhatsApp Mayoristas</p>
                    <p className="font-bold">+57 321 987 6543</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
