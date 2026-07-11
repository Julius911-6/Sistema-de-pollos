import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Boxes, 
  BarChart3, 
  Settings, 
  LogOut, 
  Plus, 
  Utensils 
} from 'lucide-react';

interface SidebarProps {
  activeTab: 'dashboard' | 'ventas' | 'inventario' | 'reportes';
  setActiveTab: (tab: 'dashboard' | 'ventas' | 'inventario' | 'reportes') => void;
  onNewSale: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onNewSale }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ventas', label: 'Ventas', icon: ShoppingBag },
    { id: 'inventario', label: 'Inventario', icon: Boxes },
    { id: 'reportes', label: 'Reportes', icon: BarChart3 },
  ] as const;

  return (
    <nav className="fixed left-0 top-0 h-full w-[260px] bg-white border-r border-gray-100 flex flex-col p-6 z-50 transition-all">
      {/* Brand Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shadow-sm">
          <Utensils className="w-5 h-5" />
        </div>
        <div>
          <h1 className="font-bold text-gray-900 text-lg tracking-tight leading-tight">Pollo & Refrescos</h1>
          <p className="text-xs font-semibold text-gray-400 tracking-wider uppercase mt-0.5">Sistema Contable</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex flex-col gap-1.5 flex-grow">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-150 text-left font-medium text-sm ${
                isActive
                  ? 'bg-orange-500 text-white font-bold shadow-md shadow-orange-500/20'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Action CTA */}
      <button
        onClick={onNewSale}
        className="w-full bg-orange-600 hover:bg-orange-700 active:scale-[0.98] text-white font-semibold text-sm py-3.5 rounded-xl transition-all shadow-md shadow-orange-600/10 flex items-center justify-center gap-2 mb-6 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Nueva Venta
      </button>

      {/* Footer Navigation */}
      <div className="flex flex-col gap-1 border-t border-gray-100 pt-4">
        <button
          onClick={() => alert('Configuración: Esta es una característica de la versión de producción.')}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all text-left text-sm font-medium"
        >
          <Settings className="w-5 h-5 text-gray-400" />
          Configuración
        </button>
        <button
          onClick={() => {
            if (confirm('¿Está seguro de que desea cerrar la sesión actual?')) {
              alert('Sesión cerrada con éxito.');
            }
          }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all text-left text-sm font-medium"
        >
          <LogOut className="w-5 h-5 text-red-400" />
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
}
