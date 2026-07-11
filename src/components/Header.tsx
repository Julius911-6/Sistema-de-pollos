import React, { useState } from 'react';
import { Search, Bell, HelpCircle, User, Info, ChevronDown, CheckCircle } from 'lucide-react';
import { Product } from '../types';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeTab: string;
  products: Product[];
}

export default function Header({ searchQuery, setSearchQuery, activeTab, products }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  // Filter low-stock products to show as alert notifications
  const lowStockItems = products.filter(
    (p) => p.stock <= (p.lowStockThreshold ?? 5)
  );

  const getPlaceholder = () => {
    switch (activeTab) {
      case 'ventas':
        return 'Buscar productos para vender...';
      case 'inventario':
        return 'Buscar productos en inventario...';
      case 'reportes':
        return 'Buscar reportes, transacciones...';
      default:
        return 'Buscar...';
    }
  };

  return (
    <header className="sticky top-0 right-0 left-0 bg-white border-b border-gray-100 h-20 px-8 flex justify-between items-center z-40">
      {/* Left Search Bar */}
      <div className="flex-grow max-w-md">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={getPlaceholder()}
            className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-full text-sm font-medium text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Right Action Icons */}
      <div className="flex items-center gap-4">
        {/* Help Icon */}
        <div className="relative">
          <button
            onClick={() => setShowHelp(!showHelp)}
            className="p-2 text-gray-500 hover:text-orange-500 hover:bg-gray-50 rounded-full transition-colors cursor-pointer"
            title="Ayuda"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {showHelp && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 rounded-2xl shadow-xl p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <h4 className="font-bold text-gray-900 text-sm mb-2 flex items-center gap-1.5 text-orange-600">
                <Info className="w-4 h-4" /> Guía Rápida POS
              </h4>
              <ul className="text-xs text-gray-600 space-y-2 list-disc pl-4 leading-relaxed">
                <li><strong>Dashboard:</strong> Visualiza ingresos diarios, ventas semanales e informes de stock.</li>
                <li><strong>Ventas:</strong> Selecciona productos en la parrilla, ajusta cantidades, escoge método de pago y haz clic en <em>Cobrar</em>.</li>
                <li><strong>Inventario:</strong> Añade nuevos productos, edita stock y genera órdenes automáticas de compra.</li>
                <li><strong>Reportes:</strong> Analiza gráficos interactivos de ingresos y desglose de gastos.</li>
              </ul>
              <button
                onClick={() => setShowHelp(false)}
                className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs py-2 rounded-xl transition-all cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          )}
        </div>

        {/* Notifications Icon with Badge */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
            className="p-2 text-gray-500 hover:text-orange-500 hover:bg-gray-50 rounded-full transition-colors relative cursor-pointer"
            title="Notificaciones"
          >
            <Bell className="w-5 h-5" />
            {lowStockItems.length > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                <span className="font-bold text-xs text-gray-700">Notificaciones de Stock</span>
                <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded-full">
                  {lowStockItems.length} Alertas
                </span>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
                {lowStockItems.length > 0 ? (
                  lowStockItems.map((item) => (
                    <div key={item.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                      <div className="flex gap-2">
                        <span className="w-2 h-2 mt-1.5 rounded-full bg-red-500 shrink-0"></span>
                        <div>
                          <p className="text-xs font-semibold text-gray-800">{item.name}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5">
                            Stock crítico: <span className="font-bold text-red-600">{item.stock} {item.unit}</span> restantes.
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-6 text-center">
                    <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
                    <p className="text-xs font-medium text-gray-500">Todo el inventario está al día</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-full border border-gray-50 transition-all cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden shadow-sm bg-orange-100 flex items-center justify-center border border-gray-100">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuYINJ4bOtrXHyGo_NBjevSu4pBkgo-hZwKyrkxD0jWGabaNNhCptWTbhhRaKxiinc0efV8xU7GLXbwmmq7TXuLGQvf991BluPlbE9AvSyX67LsbaX5nVNcLd_YMuNAIIfCvL4Ca-QxcrDgWemXGXz_DLkZ4TeBeNaiHHNioIMMVPMCIOHvDXxBxLLb6c7QsU6PlP6GuFal-hHFuQiqdlhIpl7JnohhJZD2e8PSpIl_CcURh7yOO7S5O9z72gXlZuaTMsFIR0anHA"
                alt="Avatar de Usuario"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback in case of network issues
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <span className="text-xs font-semibold text-gray-700 hidden sm:block">Admin</span>
            <ChevronDown className="w-4 h-4 text-gray-400 hidden sm:block" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-3 w-72 bg-white border border-gray-100 rounded-2xl shadow-xl p-5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="flex gap-3 items-center mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-orange-500 shadow-sm bg-orange-100">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuYINJ4bOtrXHyGo_NBjevSu4pBkgo-hZwKyrkxD0jWGabaNNhCptWTbhhRaKxiinc0efV8xU7GLXbwmmq7TXuLGQvf991BluPlbE9AvSyX67LsbaX5nVNcLd_YMuNAIIfCvL4Ca-QxcrDgWemXGXz_DLkZ4TeBeNaiHHNioIMMVPMCIOHvDXxBxLLb6c7QsU6PlP6GuFal-hHFuQiqdlhIpl7JnohhJZD2e8PSpIl_CcURh7yOO7S5O9z72gXlZuaTMsFIR0anHA"
                    alt="Avatar de Usuario"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Julius POS</h4>
                  <p className="text-[11px] text-gray-400 truncate">julius611issks@gmail.com</p>
                </div>
              </div>
              <div className="border-t border-gray-50 pt-3 text-xs text-gray-500 space-y-2">
                <div className="flex justify-between">
                  <span>Rol:</span>
                  <span className="font-bold text-gray-800">Administrador General</span>
                </div>
                <div className="flex justify-between">
                  <span>Sucursal:</span>
                  <span className="font-bold text-gray-800">Centro Histórico</span>
                </div>
                <div className="flex justify-between">
                  <span>Estado POS:</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Conectado
                  </span>
                </div>
              </div>
              <button
                onClick={() => setShowProfileMenu(false)}
                className="mt-4 w-full bg-orange-50 hover:bg-orange-100 text-orange-600 font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer"
              >
                Ver Mi Perfil
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
