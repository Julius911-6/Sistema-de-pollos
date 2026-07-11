import React, { useState } from 'react';
import { X, PlusCircle, ShoppingBag, Coins, DollarSign, ShieldAlert } from 'lucide-react';
import { Product } from '../types';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (product: Omit<Product, 'id'>) => void;
}

export default function AddProductModal({ isOpen, onClose, onAddProduct }: AddProductModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Pollo' | 'Bebida' | 'Insumo' | 'Combo' | 'Extras'>('Pollo');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [cost, setCost] = useState('');
  const [stock, setStock] = useState('');
  const [unit, setUnit] = useState('un');
  const [imageUrl, setImageUrl] = useState('');
  const [lowStockThreshold, setLowStockThreshold] = useState('10');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Por favor ingrese un nombre para el producto.');
      return;
    }

    const priceNum = parseFloat(price) || 0;
    const costNum = parseFloat(cost) || 0;
    const stockNum = parseInt(stock) || 0;
    const thresholdNum = parseInt(lowStockThreshold) || 5;

    onAddProduct({
      name,
      category,
      description,
      price: priceNum,
      cost: costNum,
      stock: stockNum,
      unit,
      imageUrl: imageUrl.trim() || undefined,
      lowStockThreshold: thresholdNum
    });

    // Reset Form
    setName('');
    setDescription('');
    setPrice('');
    setCost('');
    setStock('');
    setUnit('un');
    setImageUrl('');
    setLowStockThreshold('10');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Agregar Producto</h3>
              <p className="text-[11px] text-gray-500 font-semibold">Registra un nuevo artículo en el catálogo e inventario</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-gray-100 hover:bg-gray-200 p-1.5 rounded-full text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 flex-grow text-xs font-semibold text-gray-500">
          
          {/* Product Name */}
          <div className="space-y-1.5">
            <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Nombre del Producto</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Pollo Asado BBQ Familiar"
              className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 px-4 font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            />
          </div>

          {/* Category & Unit */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Categoría</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2.5 px-4 font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 cursor-pointer"
              >
                <option value="Pollo">Pollo</option>
                <option value="Bebida">Bebida</option>
                <option value="Combo">Combo</option>
                <option value="Extras">Extras</option>
                <option value="Insumo">Insumo (Uso Interno)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Unidad de Medida</label>
              <input
                type="text"
                required
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="un, kg, lt, caja..."
                className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 px-4 font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Descripción</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Acompañamiento, porciones, ingredientes, etc..."
              rows={2}
              className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 px-4 font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
            />
          </div>

          {/* Cost, Margin & Price */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Costo Unitario ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  step="0.01"
                  required
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 pl-8 pr-4 font-mono font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Precio de Venta ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  step="0.01"
                  required={category !== 'Insumo'}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder={category === 'Insumo' ? 'N/A' : '0.00'}
                  disabled={category === 'Insumo'}
                  className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 pl-8 pr-4 font-mono font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all disabled:opacity-40"
                />
              </div>
            </div>
          </div>

          {/* Stock & Low Stock Threshold */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Stock Inicial</label>
              <input
                type="number"
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="0"
                className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 px-4 font-mono font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-yellow-500" /> Umbral Crítico
              </label>
              <input
                type="number"
                required
                value={lowStockThreshold}
                onChange={(e) => setLowStockThreshold(e.target.value)}
                placeholder="5"
                className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 px-4 font-mono font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              />
            </div>
          </div>

          {/* Image URL Link */}
          <div className="space-y-1.5">
            <label className="block text-[11px] text-gray-400 font-bold uppercase tracking-wider">Enlace de Imagen (URL)</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.unsplash.com/... (opcional)"
              className="w-full bg-gray-50 border border-gray-100 focus:bg-white rounded-xl py-2.5 px-4 font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            />
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-gray-50 flex justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-600 font-bold transition-all cursor-pointer text-sm"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all shadow-md cursor-pointer text-sm"
            >
              Guardar Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
