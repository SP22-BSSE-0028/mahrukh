import { useState, useEffect } from 'react';
import { Search, DollarSign, Home, Calendar, Check } from 'lucide-react';
import { RentalCriteria } from '../types/property';

interface RentalCriteriaFormProps {
  onSearch: (criteria: RentalCriteria) => void;
  isLoading: boolean;
  // 💡 ADDED: Prop for setting initial form state
  initialCriteria: RentalCriteria; 
}

const AMENITIES_OPTIONS = [
  'Pet-Friendly',
  'In-Unit Laundry',
  'Parking',
  'Pool',
  'Gym',
  'Air Conditioning',
  'Dishwasher',
  'Balcony',
];

const LEASE_TERMS = [
  { value: '', label: 'Any' },
  { value: 'Month-to-Month', label: 'Month-to-Month' },
  { value: '6-Month', label: '6-Month' },
  { value: '12-Month', label: '12-Month (1 Year)' },
  { value: '24-Month', label: '24-Month (2 Years)' },
];

// 💡 DESTRUCTURE initialCriteria from props
export default function RentalCriteriaForm({ onSearch, isLoading, initialCriteria }: RentalCriteriaFormProps) {
  // 💡 UPDATED: Set initial state from props
  const [location, setLocation] = useState(initialCriteria.location);
  const [minRent, setMinRent] = useState(initialCriteria.minRent > 0 ? initialCriteria.minRent.toString() : '');
  const [maxRent, setMaxRent] = useState(initialCriteria.maxRent !== Infinity ? initialCriteria.maxRent.toString() : '');
  const [bedrooms, setBedrooms] = useState(initialCriteria.bedrooms.toString());
  const [leaseTerm, setLeaseTerm] = useState(initialCriteria.leaseTerm);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(initialCriteria.amenities);

  // 💡 ADDED: Use useEffect to sync state if initialCriteria changes (e.g., when resetting the form or loading new default criteria)
  useEffect(() => {
    setLocation(initialCriteria.location);
    setMinRent(initialCriteria.minRent > 0 ? initialCriteria.minRent.toString() : '');
    setMaxRent(initialCriteria.maxRent !== Infinity ? initialCriteria.maxRent.toString() : '');
    setBedrooms(initialCriteria.bedrooms.toString());
    setLeaseTerm(initialCriteria.leaseTerm);
    setSelectedAmenities(initialCriteria.amenities);
  }, [initialCriteria]);


  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location,
      minRent: minRent ? parseFloat(minRent) : 0,
      maxRent: maxRent ? parseFloat(maxRent) : Infinity,
      bedrooms: parseInt(bedrooms),
      leaseTerm,
      amenities: selectedAmenities,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl bg-white p-8 shadow-xl">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-900">Find Your Perfect Rental</h2>
        <p className="mt-1 text-gray-600">Search through available properties that match your needs</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Location
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter city, neighborhood, or ZIP code"
              className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 transition focus:border-transparent focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Minimum Rent
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <input
              type="number"
              value={minRent}
              onChange={(e) => setMinRent(e.target.value)}
              placeholder="No minimum"
              min="0"
              step="50"
              className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 transition focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Maximum Rent
          </label>
          <div className="relative">
            <DollarSign className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <input
              type="number"
              value={maxRent}
              onChange={(e) => setMaxRent(e.target.value)}
              placeholder="No maximum"
              min="0"
              step="50"
              className="w-full rounded-lg border border-gray-300 py-3 pl-11 pr-4 transition focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Bedrooms
          </label>
          <div className="relative">
            <Home className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <select
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 transition focus:border-transparent focus:ring-2 focus:ring-blue-500"
            >
              <option value="1">1+ Bedroom</option>
              <option value="2">2+ Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Lease Term
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
            <select
              value={leaseTerm}
              onChange={(e) => setLeaseTerm(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 transition focus:border-transparent focus:ring-2 focus:ring-blue-500"
            >
              {LEASE_TERMS.map(term => (
                <option key={term.value} value={term.value}>
                  {term.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="mb-3 block text-sm font-semibold text-gray-700">
          Amenities
        </label>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {AMENITIES_OPTIONS.map(amenity => (
            <button
              key={amenity}
              type="button"
              onClick={() => toggleAmenity(amenity)}
              className={`relative rounded-lg border-2 px-4 py-2.5 text-sm font-medium transition-all ${
                selectedAmenities.includes(amenity)
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
              }`}
            >
              {selectedAmenities.includes(amenity) && (
                <Check className="absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 transform" />
              )}
              <span className={selectedAmenities.includes(amenity) ? 'pr-5' : ''}>
                {amenity}
              </span>
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 py-4 font-semibold text-white shadow-lg transition-all hover:from-blue-700 hover:to-blue-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Search className="h-5 w-5" />
        {isLoading ? 'Searching...' : 'Search Rentals'}
      </button>
    </form>
  );
}