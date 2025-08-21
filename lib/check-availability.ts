// Availability checking utilities for GlowLaras packages

export interface AvailabilitySlot {
  date: string;
  available: boolean;
  maxParticipants: number;
  currentBookings: number;
  price: number;
  specialPrice?: number;
}

export interface AvailabilityRequest {
  packageId: string;
  startDate: string;
  endDate: string;
  participants: number;
}

export interface AvailabilityResponse {
  available: boolean;
  slots: AvailabilitySlot[];
  message?: string;
  alternativeDates?: string[];
}

// Mock availability data - in production, this would come from Supabase
const mockAvailability: Record<string, AvailabilitySlot[]> = {
  '1': [ // Seminyak Soulful Escape
    {
      date: '2025-02-15',
      available: true,
      maxParticipants: 8,
      currentBookings: 3,
      price: 720
    },
    {
      date: '2025-02-22',
      available: true,
      maxParticipants: 8,
      currentBookings: 1,
      price: 720
    },
    {
      date: '2025-03-01',
      available: false,
      maxParticipants: 8,
      currentBookings: 8,
      price: 720
    }
  ],
  '2': [ // Ubud Inner Bloom Retreat
    {
      date: '2025-02-18',
      available: true,
      maxParticipants: 6,
      currentBookings: 2,
      price: 650
    },
    {
      date: '2025-02-25',
      available: true,
      maxParticipants: 6,
      currentBookings: 4,
      price: 650
    }
  ]
};

export const checkAvailability = async (request: AvailabilityRequest): Promise<AvailabilityResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const packageSlots = mockAvailability[request.packageId] || [];
  
  // Filter slots within date range
  const relevantSlots = packageSlots.filter(slot => {
    const slotDate = new Date(slot.date);
    const startDate = new Date(request.startDate);
    const endDate = new Date(request.endDate);
    return slotDate >= startDate && slotDate <= endDate;
  });

  // Check if any slots are available for the requested number of participants
  const availableSlots = relevantSlots.filter(slot => 
    slot.available && (slot.maxParticipants - slot.currentBookings) >= request.participants
  );

  const hasAvailability = availableSlots.length > 0;

  // Generate alternative dates if no availability
  const alternativeDates = hasAvailability ? undefined : generateAlternativeDates(request.packageId);

  return {
    available: hasAvailability,
    slots: relevantSlots,
    message: hasAvailability 
      ? `${availableSlots.length} slot(s) available for ${request.participants} participant(s)`
      : `No availability for ${request.participants} participant(s) in selected dates`,
    alternativeDates
  };
};

export const getUnavailableDates = (packageId: string): string[] => {
  const packageSlots = mockAvailability[packageId] || [];
  return packageSlots
    .filter(slot => !slot.available)
    .map(slot => slot.date);
};

export const getAvailableDates = (packageId: string, participants: number = 1): string[] => {
  const packageSlots = mockAvailability[packageId] || [];
  return packageSlots
    .filter(slot => slot.available && (slot.maxParticipants - slot.currentBookings) >= participants)
    .map(slot => slot.date);
};

const generateAlternativeDates = (packageId: string): string[] => {
  // Generate some alternative dates (in production, this would be more sophisticated)
  const today = new Date();
  const alternatives: string[] = [];
  
  for (let i = 7; i <= 28; i += 7) {
    const altDate = new Date(today);
    altDate.setDate(today.getDate() + i);
    alternatives.push(altDate.toISOString().split('T')[0]);
  }
  
  return alternatives;
};

export const calculateTotalPrice = (slots: AvailabilitySlot[], participants: number): number => {
  return slots.reduce((total, slot) => {
    const price = slot.specialPrice || slot.price;
    return total + (price * participants);
  }, 0);
};

export const formatAvailabilityMessage = (slot: AvailabilitySlot): string => {
  const spotsLeft = slot.maxParticipants - slot.currentBookings;
  
  if (!slot.available) {
    return 'Fully booked';
  }
  
  if (spotsLeft <= 2) {
    return `Only ${spotsLeft} spot${spotsLeft === 1 ? '' : 's'} left!`;
  }
  
  return `${spotsLeft} spots available`;
};

// Real-time availability checking (would integrate with Supabase in production)
export const subscribeToAvailabilityUpdates = (
  packageId: string, 
  callback: (slots: AvailabilitySlot[]) => void
) => {
  // Mock subscription - in production, this would use Supabase real-time subscriptions
  const interval = setInterval(() => {
    const slots = mockAvailability[packageId] || [];
    callback(slots);
  }, 30000); // Check every 30 seconds

  return () => clearInterval(interval);
};