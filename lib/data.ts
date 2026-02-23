export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  price: number;
  description: string;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  area: number;
  featured: boolean;
  type: 'Villa' | 'Penthouse' | 'Apartment' | 'Mansion';
}

export const properties: Property[] = [
  {
    id: '1',
    slug: 'grand-villa-miami',
    title: 'Grand Oceanfront Villa',
    location: 'Miami, Florida',
    price: 8500000,
    description: 'A stunning oceanfront villa with panoramic views of the Atlantic. Features floor-to-ceiling windows, a private infinity pool, and state-of-the-art kitchen.',
    images: [
      'https://images.unsplash.com/photo-1613490491583-3d57d9a94b1a?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop'
    ],
    bedrooms: 6,
    bathrooms: 8,
    area: 7500,
    featured: true,
    type: 'Villa'
  },
  {
    id: '2',
    slug: 'skyline-penthouse-nyc',
    title: 'Skyline Luxury Penthouse',
    location: 'Manhattan, New York',
    price: 12000000,
    description: 'Experience the ultimate city living in this triplex penthouse overlooking Central Park. Multiple terraces and a private elevator included.',
    images: [
      'https://images.unsplash.com/photo-1567496898731-daec1b312336?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2080&auto=format&fit=crop'
    ],
    bedrooms: 4,
    bathrooms: 5,
    area: 5200,
    featured: true,
    type: 'Penthouse'
  },
  {
    id: '3',
    slug: 'modernist-mansion-la',
    title: 'Modernist Hillside Mansion',
    location: 'Bel Air, Los Angeles',
    price: 15500000,
    description: 'An architectural masterpiece in the heart of Bel Air. Minimalist design meets luxury with an expansive outdoor entertainment area.',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2070&auto=format&fit=crop'
    ],
    bedrooms: 7,
    bathrooms: 10,
    area: 12000,
    featured: true,
    type: 'Mansion'
  },
  {
    id: '4',
    slug: 'emerald-bay-retreat',
    title: 'Emerald Bay Coastal Retreat',
    location: 'Laguna Beach, California',
    price: 6200000,
    description: 'A serene retreat tucked away in Emerald Bay. Perfect for those seeking privacy and direct beach access.',
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop'
    ],
    bedrooms: 5,
    bathrooms: 4,
    area: 4500,
    featured: false,
    type: 'Villa'
  },
  {
    id: '5',
    slug: 'alpine-luxury-chalet',
    title: 'Summit Luxury Chalet',
    location: 'Aspen, Colorado',
    price: 9800000,
    description: 'A cozy yet grand chalet with ski-in/ski-out access. Features reclaimed wood, multiple fireplaces, and a heated outdoor spa.',
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1965&auto=format&fit=crop'
    ],
    bedrooms: 6,
    bathrooms: 6,
    area: 6800,
    featured: false,
    type: 'Mansion'
  },
  {
    id: '6',
    slug: 'riverside-glass-house',
    title: 'Riverside Glass House',
    location: 'Austin, Texas',
    price: 4500000,
    description: 'Unique glass-walled residence offering total immersion in the surrounding nature while maintaining complete privacy.',
    images: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6f3ea?q=80&w=2070&auto=format&fit=crop'
    ],
    bedrooms: 4,
    bathrooms: 4,
    area: 3800,
    featured: false,
    type: 'Apartment'
  }
];
