import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Mock data for development
export const threeDayPackages = [
  {
    id: '1',
    name: 'Seminyak Soulful Escape',
    description: '3-day Surf, heal, and unwind in Bali\'s coastal rhythm. Perfect for solo travelers seeking beach vibes and healing.',
    price: 720,
    duration: '3 days',
    difficulty_level: 'Easy' as const,
    includes: ['Airport pickup + daily transport', '2 Surf lessons (2hrs each)', '2 Signature massages (90 minutes each)', 'Shopping at Seminyak Village', 'Silver jewelry workshop', 'Beach club access & waterfall visit', 'Jetski with instructor'],
    image_url: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Beach Retreat',
    rating: 4.8,
    reviews_count: 89,
    max_participants: 8,
    location: 'Seminyak, Bali'
  },
  {
    id: '2',
    name: 'Ubud Inner Bloom Retreat',
    description: '3-day Nature, ceremony, and creative awakening in Bali\'s spiritual heart. Let the forest whisper your name.',
    price: 650,
    duration: '3 days',
    difficulty_level: 'Easy' as const,
    includes: ['Private transport from hotel', 'Melukat purification ceremony', 'Sound healing & breathwork session', 'Guided rice terrace walk', 'Bali Swing photo & video exclusive', 'Balinese Massage 2 hrs', 'Day club D\'tukad coffee club', 'ATV session', 'Batual Temple visit', 'Wood carving and painting Gallery'],
    image_url: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Spiritual Retreat',
    rating: 4.9,
    reviews_count: 127,
    max_participants: 6,
    location: 'Ubud, Bali'
  }
];

export const fullDayPackages = [
  {
    id: '3',
    name: 'Canggu Creative Flow',
    description: 'A soulful full-day of scent, movement, and market discovery. Perfect for creative souls seeking inspiration.',
    price: 300,
    duration: 'Full Day (8 hours)',
    difficulty_level: 'Easy' as const,
    includes: ['Perfume making class', 'Yoga class', 'Canggu market visit', 'Sunset at Canggu Beach'],
    image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Creative',
    rating: 4.7,
    reviews_count: 94,
    max_participants: 10,
    location: 'Canggu, Bali'
  },
  {
    id: '4',
    name: 'Adventure & Play',
    description: 'For the ones who crave thrill, laughter, and lush green escapes. Experience Bali\'s wild side with swings, ATVs, and monkey forests.',
    price: 280,
    duration: 'Full Day (8 hours)',
    difficulty_level: 'Moderate' as const,
    includes: ['Bali swing with photo & video package', 'ATV ride through rice fields and jungle', 'Sangeh Monkey Forest visit', 'Coffee plantation tour with Luwak coffee tasting', 'All entrance fees', 'Transportation'],
    image_url: 'https://images.pexels.com/photos/4666748/pexels-photo-4666748.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Adventure',
    rating: 4.8,
    reviews_count: 156,
    max_participants: 12,
    location: 'Ubud, Bali'
  },
  {
    id: '5',
    name: 'Art & Spirit Journey',
    description: 'For the soul that longs to create, reflect, and reconnect. Combine spiritual healing with traditional Balinese arts.',
    price: 280,
    duration: 'Full Day (8 hours)',
    difficulty_level: 'Easy' as const,
    includes: ['Spiritual healing session', 'Silver making class', 'Batik painting studio visit', 'Traditional painting workshop', 'All entrance fees', 'Transportation'],
    image_url: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Cultural',
    rating: 4.7,
    reviews_count: 112,
    max_participants: 8,
    location: 'Ubud, Bali'
  },
  {
    id: '6',
    name: 'Nature & Culture Escape',
    description: 'For the wanderer who walks with wonder—through temples, waterfalls, and rice-lined dreams.',
    price: 280,
    duration: 'Full Day (8 hours)',
    difficulty_level: 'Easy' as const,
    includes: ['Tegalalang Rice Terraces visit', 'Ubud center exploration', 'Batuan temple tour', 'Tegenungan Waterfall experience', 'All entrance fees', 'Transportation'],
    image_url: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Nature',
    rating: 4.6,
    reviews_count: 98,
    max_participants: 10,
    location: 'Ubud, Bali'
  },
  {
    id: '7',
    name: 'Taste & Stroll Escape',
    description: 'For the traveler who savors spice, style, and sunsets. Experience Balinese cuisine and Seminyak\'s chic shopping scene.',
    price: 280,
    duration: 'Full Day (8 hours)',
    difficulty_level: 'Easy' as const,
    includes: ['Balinese cooking class with local chefs', 'Seminyak Square shopping', 'Beach walk shopping mall visit', 'Seminyak Beach sunset walk', 'Transportation'],
    image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Culinary',
    rating: 4.7,
    reviews_count: 143,
    max_participants: 8,
    location: 'Seminyak, Bali'
  },
  {
    id: '8',
    name: 'Scent & Soul Escape',
    description: 'For the seeker who breathes deeply, creates beauty, and walks with the sun. Blend perfumes, practice yoga, and explore markets.',
    price: 280,
    duration: 'Full Day (8 hours)',
    difficulty_level: 'Easy' as const,
    includes: ['Perfume-making workshop', 'Yoga class', 'Canggu market visit', 'Sunset Canggu Beach walk', 'Transportation'],
    image_url: 'https://images.pexels.com/photos/1323712/pexels-photo-1323712.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Wellness',
    rating: 4.7,
    reviews_count: 87,
    max_participants: 10,
    location: 'Canggu, Bali'
  },
  {
    id: '9',
    name: 'Sea & Spirit Escape',
    description: 'For the soul that dances with waves and listens to fire-lit chants beneath the stars. Water sports and cultural performances.',
    price: 300,
    duration: 'Full Day (8 hours)',
    difficulty_level: 'Moderate' as const,
    includes: ['Watersport activities (jet ski, banana boat, parasailing, or snorkeling)', 'Melasti beach visit', 'Nusa Dua Beach walk', 'Kecak Fire Dance performance', 'Transportation'],
    image_url: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'Beach & Culture',
    rating: 4.8,
    reviews_count: 134,
    max_participants: 12,
    location: 'Nusa Dua, Bali'
  }
];

// Combined packages for backward compatibility
export const mockPackages = [...threeDayPackages, ...fullDayPackages];