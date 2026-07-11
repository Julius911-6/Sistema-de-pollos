import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardView from './components/DashboardView';
import VentasView from './components/VentasView';
import InventarioView from './components/InventarioView';
import ReportesView from './components/ReportesView';
import CheckoutModal from './components/CheckoutModal';
import AddProductModal from './components/AddProductModal';

import { Product, CartItem, InventoryLog, Transaction } from './types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_INVENTORY_LOGS, 
  INITIAL_TRANSACTIONS 
} from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ventas' | 'inventario' | 'reportes'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Reactive State Hookups (with LocalStorage synchronisation)
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('pr_products');
    return cached ? JSON.parse(cached) : INITIAL_PRODUCTS;
  });

  const [logs, setLogs] = useState<InventoryLog[]>(() => {
    const cached = localStorage.getItem('pr_logs');
    return cached ? JSON.parse(cached) : INITIAL_INVENTORY_LOGS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const cached = localStorage.getItem('pr_transactions');
    return cached ? JSON.parse(cached) : INITIAL_TRANSACTIONS;
  });

  const [cart, setCart] = useState<CartItem[]>([]);

  // Modals status
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  // Storing completed order info for Receipt ticket
  const [checkedOutCart, setCheckedOutCart] = useState<CartItem[]>([]);
  const [lastPaymentMethod, setLastPaymentMethod] = useState<'Efectivo' | 'Tarjeta' | 'QR'>('Efectivo');
  const [lastTicketNumber, setLastTicketNumber] = useState('00453');

  // Synchronise state changes with client cache
  useEffect(() => {
    localStorage.setItem('pr_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('pr_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('pr_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Clean filters when switching tabs
  useEffect(() => {
    setSearchQuery('');
  }, [activeTab]);

  // Triggering a Fresh sale
  const handleNewSale = () => {
    setCart([]);
    setSearchQuery('');
    setActiveTab('ventas');
  };

  // Restock action item
  const handleRestockItem = (productId: string, quantity: number) => {
    const updatedProducts = products.map((p) => {
      if (p.id === productId) {
        return { ...p, stock: p.stock + quantity };
      }
      return p;
    });
    setProducts(updatedProducts);

    const productName = products.find(p => p.id === productId)?.name || 'Producto';
    const newLog: InventoryLog = {
      id: `log-${Date.now()}`,
      type: 'Recepción',
      productName: productName,
      details: 'Surtido rápido desde panel administrativo',
      quantity: `+${quantity} un`,
      date: 'Hoy, justo ahora'
    };
    setLogs([newLog, ...logs]);
  };

  // Adding custom catalog product
  const handleAddProduct = (newProductData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...newProductData,
      id: `prod-${Date.now()}`
    };
    setProducts([newProduct, ...products]);

    // Add entry log
    const newLog: InventoryLog = {
      id: `log-${Date.now()}`,
      type: 'Recepción',
      productName: newProduct.name,
      details: `Producto nuevo registrado - Stock inicial de ${newProduct.stock} ${newProduct.unit}`,
      quantity: `+${newProduct.stock} ${newProduct.unit}`,
      date: 'Hoy, justo ahora'
    };
    setLogs([newLog, ...logs]);
  };

  // Checkout submission
  const handleCheckout = (paymentMethod: 'Efectivo' | 'Tarjeta' | 'QR') => {
    if (cart.length === 0) return;

    // Check inventory stock one last time before checkout
    for (const item of cart) {
      if (item.quantity > item.product.stock) {
        alert(`Error: El stock para "${item.product.name}" ha cambiado y solo quedan ${item.product.stock} unidades en almacén.`);
        return;
      }
    }

    // Subtract stock
    const updatedProducts = products.map((p) => {
      const cartMatch = cart.find(item => item.product.id === p.id);
      if (cartMatch) {
        return { ...p, stock: Math.max(0, p.stock - cartMatch.quantity) };
      }
      return p;
    });
    setProducts(updatedProducts);

    // Calculate invoice financials
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const tax = subtotal * 0.16;
    const total = subtotal + tax;
    const ticketNum = (transactions.length + 453).toString().padStart(5, '0');

    // Create a transaction
    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      ticketNumber: ticketNum,
      date: 'Hoy, justo ahora',
      items: cart.map(item => ({
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price
      })),
      subtotal,
      tax,
      total,
      paymentMethod
    };
    setTransactions([newTx, ...transactions]);

    // Create automatic raw material logs when selling cooked chicken (e.g. using Pollo Entero Crudo)
    const cookedItems = cart.filter(item => item.product.category === 'Pollo');
    if (cookedItems.length > 0) {
      cookedItems.forEach((cooked) => {
        // Decrease Pollo Entero Crudo (prod-7) by raw ratio (e.g. 1 crudo per cooked whole, 0.5 per half)
        const ratio = cooked.product.name.includes('Entero') ? 1 : cooked.product.name.includes('1/2') ? 0.5 : 0.25;
        const totalRawNeeded = Math.ceil(cooked.quantity * ratio);
        
        // Subtract Pollo Crudo (prod-7)
        setProducts(currentProds => currentProds.map(p => {
          if (p.id === 'prod-7') {
            return { ...p, stock: Math.max(0, p.stock - totalRawNeeded) };
          }
          return p;
        }));

        // Log input consumption
        const newRawLog: InventoryLog = {
          id: `raw-log-${Date.now()}-${cooked.product.id}`,
          type: 'Merma',
          productName: 'Pollo Entero Crudo',
          details: `Consumo automático por venta de ${cooked.quantity} x ${cooked.product.name}`,
          quantity: `-${totalRawNeeded} un`,
          date: 'Hoy, justo ahora'
        };
        setLogs(currentLogs => [newRawLog, ...currentLogs]);
      });
    }

    // Set variables to trigger the receipt modal
    setCheckedOutCart(cart);
    setLastPaymentMethod(paymentMethod);
    setLastTicketNumber(ticketNum);
    
    // Open receipt modal and reset cart
    setIsCheckoutModalOpen(true);
    setCart([]);
  };

  // Conditional viewport rendering based on current activeTab
  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView 
            products={products} 
            transactions={transactions} 
            setActiveTab={setActiveTab}
            onRestockItem={handleRestockItem}
          />
        );
      case 'ventas':
        return (
          <VentasView 
            products={products} 
            cart={cart} 
            setCart={setCart} 
            searchQuery={searchQuery}
            onCheckout={handleCheckout}
          />
        );
      case 'inventario':
        return (
          <InventarioView 
            products={products}
            setProducts={setProducts}
            logs={logs}
            setLogs={setLogs}
            searchQuery={searchQuery}
            onOpenAddModal={() => setIsAddModalOpen(true)}
            onRestockItem={handleRestockItem}
          />
        );
      case 'reportes':
        return <ReportesView />;
      default:
        return (
          <DashboardView 
            products={products} 
            transactions={transactions} 
            setActiveTab={setActiveTab}
            onRestockItem={handleRestockItem}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex antialiased">
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onNewSale={handleNewSale} 
      />

      {/* Main Panel Area */}
      <div className="flex-grow flex flex-col pl-[260px] min-h-screen">
        {/* Top Header Controls Bar */}
        <Header 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
          activeTab={activeTab}
          products={products}
        />

        {/* View Port Panel */}
        <main className="flex-grow p-8 bg-[#F8F9FF] overflow-y-auto">
          {renderView()}
        </main>
      </div>

      {/* Overlays / Modals */}
      <AddProductModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAddProduct={handleAddProduct}
      />

      <CheckoutModal 
        isOpen={isCheckoutModalOpen} 
        onClose={() => setIsCheckoutModalOpen(false)}
        cart={checkedOutCart}
        paymentMethod={lastPaymentMethod}
        ticketNumber={lastTicketNumber}
      />
    </div>
  );
}
