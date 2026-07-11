import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  TrendingUpDown,
  Download, 
  Calendar, 
  DollarSign, 
  Store, 
  UtensilsCrossed, 
  Users, 
  Home,
  CheckCircle,
  HelpCircle,
  PiggyBank
} from 'lucide-react';
import { WEEKLY_SALES, WEEKLY_EXPENSES } from '../data';

export default function ReportesView() {
  const [activeRange, setActiveRange] = useState<'Hoy' | 'Semana' | 'Mes' | 'Personalizado'>('Mes');
  const [hoveredWeek, setHoveredWeek] = useState<number | null>(null);

  // Financial summary data matching screenshots
  const metrics = {
    ingresos: {
      total: 24500.00,
      percentage: '+12.5%',
      isPositive: true
    },
    gastos: {
      total: 14230.50,
      percentage: '+3.2%',
      isPositive: false
    },
    utilidad: {
      total: 10269.50,
      margin: '41.9%'
    }
  };

  const weekLabels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'];
  // Comparative revenues vs expenses heights
  const weekData = [
    { label: 'Sem 1', ingresos: 5800, gastos: 3200 },
    { label: 'Sem 2', ingresos: 6500, gastos: 3800 },
    { label: 'Sem 3', ingresos: 5200, gastos: 3100 },
    { label: 'Sem 4', ingresos: 7000, gastos: 4130 }
  ];

  // Expenses categories
  const expensesBreakdown = [
    { 
      name: 'Alquiler y Servicios', 
      amount: 5200, 
      percentage: 36, 
      icon: Home,
      color: 'bg-indigo-600',
      trackColor: 'bg-indigo-100'
    },
    { 
      name: 'Insumos (Pollo, Refrescos)', 
      amount: 6400, 
      percentage: 45, 
      icon: UtensilsCrossed,
      color: 'bg-orange-600',
      trackColor: 'bg-orange-100'
    },
    { 
      name: 'Nómina de Personal', 
      amount: 2630, 
      percentage: 19, 
      icon: Users,
      color: 'bg-yellow-600',
      trackColor: 'bg-yellow-100'
    }
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in duration-300">
      
      {/* Top Header Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Reporte Financiero</h2>
          <p className="text-sm font-medium text-gray-500 mt-1">Resumen contable de rendimiento, márgenes y gastos operativos.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-gray-400 uppercase tracking-wider">
          {/* Quick Date Range Selector */}
          <div className="inline-flex bg-white border border-gray-100 rounded-xl p-1 shadow-sm">
            {(['Hoy', 'Semana', 'Mes', 'Personalizado'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setActiveRange(range)}
                className={`px-3.5 py-2 rounded-lg transition-all duration-150 text-xs font-bold cursor-pointer ${
                  activeRange === range
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          {/* Export Action CTA */}
          <button
            onClick={() => alert('Generando exportación de estados financieros PDF / Excel...')}
            className="flex items-center gap-2 bg-white border border-gray-100 text-orange-600 px-4 py-3.5 rounded-xl hover:border-orange-500 hover:text-orange-700 transition-all shadow-sm active:scale-[0.98] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Exportar Reporte
          </button>
        </div>
      </div>

      {/* Main Metrics Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Revenues */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ingresos Totales</span>
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 tracking-tight">
              ${metrics.ingresos.total.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-black text-emerald-700 bg-emerald-50 w-max px-2.5 py-1 rounded-lg mt-3">
              <TrendingUp className="w-3.5 h-3.5" />
              {metrics.ingresos.percentage} vs mes anterior
            </div>
          </div>
        </div>

        {/* Total Expenses */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Gastos Totales</span>
            <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
              <TrendingDown className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 tracking-tight">
              ${metrics.gastos.total.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-black text-red-700 bg-red-50 w-max px-2.5 py-1 rounded-lg mt-3">
              <TrendingUpDown className="w-3.5 h-3.5" />
              {metrics.gastos.percentage} vs mes anterior
            </div>
          </div>
        </div>

        {/* Net Profit utility banner */}
        <div className="bg-orange-600 text-white rounded-3xl p-6 shadow-lg shadow-orange-600/10 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -right-4 -top-4 opacity-10 pointer-events-none">
            <PiggyBank className="w-32 h-32" />
          </div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <span className="text-xs font-bold text-orange-200 uppercase tracking-wider">Utilidad Neta</span>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
              <CheckCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="relative z-10">
            <div className="text-3xl font-bold tracking-tight">
              ${metrics.utilidad.total.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </div>
            <p className="text-xs font-bold text-orange-100 mt-3">
              Margen de beneficio: <span className="underline decoration-wavy">{metrics.utilidad.margin}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Charts & Breakdown Details Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Comparative Bar Chart: Revenues vs Expenses */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col min-h-[350px]">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
            <h3 className="font-bold text-gray-900 text-lg">Ingresos vs. Gastos</h3>
            <div className="flex items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-indigo-600"></span>
                <span>Ingresos</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-orange-400"></span>
                <span>Gastos</span>
              </div>
            </div>
          </div>

          {/* Sizable custom comparative bar columns */}
          <div className="relative flex-grow flex flex-col justify-end min-h-[200px]">
            {/* Horizontal Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between py-4 pointer-events-none opacity-40">
              <div className="border-b border-gray-100 w-full"></div>
              <div className="border-b border-gray-100 w-full"></div>
              <div className="border-b border-gray-100 w-full"></div>
              <div className="border-b border-gray-100 w-full"></div>
            </div>

            {/* Bars container */}
            <div className="relative z-10 flex items-end justify-between px-6 h-48 gap-4 sm:gap-6">
              {weekData.map((week, idx) => {
                const maxVal = Math.max(...weekData.map(w => Math.max(w.ingresos, w.gastos)));
                const ingHeight = `${(week.ingresos / maxVal) * 100}%`;
                const gasHeight = `${(week.gastos / maxVal) * 100}%`;

                return (
                  <div 
                    key={week.label}
                    className="flex-1 flex flex-col items-center group relative h-full justify-end"
                    onMouseEnter={() => setHoveredWeek(idx)}
                    onMouseLeave={() => setHoveredWeek(null)}
                  >
                    {/* Floating Tooltip details */}
                    <div 
                      className={`absolute -top-12 bg-gray-900 text-white text-[10px] font-bold p-2.5 rounded-xl shadow-xl pointer-events-none transition-all duration-150 transform -translate-x-1/2 left-1/2 min-w-[120px] text-center space-y-0.5 z-20 ${
                        hoveredWeek === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                      }`}
                    >
                      <p className="text-gray-400 text-[8px] font-black uppercase tracking-wider">{week.label}</p>
                      <p className="text-indigo-400">Ingresos: ${week.ingresos}</p>
                      <p className="text-orange-400">Gastos: ${week.gastos}</p>
                    </div>

                    {/* Comparative Dual Columns */}
                    <div className="flex items-end gap-1.5 w-full justify-center">
                      <div 
                        style={{ height: ingHeight }}
                        className="w-4 sm:w-6 bg-indigo-600 rounded-t-lg shadow-sm hover:opacity-90 transition-all duration-300"
                      ></div>
                      <div 
                        style={{ height: gasHeight }}
                        className="w-4 sm:w-6 bg-orange-400 rounded-t-lg shadow-sm hover:opacity-90 transition-all duration-300"
                      ></div>
                    </div>

                    {/* Label */}
                    <span className="text-xs font-bold mt-3 text-gray-400 uppercase tracking-wider font-mono">
                      {week.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Operating Expenses Progress Indicators */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col">
          <h3 className="font-bold text-gray-900 text-lg mb-6">Gastos Operativos</h3>
          
          <div className="flex-grow flex flex-col gap-6 justify-center">
            {expensesBreakdown.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.name} className="space-y-2 text-xs font-semibold text-gray-400">
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span className="text-gray-700 flex items-center gap-2">
                      <Icon className="w-4.5 h-4.5 text-gray-400" />
                      {item.name}
                    </span>
                    <span className="font-mono text-gray-800">
                      ${item.amount.toLocaleString('es-ES')}
                    </span>
                  </div>

                  {/* Meter Track */}
                  <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden shadow-inner">
                    <div 
                      className={`${item.color} h-2.5 rounded-full transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>

                  {/* Percentage label */}
                  <div className="text-[10px] text-gray-400 font-bold text-right">
                    {item.percentage}% del total de gastos
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
