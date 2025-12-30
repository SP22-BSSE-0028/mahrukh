import { Property } from '../types/property';

const CITIES = ['San Francisco', 'New York', 'Los Angeles', 'Chicago', 'Austin', 'Seattle'];
const STREETS = ['Market St', 'Broadway', 'Sunset Blvd', 'Michigan Ave', 'Congress Ave', 'Pike St', 'Park Ave', 'Main St', 'Oak St', 'Maple Ave'];
const AMENITIES_LIST = ['Pet-Friendly', 'In-Unit Laundry', 'Parking', 'Pool', 'Gym', 'Air Conditioning', 'Dishwasher', 'Balcony', 'Rooftop Access', 'Doorman'];
const LEASE_OPTIONS = ['Month-to-Month', '6-Month', '12-Month', '24-Month'];
const PROPERTY_TYPES = ['Apartment', 'House', 'Condo', 'Studio', 'Townhouse', 'Loft'];
const UTILITIES = ['Water included', 'Electricity included', 'Gas included', 'Internet included', 'Trash included', 'Parking included'];
const RULES = ['No smoking', 'No pets', 'Quiet hours 10pm-8am', 'No waterbed', 'Lease required', 'Background check required'];
const FEATURES = ['Hardwood floors', 'Granite countertops', 'Stainless steel appliances', 'Large closets', 'High ceilings', 'Modern fixtures', 'Updated plumbing', 'New HVAC'];

const PROPERTY_IMAGES = [
  'https://media.istockphoto.com/id/587884890/photo/very-neat-american-house-with-gorgeous-outdoor-landscape.jpg?s=612x612&w=0&k=20&c=DmsUVxa66fwofs5jwU1GQAFzYN6yJGgJnsOdCsb2tJs=',
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
  'https://media.istockphoto.com/id/2155879397/photo/house-in-a-charming-neighborhood-with-stunning-sidewalk-landscaping.jpg?s=612x612&w=0&k=20&c=nQJOUoNb2RNev3QVNjIohcmxQABCTetCdgfnc8MV8sU=',
  'https://i.pinimg.com/236x/d8/ac/2b/d8ac2bcbe49dff150c55e9915abb7543.jpg',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0MD5lpJAWpilEaHtUUl8HyEAflQssombtHw&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9Iw9_KcoIl0smagNBRNM5Flj3vYGbmPiSrw&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJLCh5kc9QU22JddfqBVkO1sXCxLM0cRG8Vg&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsrWqm_dpg9NtM8n3R788P7O2UU2J3zYDZYw&s',
];

const DESCRIPTIONS = [
  'Luxurious modern apartment with stunning city views and premium finishes.',
  'Cozy studio in a vibrant neighborhood with excellent walkability.',
  'Spacious family home with updated kitchen and large backyard.',
  'Contemporary loft with exposed brick and floor-to-ceiling windows.',
  'Classic home with original hardwood floors and vintage charm.',
  'Modern condo with smart home features and energy efficiency.',
  'Charming residence with high ceilings and period details.',
  'Downtown apartment with rooftop access and urban lifestyle.',
  'Suburban home perfect for families with great schools nearby.',
  'Upscale penthouse with panoramic views and premium amenities.',
];

const CONTACT_NAMES = ['John Smith', 'Sarah Johnson', 'Mike Wilson', 'Emily Brown', 'David Lee', 'Jessica Martinez', 'Robert Taylor', 'Amanda White', 'Chris Anderson', 'Lauren Thomas'];
const CONTACT_EMAILS = ['contact@realty.com', 'info@property.com', 'agent@homes.com', 'hello@rentals.com', 'support@landlord.com'];

export const DUMMY_PROPERTIES: Property[] = Array.from({ length: 60 }).map((_, i) => {
  const city = CITIES[i % CITIES.length];
  const rent = 1500 + (Math.floor(Math.random() * 35) * 100);
  const beds = (i % 4) + 1;
  const imageIndex = i % PROPERTY_IMAGES.length;
  const descriptionIndex = i % DESCRIPTIONS.length;
  const typeIndex = i % PROPERTY_TYPES.length;
  const contactIndex = i % CONTACT_NAMES.length;
  const emailIndex = i % CONTACT_EMAILS.length;
  
  return {
    id: `prop-${i + 1}`,
    address: `${Math.floor(Math.random() * 9000) + 100} ${STREETS[i % STREETS.length]}`,
    location: city,
    rent: rent,
    bedrooms: beds,
    bathrooms: (i % 2 === 0) ? beds : beds + 0.5,
    lease_term: LEASE_OPTIONS[i % LEASE_OPTIONS.length],
    amenities: AMENITIES_LIST.filter(() => Math.random() > 0.4),
    image_url: PROPERTY_IMAGES[imageIndex],
    description: `${DESCRIPTIONS[descriptionIndex]} Located in the heart of ${city}, this ${beds}-bedroom property offers the perfect balance of comfort and convenience.`,
    created_at: new Date().toISOString(),
    sqft: 800 + Math.floor(Math.random() * 2200),
    yearBuilt: 1980 + Math.floor(Math.random() * 45),
    type: PROPERTY_TYPES[typeIndex],
    utilities: UTILITIES.filter(() => Math.random() > 0.5),
    rules: RULES.filter(() => Math.random() > 0.5),
    contactPerson: CONTACT_NAMES[contactIndex],
    contactPhone: `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    contactEmail: CONTACT_EMAILS[emailIndex],
    images: [PROPERTY_IMAGES[imageIndex], PROPERTY_IMAGES[(imageIndex + 1) % PROPERTY_IMAGES.length], PROPERTY_IMAGES[(imageIndex + 2) % PROPERTY_IMAGES.length]],
    features: FEATURES.filter(() => Math.random() > 0.4),
  };
});
