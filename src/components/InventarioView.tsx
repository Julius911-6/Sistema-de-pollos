import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  MoreVertical, 
  Beer, 
  Beef, 
  Package, 
  Boxes, 
  Settings, 
  Truck,
  Trash2,
  CheckCircle,
  PlusCircle,
  ShieldAlert
} from 'lucide-react';
import { Product, InventoryLog } from '../types';

interface InventarioViewProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  logs: InventoryLog[];
  setLogs: React.Dispatch<React.SetStateAction<InventoryLog[]>>;
  searchQuery: string;
  onOpenAddModal: () => void;
  onRestockItem: (productId: string, quantity: number) => void;
}

export default function InventarioView({ 
  products, 
  setProducts, 
  logs, 
  setLogs, 
  searchQuery, 
  onOpenAddModal,
  onRestockItem
}: InventarioViewProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('Todas');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const itemsPerPage = 5;

  const lowStockItems = products.filter(
    (p) => p.stock <= (p.lowStockThreshold ?? 5) && p.stock > 0
  );
  const outOfStockItems = products.filter((p) => p.stock === 0);

  // Map product categories for table icons
  const getProductIcon = (category: string) => {
    switch (category) {
      case 'Pollo':
        return <Beef className="w-4 h-4 text-orange-600" />;
      case 'Bebida':
        return <Beer className="w-4 h-4 text-blue-600" />;
      case 'Combo':
        return <Boxes className="w-4 h-4 text-purple-600" />;
      default:
        return <Package className="w-4 h-4 text-gray-500" />;
    }
  };

  // Get status details (Label and CSS Classes)
  const getStatusDetails = (product: Product) => {
    if (product.stock === 0) {
      return { label: 'Agotado', classes: 'bg-red-50 text-red-700 border-red-100' };
    }
    if (product.stock <= (product.lowStockThreshold ?? 5)) {
      return { label: 'Bajo', classes: 'bg-yellow-50 text-yellow-700 border-yellow-100' };
    }
    return { label: 'En stock', classes: 'bg-emerald-50 text-emerald-700 border-emerald-100' };
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    // Search match
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Category match
    const matchesCategory = categoryFilter === 'Todas' || product.category === categoryFilter;

    // Status match
    const status = getStatusDetails(product).label;
    const matchesStatus = statusFilter === 'Todos' || status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Pagination bounds
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  // Quick actions: delete product
  const handleDeleteProduct = (productId: string) => {
    if (confirm('¿Está seguro de que desea eliminar este producto del catálogo?')) {
      const prodName = products.find(p => p.id === productId)?.name || 'Producto';
      setProducts(products.filter((p) => p.id !== productId));
      
      // Log deletion
      const newLog: InventoryLog = {
        id: `log-${Date.now()}`,
        type: 'Merma',
        productName: prodName,
        details: 'Eliminado del catálogo general',
        quantity: 'N/A',
        date: 'Hoy, justo ahora'
      };
      setLogs([newLog, ...logs]);
      setActiveMenuId(null);
    }
  };

  // Auto restock order (Generar Orden de Compra)
  const handleAutoPurchaseOrder = () => {
    const lowStockItems = products.filter(
      (p) => p.stock <= (p.lowStockThreshold ?? 5)
    );

    if (lowStockItems.length === 0) {
      alert('Todo el inventario está en niveles óptimos. No se requiere orden de compra.');
      return;
    }

    if (confirm(`¿Desea generar una Orden de Compra automática para surtir ${lowStockItems.length} productos con inventario crítico?`)) {
      // Restock all low stock items by +50 units
      const updatedProducts = products.map((p) => {
        if (p.stock <= (p.lowStockThreshold ?? 5)) {
          return { ...p, stock: p.stock + 50 };
        }
        return p;
      });
      setProducts(updatedProducts);

      // Log receipt
      const newLog: InventoryLog = {
        id: `log-${Date.now()}`,
        type: 'Recepción',
        productName: 'Surtido Automático',
        details: `Reabastecimiento de ${lowStockItems.length} artículos`,
        quantity: '+50 c/u',
        date: 'Hoy, justo ahora'
      };
      setLogs([newLog, ...logs]);
      alert('¡Orden de Compra generada y surtida con éxito! Se añadieron +50 unidades a cada artículo crítico.');
    }
  };

  return (
    <div className="flex-grow flex flex-col xl:flex-row gap-6 animate-in fade-in duration-300">
      
      {/* LEFT: Table & Controls (Spans 8 cols) */}
      <div className="flex-grow flex flex-col gap-6">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 shrink-0">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Gestión de Inventario</h2>
            <p className="text-sm font-medium text-gray-500 mt-1">Monitorea, audita y administra los niveles de stock.</p>
          </div>
          <button
            onClick={onOpenAddModal}
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm px-5 py-3 rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition-all active:scale-[0.98] sm:self-center"
          >
            <PlusCircle className="w-5 h-5" />
            Agregar Producto
          </button>
        </div>

        {/* Filter & Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm gap-3 shrink-0 text-xs font-bold text-gray-400 uppercase tracking-wider">
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Category dropdown */}
            <div className="flex items-center gap-2 border border-gray-100 rounded-xl p-1 bg-gray-50/50">
              <span className="pl-2.5 text-[10px]">Categoría:</span>
              <select
                value={categoryFilter}
                onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
                className="bg-transparent border-none text-xs font-bold text-gray-700 focus:ring-0 py-1.5 pr-8 pl-1 cursor-pointer"
              >
                <option value="Todas">Todas</option>
                <option value="Pollo">Pollo</option>
                <option value="Bebida">Bebida</option>
                <option value="Insumo">Insumo</option>
                <option value="Combo">Combo</option>
                <option value="Extras">Extras</option>
              </select>
            </div>

            {/* Status dropdown */}
            <div className="flex items-center gap-2 border border-gray-100 rounded-xl p-1 bg-gray-50/50">
              <span className="pl-2.5 text-[10px]">Estado:</span>
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                className="bg-transparent border-none text-xs font-bold text-gray-700 focus:ring-0 py-1.5 pr-8 pl-1 cursor-pointer"
              >
                <option value="Todos">Todos</option>
                <option value="En stock">En stock</option>
                <option value="Bajo">Bajo Stock</option>
                <option value="Agotado">Agotado</option>
              </select>
            </div>
          </div>

          {/* Export Action */}
          <button 
            onClick={() => alert('Exportando reporte del inventario actual en formato CSV...')}
            className="p-2 bg-transparent text-gray-500 hover:text-orange-600 rounded-lg transition-colors flex items-center gap-1 cursor-pointer hover:bg-gray-50 self-start sm:self-auto border-none"
          >
            <Download className="w-4.5 h-4.5" />
            <span className="text-xs font-bold">Exportar</span>
          </button>
        </div>

        {/* Inventory Data Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 flex flex-col flex-grow overflow-hidden min-h-[400px]">
          <div className="flex-grow overflow-x-auto">
            <table className="w-full text-left border-collapse">
              
              <thead className="bg-gray-50/50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <tr>
                  <th className="py-4.5 px-6">Producto</th>
                  <th className="py-4.5 px-6">Categoría</th>
                  <th className="py-4.5 px-6 text-right">Stock Actual</th>
                  <th className="py-4.5 px-6 text-right">Costo Unit.</th>
                  <th className="py-4.5 px-6 text-right">Pto. Venta</th>
                  <th className="py-4.5 px-6 text-center">Estado</th>
                  <th className="py-4.5 px-6 w-12"></th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {paginatedProducts.length > 0 ? (
                  paginatedProducts.map((product) => {
                    const status = getStatusDetails(product);
                    const isSellable = product.price > 0;

                    return (
                      <tr 
                        key={product.id}
                        className={`hover:bg-gray-50/30 transition-colors group ${
                          product.stock === 0 ? 'bg-red-50/10' : ''
                        }`}
                      >
                        {/* Name Column */}
                        <td className="py-4 px-6 font-bold text-gray-800 text-sm flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-100/30 flex items-center justify-center shrink-0">
                            {getProductIcon(product.category)}
                          </div>
                          <span className="truncate max-w-[180px]">{product.name}</span>
                        </td>

                        {/* Category Column */}
                        <td className="py-4 px-6 text-xs text-gray-500 font-semibold">{product.category}</td>

                        {/* Stock Column */}
                        <td className="py-4 px-6 font-mono font-bold text-gray-800 text-right">
                          {product.stock} {product.unit}
                        </td>

                        {/* Cost Column */}
                        <td className="py-4 px-6 font-mono text-gray-400 font-medium text-right">
                          ${product.cost.toFixed(2)}{product.unit !== 'un' ? `/${product.unit}` : ''}
                        </td>

                        {/* Sell Price Column */}
                        <td className="py-4 px-6 font-mono font-bold text-gray-800 text-right">
                          {isSellable ? `$${product.price.toFixed(2)}` : '—'}
                        </td>

                        {/* Status Column */}
                        <td className="py-4 px-6 text-center">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black border uppercase tracking-wider ${status.classes}`}>
                            {status.label}
                          </span>
                        </td>

                        {/* Row Actions Menu */}
                        <td className="py-4 px-6 relative">
                          <div className="flex items-center justify-end">
                            <button
                              onClick={() => setActiveMenuId(activeMenuId === product.id ? null : product.id)}
                              className="text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                              <MoreVertical className="w-5 h-5" />
                            </button>

                            {/* Dropdown overlay */}
                            {activeMenuId === product.id && (
                              <div className="absolute right-6 top-10 w-44 bg-white border border-gray-100 rounded-xl shadow-xl py-1.5 z-40 text-left">
                                <button
                                  onClick={() => {
                                    onRestockItem(product.id, 25);
                                    setActiveMenuId(null);
                                    alert(`Añadidas +25 unidades de stock a: ${product.name}`);
                                  }}
                                  className="w-full text-left px-4 py-2 hover:bg-gray-50 text-xs font-semibold text-gray-700 flex items-center gap-2 cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" /> Surtir +25
                                </button>
                                <button
                                  onClick={() => handleDeleteProduct(product.id)}
                                  className="w-full text-left px-4 py-2 hover:bg-red-50 text-xs font-semibold text-red-600 flex items-center gap-2 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" /> Eliminar
                                </button>
                              </div>
                            )}
                          </div>
                        </td>

                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-gray-400">
                      <Boxes className="w-12 h-12 text-gray-200 mx-auto mb-3 animate-pulse" />
                      <p className="text-xs font-semibold">No se encontraron productos con los filtros seleccionados</p>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

          {/* Table Footer / Pagination */}
          <div className="mt-auto p-4 border-t border-gray-50 flex items-center justify-between bg-gray-50/50 shrink-0">
            <span className="text-xs text-gray-400 font-semibold">
              Mostrando {startIndex + 1} - {Math.min(startIndex + itemsPerPage, totalItems)} de {totalItems} productos
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg border border-gray-100 hover:bg-white text-gray-400 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>
              <span className="text-xs font-bold text-gray-700 px-3">
                Página {currentPage} de {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg border border-gray-100 hover:bg-white text-gray-400 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT: Recent logs & purchase orders (Spans 4 cols) */}
      <aside className="w-full xl:w-[350px] shrink-0 flex flex-col gap-6">
        
        {/* Recent entries log */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 flex flex-col max-h-[350px] overflow-hidden">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-50 shrink-0">
            <h3 className="font-bold text-gray-900 text-sm">Entradas Recientes</h3>
            <span className="text-[10px] bg-orange-50 text-orange-600 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Historial
            </span>
          </div>

          <div className="flex-grow overflow-y-auto space-y-4 pr-1">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 text-xs">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-inner ${
                  log.type === 'Recepción' 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : log.type === 'Ajuste' 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'bg-red-50 text-red-600'
                }`}>
                  {log.type === 'Recepción' ? (
                    <Truck className="w-4 h-4" />
                  ) : (
                    <Settings className="w-4 h-4" />
                  )}
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-gray-800 leading-snug truncate">{log.productName}</p>
                    <span className="font-mono font-bold text-emerald-600 text-[11px] ml-1 shrink-0">{log.quantity}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-0.5 truncate">{log.details}</p>
                  <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-wider">{log.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attention low stock warning card */}
        <div className="bg-orange-500 rounded-3xl shadow-lg p-6 text-white border border-orange-600 relative overflow-hidden flex flex-col justify-between shrink-0">
          <div className="absolute -right-6 -top-6 opacity-10 pointer-events-none">
            <ShieldAlert className="w-36 h-36 rotate-12" />
          </div>

          <div className="relative z-10">
            <h3 className="font-black text-white text-lg leading-tight mb-2">Atención Requerida</h3>
            <p className="text-xs text-orange-50 leading-relaxed mb-6">
              Tienes <strong className="font-black underline">{lowStockItems.length}</strong> productos con stock crítico y <strong className="font-black underline">{outOfStockItems.length}</strong> agotados. Se recomienda reponer inventario.
            </p>
          </div>

          <button
            onClick={handleAutoPurchaseOrder}
            className="w-full bg-white hover:bg-orange-50 text-orange-600 font-bold text-xs py-3.5 rounded-xl transition-all shadow-md active:scale-[0.98] cursor-pointer relative z-10 uppercase tracking-wider"
          >
            Generar Orden de Compra
          </button>
        </div>

      </aside>

    </div>
  );
}
