import { MapPin, Bed, Bath, Calendar, ExternalLink } from 'lucide-react';
import { Property } from '../types/property';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
}

const AMENITY_ICONS: Record<string, string> = {
  'Pet-Friendly': '🐾',
  'In-Unit Laundry': '🧺',
  'Parking': '🅿️',
  'Pool': '🏊',
  'Gym': '💪',
  'Air Conditioning': '❄️',
  'Dishwasher': '🍽️',
  'Balcony': '🌆',
};

export default function PropertyCard({ property, onViewDetails }: PropertyCardProps) {
  return (
    <div className="group overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
        {property.image_url ? (
          <img
            src={property.image_url}
            alt={property.address}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="text-center">
              <MapPin className="mx-auto mb-2 h-16 w-16 text-gray-400" />
              <p className="font-medium text-gray-500">Property Image</p>
            </div>
          </div>
        )}
        <div className="absolute right-4 top-4 rounded-full bg-white px-3 py-1.5 shadow-md">
          <span className="text-lg font-bold text-blue-600">${property.rent.toLocaleString()}/mo</span>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3 flex items-start justify-between">
          <div className="flex-1">
            <h3 className="mb-1 line-clamp-1 text-xl font-bold text-gray-900">
              {property.address}
            </h3>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="mr-1 h-4 w-4" />
              <span>{property.location}</span>
            </div>
          </div>
        </div>

        <div className="mb-4 flex items-center gap-4 border-y border-gray-200 py-3">
          <div className="flex items-center gap-1.5 text-gray-700">
            <Bed className="h-5 w-5 text-blue-600" />
            <span className="font-semibold">{property.bedrooms}</span>
            <span className="text-sm text-gray-500">Bed</span>
          </div>
          <div className="h-6 w-px bg-gray-300"></div>
          <div className="flex items-center gap-1.5 text-gray-700">
            <Bath className="h-5 w-5 text-blue-600" />
            <span className="font-semibold">{property.bathrooms}</span>
            <span className="text-sm text-gray-500">Bath</span>
          </div>
          <div className="h-6 w-px bg-gray-300"></div>
          <div className="flex items-center gap-1.5 text-gray-700">
            <Calendar className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium">{property.lease_term}</span>
          </div>
        </div>

        {property.amenities && property.amenities.length > 0 && (
          <div className="mb-4">
            <p className="mb-2 text-xs font-semibold uppercase text-gray-500">Amenities</p>
            <div className="flex flex-wrap gap-2">
              {property.amenities.slice(0, 6).map((amenity, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
                >
                  {AMENITY_ICONS[amenity] && (
                    <span className="text-sm">{AMENITY_ICONS[amenity]}</span>
                  )}
                  {amenity}
                </span>
              ))}
              {property.amenities.length > 6 && (
                <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                  +{property.amenities.length - 6} more
                </span>
              )}
            </div>
          </div>
        )}

        {property.description && (
          <p className="mb-4 line-clamp-2 text-sm text-gray-600">
            {property.description}
          </p>
        )}

        <button
          onClick={() => onViewDetails(property)}
          className="group flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          View Details
          <ExternalLink className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}
