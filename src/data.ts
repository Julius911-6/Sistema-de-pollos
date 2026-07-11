import { Product, InventoryLog, Transaction, ExpenseItem } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  // POS Sellable Items
  {
    id: 'prod-1',
    name: 'Pollo Entero Rostizado',
    category: 'Pollo',
    description: 'Acompañado de salsas y tortillas.',
    price: 18.50,
    cost: 8.50,
    stock: 24,
    unit: 'un',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBavhiLSCGoEUFWoC1rx0ysYkO86Ww361gqOI3cZOa-DnGipzEIE-OlOmP34SASSR0JNI4q5xUxw2wdMe6c0kpZcisVDtHkFM9LZ4BsAtGQGBOuLLFCgAR8jOMTXUltrwcK77wLvAj0YG1Zz-h5mKURtcFhCv6AD4A_O5YTZ3DdBt5v2OuMM7se_6zz_dyv8ePlFdTbu7Db2s7lHb6lrj7KwRTwfHHVEA2jTlnE3zwhwx-Vwg3BtrL0Y0LAexJE032o3xlm1XgIBxc',
    lowStockThreshold: 5
  },
  {
    id: 'prod-2',
    name: '1/2 Pollo',
    category: 'Pollo',
    description: 'Ideal para 2 personas.',
    price: 9.50,
    cost: 4.25,
    stock: 18,
    unit: 'un',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvKHdqcohzLbKbJHQM49X4afH_DAHu0bAAqUm7DO6CRkc9RXRHT1-0LT-aNyZS1ZnPmEi5kE4Jj8g7Lra80OLlUtYMtdUtWFYLSc4W-unuZN2IzTz4Sab7bZ6tasgMJ5AgBBnd6jybcUj3lS0UQQCBA1YtjdzPWWllTkKdQiBsAhf6EIufLXiuX4PNZfn_94AT0usb9I66tY7z76Ogt8XimVYhwTezSFFi-kewH5pSYYpctfK0x2PeBYm1aXrYqH-mFHPoVPTE9zk',
    lowStockThreshold: 5
  },
  {
    id: 'prod-3',
    name: '1/4 de Pollo',
    category: 'Pollo',
    description: 'Porción individual perfecta.',
    price: 5.50,
    cost: 2.50,
    stock: 30,
    unit: 'un',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKnBxvUc5gZDEHh6DBscrqO3jJ2njxVvXrZ34QH11t23RnenaqdABFx5yrCEKIaYIbxxv82_M2uougkQJIGX1Ud_5m0O0lBafLI4hPh3B1f2fSVe91ejAwpCmtfPpqlpilyFXFn1bZ8w4qpRR79ISMao7uYqkjqRI_T8R7fJYR7fS0xjDlBLrMJsPdpLQKrMBiUgyhxGkbNo9J1NP3O-yOfSovnSsv1IJV3sU2EzqdWlJTYj99lNoSdcD7Ws2XTYUqaDikKuYW3Ro',
    lowStockThreshold: 10
  },
  {
    id: 'prod-4',
    name: 'Refresco Cola 500ml',
    category: 'Bebida',
    description: 'Bebida carbonatada fría.',
    price: 1.50,
    cost: 0.60,
    stock: 45,
    unit: 'un',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAx8q5IjMS0rd2EM3TfZAc4Ng0PaiZj9v-LIzGe4PxVRjRfcDWq8EKPSsV3Xk3-CzP_pMwGJL045GoQRxZcKtqwYyHppjOGyijJCI94MJzY_UMFEOYT4bbY2vZnN-7Re17JZWuFqVe1gnov-k6YqGkG6qfpdlPYic8fQm431parenSvWghvd33j7vtbD67HdKwq8Gq3sPIZLiNkwAkdxhXgKzRk8b-unrVcaeQIlAl438gXe5umxnc1qGHmFImv3EHIXJ9OuG1auE',
    lowStockThreshold: 15
  },
  {
    id: 'prod-5',
    name: 'Refresco Naranja',
    category: 'Bebida',
    description: 'Sabor intenso, 500ml.',
    price: 1.50,
    cost: 0.60,
    stock: 40,
    unit: 'un',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1hZB7bHgjJPU84j4_V6uYt8y15DaLOWvaQx6S83lFgDxhkd97elWZXHGrrwh79ZyOSbbx9F7WNe-sJ8H1UkOzE_sQEbu8IUGxDUtd_TLvfS2ZIWJnVxsaWH5bOnTaskuhyyL3lWm1Q3dhm8zTwibyLwOQaUzBlXb8fnu1e8s27fv2lTrweC4daHAbHCRQFUD3WnDsFMsKPl23wRY9dlCy-tbQXCq8euibwB5OoVwVYzdZI0Ge4oSZ_kETCZKxKUmkq5HCrmf84yM',
    lowStockThreshold: 15
  },
  {
    id: 'prod-6',
    name: 'Papas Fritas Familiares',
    category: 'Extras',
    description: 'Porción grande para compartir.',
    price: 4.00,
    cost: 1.20,
    stock: 3, // Low Inventory state matching screenshot (Bajo Inventario 3)
    unit: 'un',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWcjPU0dh_mHTfN_QUHJgHE8xbskvxaYXbR_y_5d1xWRbgt5-4hSTqZUFfyg5-57q4RPbZtYNExf1l0Ir9kTdfydr94YV_ZJdTMPwlbehxlIBtB_YdPtfxzxNnkJduLImSjA1cUf1d7iOCtsiq7rIYIOcwuWGBnD_1xLaoOs8uIGWe3F5ZWvnBf-fwfCkbQ45Lw3b5MZ3OqsaFQc0ih72VqIHefb7NaRULqoZZDOKUIhMhCpO5C8BM1chJCVUkli9XFiCNFpDE0ig',
    lowStockThreshold: 5
  },
  // Insumos/Raw materials seen in the Inventory screen table
  {
    id: 'prod-7',
    name: 'Pollo Entero Crudo',
    category: 'Pollo',
    description: 'Insumo primario de pollo crudo para hornear.',
    price: 8.00,
    cost: 4.50,
    stock: 145,
    unit: 'un',
    lowStockThreshold: 20
  },
  {
    id: 'prod-8',
    name: 'Coca Cola 2L',
    category: 'Bebida',
    description: 'Presentación de 2 litros familiar.',
    price: 2.50,
    cost: 1.80,
    stock: 12,
    unit: 'un',
    lowStockThreshold: 15
  },
  {
    id: 'prod-9',
    name: 'Empaques Cartón',
    category: 'Insumo',
    description: 'Cajas de empaque para llevar.',
    price: 0,
    cost: 0.15,
    stock: 0, // Out of Stock matching screenshot (Agotado)
    unit: 'un',
    lowStockThreshold: 50
  },
  {
    id: 'prod-10',
    name: 'Agua Mineral 500ml',
    category: 'Bebida',
    description: 'Agua mineral purificada y gasificada.',
    price: 1.00,
    cost: 0.50,
    stock: 85,
    unit: 'un',
    lowStockThreshold: 20
  },
  {
    id: 'prod-11',
    name: 'Papas Fritas Congeladas',
    category: 'Insumo',
    description: 'Insumo congelado para preparar papas fritas.',
    price: 0,
    cost: 2.10,
    stock: 45,
    unit: 'kg',
    lowStockThreshold: 10
  }
];

export const INITIAL_INVENTORY_LOGS: InventoryLog[] = [
  {
    id: 'log-1',
    type: 'Recepción',
    productName: 'Pollo Fresco',
    details: 'Proveedor: Avícola San Juan',
    quantity: '+100 un',
    date: 'Hoy, 08:30 AM'
  },
  {
    id: 'log-2',
    type: 'Ajuste',
    productName: 'Papas Fritas Congeladas',
    details: 'Ajuste por control físico',
    quantity: '+20 kg',
    date: 'Ayer, 16:45 PM'
  },
  {
    id: 'log-3',
    type: 'Recepción',
    productName: 'Bebidas',
    details: 'Proveedor: Distribuidora Central',
    quantity: '+50 un',
    date: '12 Oct, 09:15 AM'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    ticketNumber: '00452',
    date: 'Hoy, 10:45 AM',
    items: [
      { productName: 'Pollo Entero Rostizado', quantity: 2, price: 18.50 },
      { productName: 'Papas Fritas Familiares', quantity: 1, price: 4.00 },
      { productName: 'Refresco Cola 500ml', quantity: 3, price: 1.50 }
    ],
    subtotal: 45.50,
    tax: 7.28,
    total: 52.78,
    paymentMethod: 'Tarjeta'
  },
  {
    id: 'tx-2',
    ticketNumber: '00451',
    date: 'Hoy, 10:15 AM',
    items: [
      { productName: '1/2 Pollo', quantity: 1, price: 9.50 },
      { productName: 'Refresco Cola 500ml', quantity: 1, price: 1.50 }
    ],
    subtotal: 11.00,
    tax: 1.76,
    total: 12.76,
    paymentMethod: 'Efectivo'
  },
  {
    id: 'tx-3',
    ticketNumber: '00450',
    date: 'Ayer, 08:30 PM',
    items: [
      { productName: 'Pollo Entero Rostizado', quantity: 3, price: 18.50 }
    ],
    subtotal: 55.50,
    tax: 8.88,
    total: 64.38,
    paymentMethod: 'Tarjeta'
  }
];

export const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: 'exp-1',
    name: 'Alquiler Local Octubre',
    category: 'Alquiler y Servicios',
    amount: 5200.00,
    date: '2026-07-01'
  },
  {
    id: 'exp-2',
    name: 'Compra de Insumo Pollo y Verduras',
    category: 'Insumos',
    amount: 6400.00,
    date: '2026-07-03'
  },
  {
    id: 'exp-3',
    name: 'Pago Nómina Empleados',
    category: 'Nómina',
    amount: 2630.00,
    date: '2026-07-05'
  }
];

// Historical metrics for reports
export const WEEKLY_SALES = [
  { label: 'Lun', value: 2100 },
  { label: 'Mar', value: 2800 },
  { label: 'Mie', value: 2400 },
  { label: 'Jue', value: 4200 },
  { label: 'Vie', value: 3500 },
  { label: 'Sab', value: 4800 },
  { label: 'Dom', value: 3100 }
];

export const WEEKLY_EXPENSES = [
  { label: 'Lun', value: 1200 },
  { label: 'Mar', value: 1400 },
  { label: 'Mie', value: 1100 },
  { label: 'Jue', value: 2400 },
  { label: 'Vie', value: 1800 },
  { label: 'Sab', value: 2600 },
  { label: 'Dom', value: 1500 }
];
