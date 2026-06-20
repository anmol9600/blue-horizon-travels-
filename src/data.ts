export type PackageType = {
  id: string;
  title: string;
  destination: string;
  type: 'National' | 'International';
  duration: string;
  price: string;
  image: string;
  features: string[];
};

export const sliderImages = [
  {
    id: 1,
    url: 'https://i.pinimg.com/736x/51/03/47/510347c1e897630d62332cfe4098cef0.jpg',
    title: 'Discover the Swiss Alps',
    subtitle: 'Unforgettable European Experiences'
  },
  {
    id: 2,
    url: 'https://i.pinimg.com/736x/3d/15/ae/3d15aed58f6ecdee92a8b1b069480a3e.jpg',
    title: 'Majestic Taj Mahal',
    subtitle: 'The Heart of Incredible India'
  },
  {
    id: 3,
    url: 'https://i.pinimg.com/736x/19/10/f6/1910f6f1d35fbc250103864ed2599f8d.jpg',
    title: 'Tropical Paradise in Bali',
    subtitle: 'Escape to Serenity'
  }
];

export const valueProps = [
  {
    title: 'Curated Experiences',
    desc: 'Every itinerary is hand-crafted by travel experts.',
    icon: 'Compass'
  },
  {
    title: '24/7 Support',
    desc: 'Our Indian & International support desks never sleep.',
    icon: 'Headphones'
  },
  {
    title: 'Best Price Guarantee',
    desc: 'Premium experiences without the premium markups.',
    icon: 'BadgeCheck'
  },
  {
    title: 'Secure Bookings',
    desc: '100% safe and encrypted transaction processes.',
    icon: 'ShieldCheck'
  }
];

export const packagesData: PackageType[] = [
  {
    id: 'p1',
    title: 'Royal Rajasthan',
    destination: 'Rajasthan, India',
    type: 'National',
    duration: '7 Days / 6 Nights',
    price: 'â¹35,000',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=800&auto=format&fit=crop',
    features: ['Luxury Hotels', 'Desert Safari', 'Historic Forts', 'Meals Included']
  },
  {
    id: 'p2',
    title: 'Kerala Backwaters',
    destination: 'Kerala, India',
    type: 'National',
    duration: '5 Days / 4 Nights',
    price: 'â¹28,500',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
    features: ['Houseboat Stay', 'Ayurvedic Spa', 'Nature Walks', 'All Transfers']
  },
  {
    id: 'p3',
    title: 'Himalayan Escape',
    destination: 'Leh-Ladakh, India',
    type: 'National',
    duration: '8 Days / 7 Nights',
    price: 'â¹42,000',
    image: 'https://i.pinimg.com/736x/96/c0/d5/96c0d5bcb1fb3597ee42a726a43ebd3f.jpg',
    features: ['Bike Tours', 'Pangong Lake', 'Monasteries', 'Guided Expeditions']
  },
  {
    id: 'p4',
    title: 'European Highlights',
    destination: 'France, Swiss, Italy',
    type: 'International',
    duration: '12 Days / 11 Nights',
    price: 'â¹2,45,000',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800&auto=format&fit=crop',
    features: ['Schengen Visa assist', 'Alpine Cable Car', 'Eiffel Tower', 'Premium Rail']
  },
  {
    id: 'p5',
    title: 'Bali Bliss',
    destination: 'Bali, Indonesia',
    type: 'International',
    duration: '6 Days / 5 Nights',
    price: 'â¹65,000',
    image: 'https://i.pinimg.com/1200x/10/98/0c/10980cb4dab8e057c49454393598be18.jpg',
    features: ['Private Villa', 'Scuba Diving', 'Temple Walks', 'Couples Spa']
  },
  {
    id: 'p6',
    title: 'Dubai Desert & City',
    destination: 'Dubai, UAE',
    type: 'International',
    duration: '5 Days / 4 Nights',
    price: 'â¹55,000',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop',
    features: ['Burj Khalifa', 'Desert Safari', 'Dhow Cruise', 'Shopping Tour']
  }
];

export const faqs = [
  { question: 'Do you assist with international visas?', answer: 'Yes, our team provides complete end-to-end assistance for international tourist visas, including form filling, document verification, and interview prep.' },
  { question: 'Can I customize a travel package?', answer: 'Absolutely! Our packages are fully customizable. Contact our travel curators to tailor the itinerary, hotels, and activities to your preferences.' },
  { question: 'What is your cancellation policy?', answer: 'Policies vary by package (especially flights). However, we generally offer full refunds for cancellations made 30 days prior to departure.' },
  { question: 'Do you cater to large corporate groups?', answer: 'Yes, we specialize in corporate offsites, MICE (Meetings, Incentives, Conferences, and Exhibitions), and large family group tours.' }
];

export const team = [
  { name: 'Arjun Mehta', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop' },
  { name: 'Priya Sharma', role: 'Head of Int. Tours', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop' },
  { name: 'Rohan Kapoor', role: 'Chief Experience Officer', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop' },
  { name: 'Ananya Desai', role: 'Lead Travel Curator', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop' }
];

export const galleryImages = [
  'https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1546483875-ad9014c88eba?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=600&auto=format&fit=crop'
];

export const reviews = [
  { name: 'Sameer Verma', text: 'Blue Horizon made our Europe trip so seamless. We didn\'t have to worry about a single train ticket or hotel booking. Pure luxury!', rating: 5 },
  { name: 'Kavita Iyer', text: 'The Kerala backwaters house-boat arranged for our honeymoon was breathtaking. Excellent 24/7 service throughout.', rating: 5 },
  { name: 'Vikas Singh', text: 'Organized our annual IT company offsite to Dubai. Flawless execution for 150 people. Highly recommended.', rating: 5 }
];

export const caseStudies = [
  {
    title: 'TechCorp Annual Retreat in Dubai',
    metric: '150+ Employees',
    desc: 'Successfully mapped logistics, visas, and gala dinners for a 4-day intensive retreat, concluding with a desert safari.',
    image: 'https://images.unsplash.com/photo-1577416412292-747c6607f055?q=80&w=600&auto=format&fit=crop'
  },
  {
    title: 'The Big Fat Indian Wedding in Jaipur',
    metric: '500+ Guests',
    desc: 'Managed arrival, heritage stays, and localized transport across 6 venues over 3 days of grand celebrations.',
    image: 'https://images.unsplash.com/photo-1583089892943-e02e5e017b6a?q=80&w=600&auto=format&fit=crop'
  }
];
