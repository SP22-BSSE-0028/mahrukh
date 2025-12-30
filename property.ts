export interface Property {
  id: string;
  address: string;
  location: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  lease_term: string;
  amenities: string[];
  image_url: string;
  description: string;
  created_at: string;
  sqft: number;
  yearBuilt: number;
  type: string;
  utilities: string[];
  rules: string[];
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  images: string[];
  features: string[];
}

export interface RentalCriteria {
  location: string;
  minRent: number;
  maxRent: number;
  bedrooms: number;
  leaseTerm: string;
  amenities: string[];
}
