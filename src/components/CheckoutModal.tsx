import React, { useState, useEffect } from 'react';
import { Check, Printer, X, Coins, CreditCard, ChevronRight, QrCode } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  paymentMethod: 'Efectivo' | 'Tarjeta' | 'QR';
  ticketNumber: string;
}

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  cart, 
  paymentMethod,
  ticketNumber 
}: CheckoutModalProps) {
  const [cashReceived, setCashReceived] = useState<string>('');
  const [changeDue, setChangeDue] = useState<number>(0);

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.16;
  const total = subtotal + tax;

  // Recalculate change due if cash received changes
  useEffect(() => {
    const cash = parseFloat(cashReceived);
    if (!isNaN(cash) && cash >= total) {
      setChangeDue(cash - total);
    } else {
      setChangeDue(0);
    }
  }, [cashReceived, total]);

  if (!isOpen) return null;

  // Preset quick cash buttons for easy cashiering
  const quickCashPresets = [
    Math.ceil(total),
    Math.ceil(total / 10) * 10,
    Math.ceil(total / 50) * 50,
    100,
    200,
    500
  ].filter((val, index, self) => val >= total && self.indexOf(val) === index).slice(0, 4);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl flex flex-col md:flex-row overflow-hidden relative border border-gray-100 max-h-[90vh]">
        
        {/* LEFT PANEL: Cash calculator / confirmation */}
        <div className="flex-1 p-6 flex flex-col justify-between bg-gray-50/50">
          <div>
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-4">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>
            <h3 className="text-xl font-black text-gray-900 leading-tight">¡Cobro Exitoso!</h3>
            <p className="text-xs text-gray-500 mt-1">Registrado en Ticket #{ticketNumber}</p>

            {/* If paid with cash, show immediate change calculator */}
            {paymentMethod === 'Efectivo' && (
              <div className="mt-6 space-y-4">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Monto Recibido
                </label>
                
                {/* Cash Input */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-lg text-gray-400">$</span>
                  <input
                    type="number"
                    value={cashReceived}
                    onChange={(e) => setCashReceived(e.target.value)}
                    placeholder={total.toFixed(2)}
                    className="w-full bg-white border border-gray-100 rounded-2xl py-3 pl-8 pr-4 font-mono font-bold text-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 shadow-sm"
                  />
                </div>

                {/* Quick Cash Presets */}
                <div className="grid grid-cols-2 gap-2">
                  {quickCashPresets.map((val) => (
                    <button
                      key={val}
                      onClick={() => setCashReceived(val.toString())}
                      className="py-2.5 bg-white border border-gray-100 hover:border-orange-500 hover:text-orange-600 text-xs font-bold rounded-xl text-gray-600 transition-all cursor-pointer shadow-sm active:scale-95"
                    >
                      ${val}
                    </button>
                  ))}
                </div>

                {/* Change Due Display */}
                {parseFloat(cashReceived) >= total && (
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl animate-in zoom-in-95 duration-150">
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Cambio a Entregar</span>
                    <div className="text-2xl font-mono font-black text-emerald-700 mt-0.5">
                      ${changeDue.toFixed(2)}
                    </div>
                  </div>
                )}
              </div>
            )}

            {paymentMethod === 'Tarjeta' && (
              <div className="mt-8 p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-center gap-3 animate-in zoom-in-95 duration-150">
                <CreditCard className="w-6 h-6 text-orange-600" />
                <div>
                  <span className="text-xs font-bold text-orange-800">Transacción Aprobada</span>
                  <p className="text-[10px] text-orange-600 mt-0.5">Pago procesado vía Terminal bancaria.</p>
                </div>
              </div>
            )}

            {paymentMethod === 'QR' && (
              <div className="mt-6 space-y-4 animate-in zoom-in-95 duration-150">
                <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Código QR de Pago
                </span>
                <div className="bg-white border border-gray-100 rounded-3xl p-5 flex flex-col items-center justify-center gap-3 shadow-inner relative overflow-hidden">
                  {/* Decorative QR Code box with scan target corner vectors */}
                  <div className="relative w-36 h-36 bg-gray-50 border border-gray-100 rounded-2xl flex items-center justify-center p-3 shadow-sm">
                    <QrCode className="w-full h-full text-gray-800" />
                    
                    {/* QR scanner corners decoration */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-orange-500"></div>
                    <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-orange-500"></div>
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-orange-500"></div>
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-orange-500"></div>
                  </div>

                  <div className="text-center">
                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Pago QR Vinculado
                    </span>
                    <p className="text-[10px] text-gray-400 mt-1">Escaneado y aprobado con éxito</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="mt-8 w-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            Nueva Orden
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* RIGHT PANEL: Stylized printed paper ticket */}
        <div className="w-full md:w-[220px] bg-white border-t md:border-t-0 md:border-l border-gray-100 p-6 flex flex-col justify-between max-h-[400px] md:max-h-none overflow-y-auto shrink-0 relative">
          
          {/* Paper cut jagged top/bottom style using dashed lines */}
          <div className="border-t-4 border-dashed border-gray-200 pt-4">
            <div className="text-center">
              <span className="text-[10px] font-black text-orange-600 uppercase tracking-wider">Pollo & Refrescos</span>
              <p className="text-[8px] text-gray-400 mt-0.5">CENTRO HISTÓRICO S.A.</p>
              <p className="text-[8px] text-gray-400">TICKET CONTABLE: #{ticketNumber}</p>
            </div>

            {/* Ticket Metadata */}
            <div className="border-b border-dashed border-gray-200 py-3 my-3 text-[9px] text-gray-500 space-y-0.5">
              <div className="flex justify-between">
                <span>Fecha:</span>
                <span>11/07/2026 11:09</span>
              </div>
              <div className="flex justify-between">
                <span>Cajero:</span>
                <span>Julius POS</span>
              </div>
              <div className="flex justify-between">
                <span>Pago:</span>
                <span className="font-bold text-gray-700">{paymentMethod}</span>
              </div>
            </div>

            {/* Ticket Items */}
            <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="text-[9px] text-gray-600">
                  <div className="flex justify-between font-bold">
                    <span>{item.product.name}</span>
                    <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                  <div className="text-gray-400 text-[8px]">
                    {item.quantity} x ${item.product.price.toFixed(2)} c/u
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="border-t border-dashed border-gray-200 pt-3 mt-3 text-[9px] text-gray-500 space-y-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>IVA (16%):</span>
                <span className="font-mono">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-gray-800 border-t border-dotted border-gray-200 pt-2 mt-1">
                <span>TOTAL PAID:</span>
                <span className="font-mono text-orange-600">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Jagged paper bottom and action */}
          <div className="border-b-4 border-dashed border-gray-200 pb-4 mt-6">
            <button
              onClick={() => alert('Imprimiendo recibo...')}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 text-[10px] font-bold py-2 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-all active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir Ticket
            </button>
          </div>
        </div>

        {/* Floating Absolute Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-100 hover:bg-gray-200 p-1.5 rounded-full text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
