import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Mock data for development
export const threeDayPackages = [
  {
    id: '1',
    name: 'Seminyak Soulful Escape',
    description: '3-day Surf, heal, and unwind in Bali\'s coastal rhythm',
    price: 720,
    duration: '3 days',
    difficulty_level: 'Easy' as const,
    includes: [
      'Airport pickup + daily transport',
      '2 Surf lessons (2hrs each) (Seminyak or Uluwatu)',
      '2 Signature massages (90 minutes each) (our signature selection)',
      '1 drop-off for shopping @ Seminyak Village',
      '1 Silver jewelry workshop',
      '1 Beach club access & waterfall visit',
      '1 Jetski with instructor'
    ],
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
    includes: [
      'Private transport from hotel',
      '1 Melukat purification ceremony',
      '1 Sound healing & breathwork session',
      '1 Guided rice terrace walk',
      '1 Bali Swing all in photo & video exclusive',
      '1 Balinese Massage 2 hrs (our signature selection)',
      '1 Chill & relax at day club D\'tukad coffee club',
      '1 ATV session',
      '1 Visit to Batual Temple',
      '1 Visit to wood carving and painting Gallery'
    ],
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
    description: 'A soulful half-day of scent, movement, and market discovery.',
    price: 300,
    duration: 'Full Day',
    difficulty_level: 'Easy' as const,
    includes: [
      '1 Perfume making class',
      '1 Yoga class',
      '1 Canggu market',
      'Sunset at Canggu Beach'
    ],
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
    description: 'For the ones who crave thrill, laughter, and lush green escapes.',
    price: 280,
    duration: 'Full Day',
    difficulty_level: 'Moderate' as const,
    includes: [
      'Bali swing - Iconic jungle swing with photo & video package',
      'ATV Ride - Mud, thrill, and laughter through rice fields and jungle terrain',
      'Sangeh Monkey Forest - Walk among ancient trees and playful long-tailed macaques',
      'Coffee Plantation - Taste Bali\'s finest blends, including Luwak coffee',
      'All entrance fees and experiences included. Meals are à la carte and paid separately. Transportation covers Seminyak, Canggu, Ubud, and nearby zones.'
    ],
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
    description: 'For the soul that longs to create, reflect, and reconnect.',
    price: 280,
    duration: 'Full Day',
    difficulty_level: 'Easy' as const,
    includes: [
      'Spiritual healing - Guided energy cleansing, chakra alignment, and intuitive healing',
      'Silver Making Class - Craft your own keepsake with Balinese silversmiths',
      'Visit Batik Painting Studio - Learn the ancient wax-resist dye technique and explore vibrant textiles',
      'Visit Traditional Painting - Discover Balinese painting styles and meet local artists in their studios',
      'All entrance fees and experiences included. Meals are à la carte and paid separately. Transportation covers Seminyak, Canggu, Ubud, and nearby zones.'
    ],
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
    duration: 'Full Day',
    difficulty_level: 'Easy' as const,
    includes: [
      'Tegalalang Rice Terraces - Stroll through emerald steps of Bali\'s iconic rice field',
      'Ubud center - Visit the art market, royal palace, and charming cafés',
      'Batuan temple - Explore one of Bali\'s oldest and most sacred temples',
      'Tegenungan Waterfall - Refresh beneath cascading waters in a lush jungle setting',
      'Entrance fees included. Meals and shopping are à la carte. Transportation covers Seminyak, Canggu, Ubud, and nearby zones.'
    ],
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
    description: 'For the traveler who savors spice, style, and sunsets.',
    price: 280,
    duration: 'Full Day',
    difficulty_level: 'Easy' as const,
    includes: [
      'Balinese Cooking Class - Hands-on class with local chefs—grind spices, wrap banana leaves, and feast',
      'Seminyak Square - Explore boutiques, cafés, and artisan finds in Bali\'s chic shopping hub',
      'Beach walk shopping mall - Stylish indoor-outdoor mall with ocean views, fashion, and local brands',
      'Seminyak Beach Sunset Walk - Golden hour stroll along the shore—cocktails optional, awe guaranteed',
      'Cooking class includes ingredients, instruction, and lunch. Shopping and beach walk are self-paced. Transportation covers Seminyak, Canggu, Ubud, and nearby zones.'
    ],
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
    description: 'For the seeker who breathes deeply, creates beauty, and walks with the sun.',
    price: 280,
    duration: 'Full Day',
    difficulty_level: 'Easy' as const,
    includes: [
      'Perfume-Making Workshop - Blend your own signature scent using essential oils and Balinese botanicals',
      'Yoga Class - Gentle flow or deep stretch—choose your style in a serene, open-air studio',
      'Canggu Market Visit - Browse handmade goods, fashion, and local bites in Bali\'s trendiest market',
      'Sunset Canggu Beach Walk - Stroll the shore as the sky turns gold—cocktails, surf, and soft sand',
      'Workshop includes materials and take-home perfume. Yoga class is beginner-friendly. Transportation covers Seminyak, Canggu, Ubud, and nearby zones.'
    ],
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
    description: 'For the soul that dances with waves and listens to fire-lit chants beneath the stars',
    price: 300,
    duration: 'Full Day',
    difficulty_level: 'Moderate' as const,
    includes: [
      'Watersport activities - Choose from jet ski, banana boat, parasailing, or snorkeling packages',
      'Melasti beach - Dramatic cliffs, turquoise waters, and quiet sands—perfect for reflection',
      'Nusa Dua Beach Walk - Stroll the calm coastline, shop local stalls, or enjoy a seaside lunch',
      'Kecak Fire Dance Performance - Sunset ritual at Melasti—chanting, flames, and mythic storytelling',
      'Watersport pricing varies by activity. Kecak dance is held at sunset—timing may shift slightly. Transportation covers Seminyak, Canggu, Ubud, and nearby zones.'
    ],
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