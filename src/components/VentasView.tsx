import React, { useState } from 'react';
import { 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Coins, 
  ShoppingCart,
  CheckCircle,
  QrCode
} from 'lucide-react';
import { Product, CartItem } from '../types';

interface VentasViewProps {
  products: Product[];
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  searchQuery: string;
  onCheckout: (paymentMethod: 'Efectivo' | 'Tarjeta' | 'QR') => void;
}

export default function VentasView({ 
  products, 
  cart, 
  setCart, 
  searchQuery,
  onCheckout 
}: VentasViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [paymentMethod, setPaymentMethod] = useState<'Efectivo' | 'Tarjeta' | 'QR'>('Efectivo');

  // Categories list
  const categories = ['Todos', 'Pollos', 'Bebidas', 'Combos', 'Extras'];

  // Match categories in data.ts to POS display categories (e.g. 'Pollo' -> 'Pollos', 'Bebida' -> 'Bebidas')
  const mapCategory = (cat: string) => {
    if (cat === 'Pollo') return 'Pollos';
    if (cat === 'Bebida') return 'Bebidas';
    if (cat === 'Combo') return 'Combos';
    if (cat === 'Extras' || cat === 'Insumo') return 'Extras';
    return cat;
  };

  // Only display sellable products (items that have a price > 0, e.g. not raw materials like Pollo Crudo)
  const sellableProducts = products.filter(p => p.price > 0);

  // Filter products by category and search query
  const filteredProducts = sellableProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'Todos' || mapCategory(product.category) === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Add to cart helper
  const handleAddToCart = (product: Product) => {
    const existingIndex = cart.findIndex(item => item.product.id === product.id);
    
    if (existingIndex >= 0) {
      const updatedCart = [...cart];
      const newQty = updatedCart[existingIndex].quantity + 1;
      
      // Check stock limit
      if (newQty > product.stock) {
        alert(`No hay suficiente inventario disponible. Stock actual: ${product.stock}`);
        return;
      }
      
      updatedCart[existingIndex].quantity = newQty;
      setCart(updatedCart);
    } else {
      if (product.stock < 1) {
        alert('Este producto se encuentra agotado.');
        return;
      }
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  // Decrease / Remove from cart helper
  const handleDecreaseQuantity = (productId: string) => {
    const existingIndex = cart.findIndex(item => item.product.id === productId);
    if (existingIndex < 0) return;

    const updatedCart = [...cart];
    const newQty = updatedCart[existingIndex].quantity - 1;

    if (newQty <= 0) {
      updatedCart.splice(existingIndex, 1);
    } else {
      updatedCart[existingIndex].quantity = newQty;
    }
    setCart(updatedCart);
  };

  // Clear cart
  const handleClearCart = () => {
    if (cart.length === 0) return;
    if (confirm('¿Está seguro de que desea vaciar el carrito actual?')) {
      setCart([]);
    }
  };

  // Summary math
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.16; // 16% Tax matching screenshots
  const total = subtotal + tax;

  return (
    <div className="flex-grow flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)] animate-in fade-in duration-300">
      
      {/* LEFT: Products Section */}
      <section className="flex-grow flex flex-col gap-6 overflow-hidden">
        {/* Horizontal Category Chips */}
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-thin shrink-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all duration-150 cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-orange-600 border-orange-600 text-white shadow-md'
                  : 'bg-white border-gray-100 hover:bg-gray-50 text-gray-700 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid Area (Scrollable) */}
        <div className="flex-grow overflow-y-auto pr-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 pb-6">
              {filteredProducts.map((product) => {
                const cartItem = cart.find(item => item.product.id === product.id);
                const quantityInCart = cartItem ? cartItem.quantity : 0;
                const isLowStock = product.stock <= (product.lowStockThreshold ?? 5);

                return (
                  <div 
                    key={product.id}
                    className={`bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 border overflow-hidden flex flex-col select-none ${
                      quantityInCart > 0 
                        ? 'border-orange-500 ring-1 ring-orange-500 bg-orange-50/10' 
                        : 'border-gray-100'
                    }`}
                  >
                    {/* Image Box */}
                    <div className="h-32 bg-gray-50 relative overflow-hidden">
                      {isLowStock && (
                        <div className="absolute top-3 right-3 bg-red-600 text-white px-2.5 py-1 rounded-lg text-[10px] font-black z-10 shadow-md uppercase tracking-wider animate-pulse">
                          Bajo Inventario ({product.stock})
                        </div>
                      )}
                      {product.imageUrl ? (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-orange-100 text-orange-600">
                          <ShoppingCart className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-4 flex flex-col flex-grow">
                      <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1 truncate">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-400 line-clamp-2 flex-grow mb-4 leading-relaxed">
                        {product.description}
                      </p>

                      <div className="flex justify-between items-center mt-auto pt-2 border-t border-gray-50">
                        <span className="font-mono text-base font-bold text-orange-600">
                          ${product.price.toFixed(2)}
                        </span>

                        {/* Numeric increment/decrement buttons if in cart */}
                        {quantityInCart > 0 ? (
                          <div className="flex items-center gap-3 bg-orange-100 rounded-full px-2 py-1 shadow-sm border border-orange-200">
                            <button 
                              onClick={() => handleDecreaseQuantity(product.id)}
                              className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-orange-600 hover:bg-orange-50 active:scale-95 shadow-sm cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5 font-bold" />
                            </button>
                            <span className="font-mono text-xs font-black text-orange-700 w-4 text-center">
                              {quantityInCart}
                            </span>
                            <button 
                              onClick={() => handleAddToCart(product)}
                              className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-orange-600 hover:bg-orange-50 active:scale-95 shadow-sm cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5 font-bold" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="w-8 h-8 bg-orange-50 hover:bg-orange-600 text-orange-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer shadow-sm active:scale-95"
                          >
                            <Plus className="w-4 h-4 font-bold" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-12 text-center bg-white rounded-3xl border border-gray-100 shadow-sm">
              <ShoppingCart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-sm font-semibold text-gray-500">No se encontraron productos que coincidan con la búsqueda</p>
            </div>
          )}
        </div>
      </section>

      {/* RIGHT: Cart Sidebar Section */}
      <aside className="w-full lg:w-[380px] bg-white rounded-3xl shadow-lg border border-gray-100 flex flex-col h-full overflow-hidden shrink-0">
        
        {/* Cart Header */}
        <div className="p-5 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
          <div>
            <h2 className="font-bold text-gray-900 text-base">Orden Actual</h2>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">Ticket #00453</p>
          </div>
          <button 
            onClick={handleClearCart}
            disabled={cart.length === 0}
            className="text-red-500 hover:bg-red-50 hover:text-red-600 p-2 rounded-xl transition-all disabled:opacity-35 disabled:hover:bg-transparent cursor-pointer flex items-center justify-center"
            title="Vaciar Carrito"
          >
            <Trash2 className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Scrollable Cart items list */}
        <div className="flex-grow overflow-y-auto p-4 space-y-3 bg-gray-50/20">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div 
                key={item.product.id}
                className="flex gap-3 p-3 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-gray-200 transition-colors"
              >
                {/* Thumbnail Image */}
                <div className="w-14 h-14 rounded-xl bg-orange-50 overflow-hidden shrink-0 shadow-inner">
                  {item.product.imageUrl ? (
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-orange-600">
                      <ShoppingCart className="w-5 h-5" />
                    </div>
                  )}
                </div>

                {/* Info & Quantity controls */}
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-gray-800 text-xs leading-snug truncate max-w-[150px]">
                      {item.product.name}
                    </h4>
                    <span className="font-mono text-xs font-bold text-gray-900">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-2.5">
                    {/* Plus/minus controls */}
                    <div className="flex items-center gap-2.5 bg-gray-100 rounded-full px-2 py-0.5 border border-gray-100">
                      <button 
                        onClick={() => handleDecreaseQuantity(item.product.id)}
                        className="text-gray-500 hover:text-orange-600 active:scale-90 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-[11px] font-black text-gray-700 w-3 text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => handleAddToCart(item.product)}
                        className="text-gray-500 hover:text-orange-600 active:scale-90 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-[10px] font-bold text-gray-400">
                      ${item.product.price.toFixed(2)} c/u
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <ShoppingCart className="w-12 h-12 text-gray-300 mb-2" />
              <p className="text-xs font-semibold text-gray-400">El carrito está vacío</p>
              <p className="text-[10px] text-gray-400 mt-1">Selecciona productos a la izquierda para armar la orden.</p>
            </div>
          )}
        </div>

        {/* Checkout Summaries Box */}
        <div className="p-5 border-t border-gray-100 space-y-4 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.02)] shrink-0">
          
          {/* Subtotals */}
          <div className="space-y-1.5 text-xs font-semibold text-gray-500">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-mono text-gray-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Impuestos (16%)</span>
              <span className="font-mono text-gray-800">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center border-t border-dashed border-gray-100 pt-3 mt-1.5">
              <span className="text-base font-bold text-gray-900">Total</span>
              <span className="font-mono text-xl font-bold text-orange-600">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* Payment Methods selector */}
          <div className="grid grid-cols-3 gap-2 mt-1">
            <button
              onClick={() => setPaymentMethod('Efectivo')}
              className={`py-3.5 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                paymentMethod === 'Efectivo'
                  ? 'bg-orange-50 border-orange-500 text-orange-700 shadow-sm'
                  : 'bg-white hover:bg-gray-50 border-gray-100 text-gray-500'
              }`}
            >
              <Coins className="w-4 h-4" />
              Efectivo
            </button>
            <button
              onClick={() => setPaymentMethod('Tarjeta')}
              className={`py-3.5 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                paymentMethod === 'Tarjeta'
                  ? 'bg-orange-50 border-orange-500 text-orange-700 shadow-sm'
                  : 'bg-white hover:bg-gray-50 border-gray-100 text-gray-500'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              Tarjeta
            </button>
            <button
              onClick={() => setPaymentMethod('QR')}
              className={`py-3.5 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                paymentMethod === 'QR'
                  ? 'bg-orange-50 border-orange-500 text-orange-700 shadow-sm'
                  : 'bg-white hover:bg-gray-50 border-gray-100 text-gray-500'
              }`}
            >
              <QrCode className="w-4 h-4" />
              Pago QR
            </button>
          </div>

          {/* Primary Action Button */}
          <button
            onClick={() => onCheckout(paymentMethod)}
            disabled={cart.length === 0}
            className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-100 disabled:text-gray-400 text-white font-bold text-sm py-4 rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex justify-center items-center gap-2 cursor-pointer"
          >
            <CheckCircle className="w-4 h-4" />
            Cobrar ${total.toFixed(2)}
          </button>
        </div>
      </aside>
    </div>
  );
}
