import { Property, RentalCriteria } from '../types/property';
import { DUMMY_PROPERTIES } from '../data/propertyDatabase';

export const searchProperties = async (criteria: RentalCriteria): Promise<Property[]> => {
  await new Promise(resolve => setTimeout(resolve, 600));

  return DUMMY_PROPERTIES.filter(property => {
    const matchesLocation = !criteria.location || 
      property.location.toLowerCase().includes(criteria.location.toLowerCase()) ||
      property.address.toLowerCase().includes(criteria.location.toLowerCase());
    
    const matchesMinRent = property.rent >= criteria.minRent;
    const matchesMaxRent = criteria.maxRent === Infinity ? true : property.rent <= criteria.maxRent;
    const matchesBedrooms = property.bedrooms >= criteria.bedrooms;
    const matchesLease = !criteria.leaseTerm || property.lease_term === criteria.leaseTerm;
    
    const matchesAmenities = criteria.amenities.every(amenity => 
      property.amenities.includes(amenity)
    );

    return matchesLocation && matchesMinRent && matchesMaxRent && matchesBedrooms && matchesLease && matchesAmenities;
  });
};

export const getPropertyById = (id: string): Property | undefined => {
  return DUMMY_PROPERTIES.find(property => property.id === id);
};