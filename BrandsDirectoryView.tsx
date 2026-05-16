import React from 'react';
import { ArrowLeft, Package, Calendar, ChevronRight } from 'lucide-react';
import { MOCK_ORDERS } from '../constants';
import { motion } from 'motion/react';

interface OrdersViewProps {
  onBack: () => void;
}

export default function OrdersView({ onBack }: OrdersViewProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-terracotta transition-colors font-bold"
          >
            <ArrowLeft className="w-5 h-5" /> Volver a la tienda
          </button>
          <div className="text-right">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-gray-800 uppercase tracking-tight">Mis Pedidos</h2>
            <p className="text-terracotta font-medium">Historial de compras</p>
          </div>
        </div>

        <div className="space-y-6">
          {MOCK_ORDERS.map((order, idx) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100"
            >
              {/* Top Order Info */}
              <div className="bg-gray-50/50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-100">
                <div className="flex items-center gap-6">
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">ID Pedido</p>
                    <p className="font-bold text-gray-800 font-mono">#{order.id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Fecha</p>
                      <p className="text-sm font-medium text-gray-800">{order.date}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-4 py-1 rounded-full text-xs font-bold ${
                    order.status === 'Entregado' ? 'bg-green-100 text-green-700' :
                    order.status === 'En camino' ? 'bg-blue-100 text-blue-700' :
                    order.status === 'Procesando' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {order.status}
                  </span>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Total</p>
                    <p className="font-bold text-terracotta">${order.total.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div className="p-6">
                <div className="space-y-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-gray-800 truncate">{item.name}</h4>
                        <p className="text-xs text-gray-500">Cantidad: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-gray-800">${item.price.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="px-6 py-4 bg-gray-50/30 flex justify-end gap-3">
                <button className="text-xs font-bold text-gray-500 hover:text-terracotta py-2 px-4 transition-colors">
                  Solicitar soporte
                </button>
                <button className="bg-white border border-gray-200 text-gray-700 text-xs font-bold py-2 px-6 rounded-full hover:bg-gray-50 transition-all flex items-center gap-2">
                  <Package className="w-4 h-4" /> Ver detalle <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
