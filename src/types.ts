export interface Product {
  id: string;
  name: string;
  category: 'Pollo' | 'Bebida' | 'Insumo' | 'Combo' | 'Extras';
  description: string;
  price: number;
  cost: number;
  stock: number;
  unit: string;
  imageUrl?: string;
  lowStockThreshold?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface InventoryLog {
  id: string;
  type: 'Recepción' | 'Ajuste' | 'Merma';
  productName: string;
  details: string;
  quantity: string;
  date: string;
}

export interface Transaction {
  id: string;
  ticketNumber: string;
  date: string;
  items: {
    productName: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: 'Efectivo' | 'Tarjeta' | 'QR';
}

export interface ExpenseItem {
  id: string;
  name: string;
  category: 'Alquiler y Servicios' | 'Insumos' | 'Nómina' | 'Otros';
  amount: number;
  date: string;
}
