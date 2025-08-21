import React from 'react';
import { Check, Calendar, Users, MapPin, Mail, Phone } from 'lucide-react';
import { useBooking } from '../contexts/BookingContext';

interface BookingConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ isOpen, onClose }) => {
  const { selectedPackage, participants, selectedDate, calculateTotal, clearBooking } = useBooking();

  const handleClose = () => {
    clearBooking();
    onClose();
  };

  if (!isOpen || !selectedPackage) return null;

  const bookingId = `BA${Date.now().toString().slice(-6)}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" />

        <div className="relative bg-white rounded-xl max-w-2xl w-full shadow-xl transform transition-all">
          {/* Success Icon */}
          <div className="text-center pt-8 pb-4">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-600">
              Thank you for choosing GlowLaras. Your booking has been successfully confirmed.
            </p>
          </div>

          {/* Booking Details */}
          <div className="px-8 pb-8">
            <div className="bg-gradient-to-r from-sand to-teal/10 rounded-lg p-6 mb-6 border border-teal/30">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{selectedPackage.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">Booking ID: {bookingId}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-glow">${calculateTotal()}</div>
                  <div className="text-sm text-gray-500">Total Paid</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DetailItem icon={<Calendar className="h-5 w-5 text-glow" />} label="Date" value={selectedDate} />
                <DetailItem icon={<Users className="h-5 w-5 text-glow" />} label="Participants" value={participants} />
                <DetailItem icon={<MapPin className="h-5 w-5 text-glow" />} label="Location" value={selectedPackage.location} />
              </div>
            </div>

            {/* What's Next */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">What happens next?</h3>
              <div className="space-y-4">
                <NextStep icon={<Mail className="h-3 w-3 text-glow" />} title="Confirmation Email" description="You'll receive a detailed confirmation email with your booking details and important information." />
                <NextStep icon={<Phone className="h-3 w-3 text-glow" />} title="Pre-Trip Contact" description="Our team will contact you 24–48 hours before your adventure with final details and pickup information." />
                <NextStep icon={<Check className="h-3 w-3 text-glow" />} title="Enjoy Your Adventure" description="Get ready for an unforgettable experience in beautiful Bali!" />
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-gray-900 mb-2">Need Help?</h4>
              <p className="text-sm text-gray-600">
                If you have any questions or need to make changes to your booking, please contact us:
              </p>
              <div className="mt-2 space-y-1 text-sm">
                <p>📧 admin@glowlaras.com</p>
                <p>📞 +62 813 5377 7698</p>
              </div>
            </div>

            {/* Close Button */}
            <div className="text-center">
              <button
                onClick={handleClose}
                className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-glow to-teal text-white rounded-full font-medium shadow hover:from-glow/90 hover:to-teal/90 transition-all duration-200"
              >
                Close Confirmation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable subcomponents
const DetailItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) => (
  <div className="flex items-center space-x-2">
    {icon}
    <div>
      <div className="text-sm font-medium">{label}</div>
      <div className="text-sm text-gray-600">{value}</div>
    </div>
  </div>
);

const NextStep = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="flex items-start space-x-3 mb-4">
    <div className="w-6 h-6 bg-sand rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
      {icon}
    </div>
    <div>
      <div className="font-medium text-gray-900">{title}</div>
      <div className="text-sm text-gray-600">{description}</div>
    </div>
  </div>
);

export default BookingConfirmation;