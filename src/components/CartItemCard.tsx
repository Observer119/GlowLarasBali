import React from 'react';
import { Trash2, Calendar, Users, MapPin, Plus, Minus, Edit3 } from 'lucide-react';
import { CartItem } from '../../context/CartContext';

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemove: (itemId: string) => void;
  onEdit?: (itemId: string) => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
  onEdit
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleQuantityChange = (change: number) => {
    const newQuantity = Math.max(1, Math.min(item.package.max_participants, item.participants + change));
    if (newQuantity !== item.participants) {
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  const itemTotal = item.package.price * item.participants;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="flex">
        {/* Package Image */}
        <div className="w-32 h-32 flex-shrink-0">
          <img
            src={item.package.image_url}
            alt={item.package.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {item.package.name}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(item.selectedDate)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{item.package.location}</span>
                </div>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center space-x-2">
              {onEdit && (
                <button
                  onClick={() => onEdit(item.id)}
                  className="p-2 text-gray-400 hover:text-teal transition-colors"
                  title="Edit booking details"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={() => onRemove(item.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                title="Remove from cart"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Special Requests */}
          {item.specialRequests && (
            <div className="mb-3 p-2 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-800">
                <strong>Special requests:</strong> {item.specialRequests}
              </p>
            </div>
          )}

          {/* Quantity and Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Users className="h-4 w-4" />
                <span>Participants:</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={item.participants <= 1}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Minus className="h-3 w-3" />
                </button>
                
                <span className="w-8 text-center font-medium">
                  {item.participants}
                </span>
                
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={item.participants >= item.package.max_participants}
                  className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="text-right">
              <div className="text-sm text-gray-500">
                ${item.package.price} × {item.participants}
              </div>
              <div className="text-lg font-bold text-gray-900">
                ${itemTotal.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItemCard;