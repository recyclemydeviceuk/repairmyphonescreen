import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, Smartphone, Clock, Shield, MapPin, Mail } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../contexts/CartContext';

export default function CartPage() {
  const { items, removeItem, clearCart, updateItemFlow, getTotalCount, getTotalPrice } = useCart();
  const [quantities, setQuantities] = useState<Record<string, number>>(
    items.reduce((acc, item) => ({ ...acc, [item.id]: 1 }), {})
  );

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
    } else {
      setQuantities(prev => ({ ...prev, [id]: quantity }));
    }
  };

  const getItemTotal = (item: any) => {
    const price = parseFloat(item.price.replace('£', ''));
    const quantity = quantities[item.id] || 1;
    return price * quantity;
  };

  const getFinalTotal = () => {
    return items.reduce((total, item) => total + getItemTotal(item), 0);
  };

  const mailInItems = items.filter(item => item.flowType === 'mail-in');
  const visitUsItems = items.filter(item => item.flowType === 'visit-us');

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center py-20">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">Your Cart is Empty</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Browse our device repair services and add items to get started.
            </p>
            <Link 
              to="/book-repair"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all"
            >
              Browse Repairs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Header */}
      <section className="bg-white border-b border-gray-200 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-gray-900">Your Cart</h1>
                <p className="text-sm text-gray-500">{getTotalCount()} repair{getTotalCount() !== 1 ? 's' : ''} selected</p>
              </div>
            </div>
            {items.length > 0 && (
              <button 
                onClick={clearCart}
                className="text-gray-400 hover:text-red-600 transition-colors text-sm font-semibold"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Cart Items */}
      <section className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Mail In Items */}
              {mailInItems.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4 flex items-center gap-3">
                    <Mail className="w-5 h-5 text-white" />
                    <h2 className="text-white font-black text-lg">Mail In Service</h2>
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {mailInItems.length} item{mailInItems.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="p-6 space-y-4">
                    {mailInItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center border border-gray-200">
                          <Smartphone className="w-8 h-8 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-sm">{item.device}</h3>
                          <p className="text-red-600 font-semibold text-sm">{item.repair}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {item.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Shield className="w-3 h-3" /> {item.warranty}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200">
                            <button 
                              onClick={() => updateQuantity(item.id, (quantities[item.id] || 1) - 1)}
                              className="p-2 hover:bg-gray-50 rounded-l-lg"
                            >
                              <Minus className="w-4 h-4 text-gray-600" />
                            </button>
                            <span className="px-3 py-2 font-bold text-gray-900 min-w-[40px] text-center">
                              {quantities[item.id] || 1}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.id, (quantities[item.id] || 1) + 1)}
                              className="p-2 hover:bg-gray-50 rounded-r-lg"
                            >
                              <Plus className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-lg text-gray-900">£{getItemTotal(item).toFixed(2)}</p>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visit Us Items */}
              {visitUsItems.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-gradient-to-r from-red-600 to-red-500 px-6 py-4 flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-white" />
                    <h2 className="text-white font-black text-lg">Visit Us Service</h2>
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                      {visitUsItems.length} item{visitUsItems.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                  <div className="p-6 space-y-4">
                    {visitUsItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center border border-gray-200">
                          <Smartphone className="w-8 h-8 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-900 text-sm">{item.device}</h3>
                          <p className="text-red-600 font-semibold text-sm">{item.repair}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {item.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <Shield className="w-3 h-3" /> {item.warranty}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-200">
                            <button 
                              onClick={() => updateQuantity(item.id, (quantities[item.id] || 1) - 1)}
                              className="p-2 hover:bg-gray-50 rounded-l-lg"
                            >
                              <Minus className="w-4 h-4 text-gray-600" />
                            </button>
                            <span className="px-3 py-2 font-bold text-gray-900 min-w-[40px] text-center">
                              {quantities[item.id] || 1}
                            </span>
                            <button 
                              onClick={() => updateQuantity(item.id, (quantities[item.id] || 1) + 1)}
                              className="p-2 hover:bg-gray-50 rounded-r-lg"
                            >
                              <Plus className="w-4 h-4 text-gray-600" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-lg text-gray-900">£{getItemTotal(item).toFixed(2)}</p>
                          </div>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Cart Summary */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="font-black text-gray-900 text-lg mb-4">Order Summary</h3>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({getTotalCount()} items)</span>
                    <span className="font-bold text-gray-900">£{getFinalTotal().toFixed(2)}</span>
                  </div>
                  {mailInItems.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mail In Service Fee</span>
                      <span className="font-bold text-green-600">FREE</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="font-black text-xl text-gray-900">£{getFinalTotal().toFixed(2)}</span>
                  </div>
                </div>

                {/* Checkout Buttons */}
                <div className="mt-6 space-y-3">
                  {mailInItems.length > 0 && (
                    <Link 
                      to="/mail-in"
                      state={{ cartItems: mailInItems }}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all"
                    >
                      <Mail className="w-4 h-4" />
                      Proceed with Mail In ({mailInItems.length})
                    </Link>
                  )}
                  {visitUsItems.length > 0 && (
                    <Link 
                      to="/visit-us"
                      state={{ cartItems: visitUsItems }}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all"
                    >
                      <MapPin className="w-4 h-4" />
                      Book Store Visit ({visitUsItems.length})
                    </Link>
                  )}
                </div>
              </div>

              {/* Service Info */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="font-black text-gray-900 text-base mb-4">Service Options</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Mail In Service</p>
                      <p className="text-gray-600 text-xs">Free postage, 2-3 day turnaround</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-red-600 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-900">Visit Store</p>
                      <p className="text-gray-600 text-xs">Same day repairs, expert technicians</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
