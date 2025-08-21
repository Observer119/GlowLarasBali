export interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  difficulty_level: 'Easy' | 'Moderate' | 'Challenging';
  includes: string[];
  image_url: string;
  category: string;
  rating: number;
  reviews_count: number;
  max_participants: number;
  location: string;
}

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  created_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  package_id: string;
  booking_date: string;
  participants: number;
  total_price: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  custom_options?: Record<string, any>;
  created_at: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export interface BookingContextType {
  selectedPackage: Package | null;
  participants: number;
  selectedDate: string;
  setSelectedPackage: (pkg: Package | null) => void;
  setParticipants: (count: number) => void;
  setSelectedDate: (date: string) => void;
  calculateTotal: () => number;
  clearBooking: () => void;
}