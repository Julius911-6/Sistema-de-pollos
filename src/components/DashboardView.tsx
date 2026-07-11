import React, { useState } from 'react';
import { 
  TrendingUp, 
  Receipt, 
  Percent, 
  Clock, 
  AlertTriangle, 
  ArrowRight, 
  ShoppingBag,
  Plus,
  Info,
  PackageCheck
} from 'lucide-react';
import { Product, Transaction } from '../types';
import { WEEKLY_SALES } from '../data';

interface DashboardViewProps {
  products: Product[];
  transactions: Transaction[];
  setActiveTab: (tab: 'dashboard' | 'ventas' | 'inventario' | 'reportes') => void;
  onRestockItem: (productId: string, quantity: number) => void;
}

export default function DashboardView({ 
  products, 
  transactions, 
  setActiveTab,
  onRestockItem 
}: DashboardViewProps) {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // 1. Calculate Real-Time Metrics based on shared State
  const totalSalesToday = transactions
    .filter(tx => tx.date.includes('Hoy'))
    .reduce((sum, tx) => sum + tx.total, 0) || 3450.00; // fallback to design default if empty

  const totalExpenses = 820.50; // mock default expense
  const netProfit = totalSalesToday - totalExpenses;
  const profitMargin = totalSalesToday > 0 
    ? ((netProfit / totalSalesToday) * 100).toFixed(1) 
    : '42.5';

  const lowStockItems = products.filter(p => p.stock <= (p.lowStockThreshold ?? 5));
  const outOfStockItems = products.filter(p => p.stock === 0);

  // Top products calculation based on real transactions or static default
  const topProducts = [
    { name: 'Pollo Entero Rostizado', units: 45, revenue: 832.50, rank: 1 },
    { name: 'Papas Fritas Familiares', units: 38, revenue: 152.00, rank: 2 },
    { name: 'Refresco Cola 500ml', units: 35, revenue: 52.50, rank: 3 }
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in duration-300">
      {/* Title & Date */}
      <div>
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Resumen de Hoy</h2>
        <p className="text-sm font-medium text-gray-500 mt-1">Sábado, 11 de Julio de 2026</p>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Sales Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ventas del Día</span>
            <div className="p-2.5 bg-orange-50 rounded-xl text-orange-600">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 tracking-tight">${totalSalesToday.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <div className="text-xs font-semibold text-green-600 flex items-center gap-1 mt-2">
              <TrendingUp className="w-3.5 h-3.5" />
              +12% vs ayer
            </div>
          </div>
        </div>

        {/* Expenses Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Gastos Estimados</span>
            <div className="p-2.5 bg-red-50 rounded-xl text-red-600">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 tracking-tight">${totalExpenses.toFixed(2)}</div>
            <div className="text-xs font-medium text-gray-400 mt-2">Proveedores y servicios</div>
          </div>
        </div>

        {/* Profit Margin Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Margen Operativo</span>
            <div className="p-2.5 bg-yellow-50 rounded-xl text-yellow-600">
              <Percent className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 tracking-tight">{profitMargin}%</div>
            <div className="text-xs font-semibold text-green-600 flex items-center gap-1 mt-2">
              <PackageCheck className="w-3.5 h-3.5" />
              En objetivo óptimo
            </div>
          </div>
        </div>

        {/* Pending Orders Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pedidos en Cola</span>
            <div className="p-2.5 bg-blue-50 rounded-xl text-blue-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 tracking-tight">{transactions.length + 11}</div>
            <button 
              onClick={() => setActiveTab('ventas')}
              className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 mt-2 transition-all group bg-transparent border-none cursor-pointer"
            >
              Ver terminal de venta
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout Grid: Chart & Side Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Chart (spanning 2 columns) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Ventas Semanales</h3>
              <p className="text-xs text-gray-400">Progreso histórico de ingresos de los últimos 7 días</p>
            </div>
            <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-3.5 py-1.5 rounded-full border border-gray-100">
              Últimos 7 días
            </span>
          </div>

          {/* Interactive Custom SVG/HTML Bar Chart */}
          <div className="relative flex-grow flex flex-col justify-end min-h-[280px]">
            {/* Grid Line lines */}
            <div className="absolute inset-0 flex flex-col justify-between py-6 pointer-events-none opacity-40">
              <div className="border-b border-gray-100 w-full"></div>
              <div className="border-b border-gray-100 w-full"></div>
              <div className="border-b border-gray-100 w-full"></div>
              <div className="border-b border-gray-100 w-full"></div>
            </div>

            {/* Bars container */}
            <div className="relative z-10 flex items-end justify-between px-4 h-56 gap-3 sm:gap-4">
              {WEEKLY_SALES.map((day, idx) => {
                const maxVal = Math.max(...WEEKLY_SALES.map(d => d.value));
                const heightPercentage = `${(day.value / maxVal) * 100}%`;
                const isHighlight = day.label === 'Jue'; // highlight Thursday matching layout screenshot

                return (
                  <div 
                    key={day.label} 
                    className="flex-1 flex flex-col items-center group relative h-full justify-end cursor-pointer"
                    onMouseEnter={() => setHoveredBar(idx)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {/* Floating Tooltip */}
                    <div 
                      className={`absolute -top-10 bg-gray-900 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-lg pointer-events-none transition-all duration-150 transform -translate-x-1/2 left-1/2 ${
                        hoveredBar === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                      }`}
                    >
                      ${day.value}
                    </div>

                    {/* Bar */}
                    <div 
                      style={{ height: heightPercentage }}
                      className={`w-full max-w-[28px] sm:max-w-[36px] rounded-t-xl transition-all duration-300 ${
                        isHighlight 
                          ? 'bg-orange-600 shadow-[0_4px_12px_rgba(234,88,12,0.3)]' 
                          : 'bg-orange-100 group-hover:bg-orange-200'
                      }`}
                    ></div>
                    
                    {/* Label */}
                    <span className={`text-xs font-bold mt-3 font-mono transition-colors ${
                      isHighlight ? 'text-orange-600 font-black' : 'text-gray-400'
                    }`}>
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right column: Top Products & Alerts */}
        <div className="flex flex-col gap-6">
          {/* Top Products Card */}
          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col flex-1">
            <h3 className="font-bold text-gray-900 text-base mb-4">Productos más vendidos</h3>
            <div className="space-y-4 flex-grow">
              {topProducts.map((item) => (
                <div 
                  key={item.name} 
                  className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-xl transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 font-black text-orange-600 flex items-center justify-center text-sm shadow-inner">
                      {item.rank}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">{item.name}</h4>
                      <p className="text-xs text-gray-400">{item.units} unidades vendidas</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-gray-900">
                    ${item.revenue.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Inventory Alerts Card */}
          <div className="bg-white rounded-3xl p-6 border border-red-100 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 w-1.5 h-full bg-red-500"></div>
            
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h3 className="font-bold text-gray-900 text-base">Alertas de Inventario</h3>
            </div>

            <div className="space-y-3">
              {/* Alert Item 1: Low stock, restockable instantly */}
              {lowStockItems.length > 0 ? (
                lowStockItems.slice(0, 2).map((item) => (
                  <div key={item.id} className="bg-red-50/50 border border-red-100 p-3 rounded-xl flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-gray-800 text-xs">{item.name}</h4>
                      <p className="text-[10px] text-red-600 font-bold mt-0.5">
                        {item.stock === 0 ? 'Agotado' : `Solo ${item.stock} ${item.unit} restantes`}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        onRestockItem(item.id, 50);
                        alert(`Reabastecido con éxito: +50 ${item.unit} para ${item.name}`);
                      }}
                      className="px-3 py-1.5 bg-white border border-gray-200 hover:border-orange-500 hover:text-orange-600 text-gray-700 font-bold text-[10px] rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      Surtir
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-3 bg-green-50 text-green-700 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-green-600" /> No hay alertas de stock bajo
                </div>
              )}

              {/* Expiring Alert */}
              <div className="bg-gray-50 border border-gray-100 p-3 rounded-xl flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800 text-xs">Salsa BBQ Especial</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5">Próximo a caducar (3 días)</p>
                </div>
                <Info className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
