import React, { useState } from 'react';
import { CreditCard, Lock, Shield, Sparkles, Flower2, Check } from 'lucide-react';
import { useBooking } from '../contexts/BookingContext';
import { useAuth } from '../contexts/AuthContext';

interface StripeCheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const StripeCheckout: React.FC<StripeCheckoutProps> = ({ isOpen, onClose, onSuccess }) => {
  const { selectedPackage, participants, selectedDate, calculateTotal } = useBooking();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: user?.full_name || '',
    billingAddress: '',
    city: '',
    postalCode: '',
    country: 'Indonesia'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    setFormData(prev => ({ ...prev, expiryDate: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Stripe payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 3000);
  };

  if (!isOpen || !selectedPackage) return null;

  const total = calculateTotal();
  const processingFee = Math.round(total * 0.029 + 0.30); // Stripe fee simulation
  const finalTotal = total + processingFee;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />

        <div className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl transform transition-all">
          {/* Header */}
          <div className="bg-gradient-to-r from-glow to-teal h-2 w-full rounded-t-2xl" />
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-glow to-teal rounded-xl flex items-center justify-center">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Secure Checkout</h2>
                  <p className="text-gray-600 flex items-center space-x-1">
                    <Lock className="h-4 w-4" />
                    <span>Powered by Stripe</span>
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Order Summary */}
              <div className="order-2 lg:order-1">
                <div className="bg-gradient-to-br from-sand to-teal/10 rounded-xl p-6 border border-teal/30">
                  <div className="flex items-center space-x-2 mb-4">
                    <Flower2 className="h-5 w-5 text-teal" />
                    <h3 className="text-lg font-semibold text-gray-900">Your Glow Journey</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-gray-900">{selectedPackage.name}</h4>
                        <p className="text-sm text-gray-600">{selectedDate}</p>
                        <p className="text-sm text-gray-600">{participants} participant{participants > 1 ? 's' : ''}</p>
                      </div>
                      <span className="font-semibold text-gray-900">${total}</span>
                    </div>
                    
                    <div className="border-t border-teal/30 pt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal</span>
                        <span className="text-gray-900">${total}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Processing fee</span>
                        <span className="text-gray-900">${processingFee}</span>
                      </div>
                      <div className="flex justify-between text-lg font-semibold mt-2 pt-2 border-t border-teal/30">
                        <span className="text-gray-900">Total</span>
                        <span className="text-glow">${finalTotal}</span>
                      </div>
                    </div>
                  </div>

                  {/* Security badges */}
                  <div className="mt-6 pt-6 border-t border-amber-200">
                    <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Shield className="h-4 w-4 text-green-500" />
                        <span>SSL Secured</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Lock className="h-4 w-4 text-blue-500" />
                        <span>256-bit Encryption</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Form */}
              <div className="order-1 lg:order-2">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Payment Method */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Payment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 border-2 rounded-lg flex items-center justify-center space-x-2 transition-all ${
                          paymentMethod === 'card'
                            ? 'border-glow bg-teal/10'
                            : 'border-mist hover:border-gray-300'
                        }`}
                      >
                        <CreditCard className="h-5 w-5" />
                        <span className="font-medium">Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('bank')}
                        className={`p-4 border-2 rounded-lg flex items-center justify-center space-x-2 transition-all ${
                          paymentMethod === 'bank'
                            ? 'border-glow bg-teal/10'
                            : 'border-mist hover:border-gray-300'
                        }`}
                      >
                        <span className="font-medium">Bank Transfer</span>
                      </button>
                    </div>
                  </div>

                  {paymentMethod === 'card' && (
                    <>
                      {/* Card Information */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Information</label>
                        <div className="space-y-3">
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleCardNumberChange}
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                            className="w-full px-4 py-3 border border-mist rounded-lg focus:ring-2 focus:ring-glow focus:border-transparent"
                            required
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <input
                              type="text"
                              name="expiryDate"
                              value={formData.expiryDate}
                              onChange={handleExpiryChange}
                              placeholder="MM/YY"
                              maxLength={5}
                              className="px-4 py-3 border border-mist rounded-lg focus:ring-2 focus:ring-glow focus:border-transparent"
                              required
                            />
                            <input
                              type="text"
                              name="cvv"
                              value={formData.cvv}
                              onChange={handleInputChange}
                              placeholder="123"
                              maxLength={4}
                              className="px-4 py-3 border border-mist rounded-lg focus:ring-2 focus:ring-glow focus:border-transparent"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      {/* Cardholder Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                        <input
                          type="text"
                          name="cardholderName"
                          value={formData.cardholderName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-mist rounded-lg focus:ring-2 focus:ring-glow focus:border-transparent"
                          required
                        />
                      </div>

                      {/* Billing Address */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Billing Address</label>
                        <div className="space-y-3">
                          <input
                            type="text"
                            name="billingAddress"
                            value={formData.billingAddress}
                            onChange={handleInputChange}
                            placeholder="Street address"
                            className="w-full px-4 py-3 border border-mist rounded-lg focus:ring-2 focus:ring-glow focus:border-transparent"
                            required
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              placeholder="City"
                              className="px-4 py-3 border border-mist rounded-lg focus:ring-2 focus:ring-glow focus:border-transparent"
                              required
                            />
                            <input
                              type="text"
                              name="postalCode"
                              value={formData.postalCode}
                              onChange={handleInputChange}
                              placeholder="Postal code"
                              className="px-4 py-3 border border-mist rounded-lg focus:ring-2 focus:ring-glow focus:border-transparent"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {paymentMethod === 'bank' && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-medium text-blue-900 mb-2">Bank Transfer Instructions</h4>
                      <p className="text-sm text-blue-800 mb-3">
                        Complete your booking and receive bank transfer details via email.
                      </p>
                      <div className="text-xs text-blue-700">
                        <p>• Payment must be completed within 24 hours</p>
                        <p>• Include your booking reference in the transfer note</p>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className={`w-full py-4 px-6 rounded-xl font-medium transition-all duration-300 ${
                      isProcessing
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-glow to-teal hover:from-glow/90 hover:to-teal/90 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                    }`}
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Processing Payment...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2">
                        <Lock className="h-5 w-5" />
                        <span>Complete Payment - ${finalTotal}</span>
                        <Sparkles className="h-4 w-4" />
                      </div>
                    )}
                  </button>

                  {/* Trust indicators */}
                  <div className="text-center">
                    <p className="text-xs text-gray-500 mb-2">
                      Your payment information is secure and encrypted
                    </p>
                    <div className="flex items-center justify-center space-x-4 text-xs text-gray-400">
                      <span>🔒 SSL Secured</span>
                      <span>💳 Stripe Protected</span>
                      <span>✨ GlowLaras Verified</span>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StripeCheckout;