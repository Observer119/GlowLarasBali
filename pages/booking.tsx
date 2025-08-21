import React from 'react';
import { ShoppingCart, Sparkles, Flower2, ArrowRight } from 'lucide-react';
import Navigation from '../src/components/Navigation';
import CartItemCard from '../src/components/CartItemCard';
import Footer from '../src/components/Footer';
import { useCart } from '../context/CartContext';

const BookingPage: React.FC = () => {
  const { items, removeFromCart, updateCartItem, getTotalPrice, clearCart } = useCart();

  const handleCheckout = () => {
    if (items.length === 0) return;
    
    // Create checkout session with cart items
    const checkoutData = {
      items: items.map(item => ({
        packageId: item.package.id,
        packageName: item.package.name,
        price: item.package.price,
        participants: item.participants,
        selectedDate: item.selectedDate,
        duration: item.package.duration
      })),
      successUrl: `${window.location.origin}/thank-you`,
      cancelUrl: `${window.location.origin}/booking-cancelled`
    };
    
    // In production, this would call the actual API
    console.log('Creating checkout session:', checkoutData);
    window.location.href = '/thank-you?booking_id=BA' + Date.now();
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    updateCartItem(itemId, { participants: newQuantity });
  };

  const totalPrice = getTotalPrice();
  const processingFee = Math.round(totalPrice * 0.029 + 0.30);
  const finalTotal = totalPrice + processingFee;

  const isEmpty = items.length === 0;

  const handleContinueShopping = () => {
    window.location.href = '/packages';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        onSearch={() => {}}
        onCategoryFilter={() => {}}
        activeCategory="All"
      />
      
      {/* Page Header */}
      <section className="bg-gradient-to-b from-sand via-coral/10 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <ShoppingCart className="h-8 w-8 text-teal" />
              <h1 className="text-4xl font-bold text-gray-900">Your Glow Journey</h1>
              <Sparkles className="h-6 w-6 text-ocean" />
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Review your selected experiences and complete your booking
            </p>
          </div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isEmpty ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-gray-900">Your Cart ({items.length})</h2>
                    <button
                      onClick={clearCart}
                      className="text-sm text-gray-500 hover:text-red-600 transition-colors"
                    >
                      Clear All
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {items.map((item) => (
                      <CartItemCard
                        key={item.id}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={removeFromCart}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
                  <div className="flex items-center space-x-2 mb-6">
                    <Flower2 className="h-5 w-5 text-teal" />
                    <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.package.name} x{item.participants}</span>
                        <span className="font-medium">${item.package.price * item.participants}</span>
                      </div>
                    ))}
                    
                    <div className="border-t pt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="font-medium">${totalPrice}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Processing fee</span>
                        <span className="font-medium">${processingFee}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4 mb-6 border-gray-200">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span className="text-glow">${finalTotal}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleCheckout}
                    disabled={isEmpty}
                    className="w-full bg-gradient-to-r from-glow to-teal text-white py-4 rounded-xl font-medium hover:from-glow/90 hover:to-teal/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      <Sparkles className="h-5 w-5" />
                      <span>Complete Booking</span>
                    </div>
                  </button>
                  
                  <p className="text-xs text-gray-500 text-center mt-4">
                    Secure payment powered by Stripe
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="text-gray-300 mb-6">
                <ShoppingCart className="mx-auto h-20 w-20" />
              </div>
              <h3 className="text-2xl font-medium text-gray-900 mb-3">Your cart is empty</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Discover our curated Bali experiences and start building your transformative journey
              </p>
              <button
                onClick={handleContinueShopping}
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-glow to-teal text-white px-8 py-4 rounded-xl hover:from-glow/90 hover:to-teal/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Sparkles className="h-4 w-4" />
                <span>Explore Experiences</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookingPage;