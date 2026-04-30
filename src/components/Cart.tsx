import React, { useState } from 'react';
import { Plus, Minus, Trash2, IndianRupee, CreditCard, Smartphone, Wallet, CheckCircle } from 'lucide-react';
import type { OrderItem, Customer } from '../types';

interface CartProps {
  cart: OrderItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveFromCart: (itemId: string) => void;
  subtotal: number;
  gst: number;
  total: number;
  selectedCustomer: Customer | null;
}

export const Cart: React.FC<CartProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  subtotal,
  gst,
  total,
  selectedCustomer
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'upi'>('cash');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = async () => {
    if (!selectedCustomer) {
      alert('Please select a customer first');
      return;
    }
    
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsProcessing(false);
      alert(`Order placed successfully! Total: ₹${total}`);
      // In real app, this would create order and clear cart
    }, 2000);
  };

  const paymentMethods = [
    { id: 'cash', name: 'Cash', icon: Wallet },
    { id: 'card', name: 'Card', icon: CreditCard },
    { id: 'upi', name: 'UPI', icon: Smartphone }
  ];

  return (
    <div className="bg-surface rounded-card border border-surface-border p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-text-primary mb-4">Cart</h2>
        
        {cart.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-surface-light rounded-full flex items-center justify-center mx-auto mb-3">
              <Trash2 className="w-8 h-8 text-text-muted" />
            </div>
            <p className="text-text-secondary">Cart is empty</p>
            <p className="text-sm text-text-muted mt-1">Add services to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map(item => (
              <div key={item.id} className="bg-surface-light rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-text-primary">{item.serviceName}</h4>
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="text-text-muted hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 bg-surface border border-surface-border rounded flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-8 text-center font-medium text-text-primary">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 bg-surface border border-surface-border rounded flex items-center justify-center hover:bg-accent hover:text-white transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-text-muted">₹{item.unitPrice} × {item.quantity}</p>
                    <p className="font-semibold text-text-primary">₹{item.totalPrice}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Customer Info */}
      {selectedCustomer && (
        <div className="bg-surface-light rounded-lg p-3">
          <h4 className="font-medium text-text-primary mb-2">Customer</h4>
          <p className="text-sm text-text-primary">{selectedCustomer.name}</p>
          <p className="text-sm text-text-muted">{selectedCustomer.phone}</p>
          <div className="flex items-center space-x-2 mt-2">
            <span className={`px-2 py-1 text-xs rounded-full ${
              selectedCustomer.tier === 'platinum' ? 'bg-purple-100 text-purple-800' :
              selectedCustomer.tier === 'gold' ? 'bg-yellow-100 text-yellow-800' :
              selectedCustomer.tier === 'silver' ? 'bg-gray-100 text-gray-800' :
              'bg-orange-100 text-orange-800'
            }`}>
              {selectedCustomer.tier.charAt(0).toUpperCase() + selectedCustomer.tier.slice(1)} Tier
            </span>
            <span className="text-xs text-text-muted">
              {selectedCustomer.loyaltyPoints} points
            </span>
          </div>
        </div>
      )}

      {/* Order Summary */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">Subtotal</span>
          <span className="text-text-primary">₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">GST (18%)</span>
          <span className="text-text-primary">₹{gst}</span>
        </div>
        <div className="border-t border-surface-border pt-2 flex justify-between">
          <span className="font-semibold text-text-primary">Total</span>
          <span className="font-bold text-lg text-accent">₹{total}</span>
        </div>
      </div>

      {/* Payment Method */}
      {cart.length > 0 && (
        <div>
          <h4 className="font-medium text-text-primary mb-3">Payment Method</h4>
          <div className="grid grid-cols-3 gap-2">
            {paymentMethods.map(method => (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id as any)}
                className={`p-3 rounded-lg border transition-colors ${
                  paymentMethod === method.id
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-surface-border text-text-secondary hover:border-surface-border hover:text-text-primary'
                }`}
              >
                <method.icon className="w-5 h-5 mx-auto mb-1" />
                <span className="text-xs">{method.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        disabled={cart.length === 0 || !selectedCustomer || isProcessing}
        className="w-full bg-accent text-white py-3 px-4 rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {isProcessing ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Processing...</span>
          </>
        ) : (
          <>
            <CheckCircle className="w-5 h-5" />
            <span>Complete Order</span>
          </>
        )}
      </button>
    </div>
  );
};
