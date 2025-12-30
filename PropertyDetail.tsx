import { ArrowLeft, MapPin, Bed, Bath, Ruler, Calendar, Phone, Mail, User, CheckCircle, AlertCircle } from 'lucide-react';
import { Property } from '../types/property';

interface PropertyDetailProps {
  property: Property;
  onBack: () => void;
}

const AMENITY_ICONS: Record<string, string> = {
  'Pet-Friendly': '🐾', 'In-Unit Laundry': '🧺', 'Parking': '🅿️',
  'Pool': '🏊', 'Gym': '💪', 'Air Conditioning': '❄️',
  'Dishwasher': '🍽️', 'Balcony': '🌆', 'Rooftop Access': '🌆', 'Doorman': '👔',
};

export default function PropertyDetail({ property, onBack }: PropertyDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <ArrowLeft className="w-6 h-6 text-gray-900" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{property.address}</h1>
            <p className="text-gray-600 flex items-center gap-1">
              <MapPin className="w-4 h-4" /> {property.location}
            </p>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Image Gallery */}
          <div className="lg:col-span-2">
            <div className="relative h-96 bg-gray-200 rounded-xl overflow-hidden">
              <img
                src={property.images[currentImageIndex]}
                alt={property.address}
                className="w-full h-full object-cover"
              />
              {property.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
                  >
                    ❮
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100"
                  >
                    ❯
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {property.images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-2 h-2 rounded-full ${idx === currentImageIndex ? 'bg-white' : 'bg-gray-400'}`}
                      />
                    ))}
                  </div>
                </>
              )}
              <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-lg shadow">
                <span className="text-2xl font-bold text-blue-600">${property.rent.toLocaleString()}</span>
                <span className="text-gray-600 text-sm">/month</span>
              </div>
            </div>

            {/* Key Details */}
            <div className="mt-8 bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-bold mb-4">Property Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Bed className="w-5 h-5" /> Bedrooms
                  </div>
                  <p className="text-2xl font-bold">{property.bedrooms}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Bath className="w-5 h-5" /> Bathrooms
                  </div>
                  <p className="text-2xl font-bold">{property.bathrooms}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Ruler className="w-5 h-5" /> Square Feet
                  </div>
                  <p className="text-2xl font-bold">{property.sqft.toLocaleString()}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-gray-600 mb-2">
                    <Calendar className="w-5 h-5" /> Year Built
                  </div>
                  <p className="text-2xl font-bold">{property.yearBuilt}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6 bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-bold mb-4">About This Property</h2>
              <p className="text-gray-700 leading-relaxed">{property.description}</p>
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-gray-700"><strong>Property Type:</strong> {property.type}</p>
                <p className="text-gray-700"><strong>Lease Term:</strong> {property.lease_term}</p>
              </div>
            </div>

            {/* Features */}
            {property.features.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow p-6">
                <h2 className="text-xl font-bold mb-4">Features</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {property.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Amenities */}
            <div className="mt-6 bg-white rounded-xl shadow p-6">
              <h2 className="text-xl font-bold mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-3">
                {property.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <span className="text-lg">{AMENITY_ICONS[amenity] || '✨'}</span>
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Utilities */}
            {property.utilities.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow p-6">
                <h2 className="text-xl font-bold mb-4">Utilities Included</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {property.utilities.map((utility) => (
                    <div key={utility} className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{utility}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Rules */}
            {property.rules.length > 0 && (
              <div className="mt-6 bg-white rounded-xl shadow p-6">
                <h2 className="text-xl font-bold mb-4">House Rules</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {property.rules.map((rule) => (
                    <div key={rule} className="flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                      <span className="text-gray-700">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">Contact Landlord</h2>
              
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{property.contactPerson}</p>
                    <p className="text-sm text-gray-600">Property Owner</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6 border-b pb-6">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <a href={`tel:${property.contactPhone}`} className="text-blue-600 hover:underline font-medium">
                      {property.contactPhone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <a href={`mailto:${property.contactEmail}`} className="text-blue-600 hover:underline font-medium break-all">
                      {property.contactEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold">
                  Schedule a Tour
                </button>
                <button className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition font-semibold">
                  Send Message
                </button>
                <button className="w-full border border-gray-300 text-gray-900 py-3 rounded-lg hover:bg-gray-50 transition font-semibold">
                  Save Property
                </button>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
                <p className="mb-2">📍 Listed on {new Date(property.created_at).toLocaleDateString()}</p>
                <p>ID: {property.id}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

import React from 'react';