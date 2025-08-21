import React, { createContext, useContext, useState } from 'react';
import { BookingContextType, Package } from '../src/types';

const BookingContext = createContext<BookingContextType | null>(null);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [participants, setParticipants] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');

  const calculateTotal = () => {
    if (!selectedPackage) return 0;
    return selectedPackage.price * participants;
  };

  const clearBooking = () => {
    setSelectedPackage(null);
    setParticipants(1);
    setSelectedDate('');
  };

  const value = {
    selectedPackage,
    participants,
    selectedDate,
    setSelectedPackage,
    setParticipants,
    setSelectedDate,
    calculateTotal,
    clearBooking
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};