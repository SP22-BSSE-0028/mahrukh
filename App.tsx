import { useState, useEffect } from 'react';
import { Home, Loader2, AlertCircle } from 'lucide-react';
import RentalCriteriaForm from './components/RentalCriteriaForm';
import PropertyCard from './components/PropertyCard';
import PropertyDetail from './components/PropertyDetail';
import { Property, RentalCriteria } from './types/property';
import { searchProperties } from './lib/propertyService';

// 💡 Initial criteria to populate the search and fetch results on first load
const INITIAL_CRITERIA: RentalCriteria = {
  location: '',
  minRent: 0,
  maxRent: Infinity,
  bedrooms: 1,
  leaseTerm: '',
  amenities: [],
};

function App() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentCriteria, setCurrentCriteria] = useState<RentalCriteria>(INITIAL_CRITERIA);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // 💡 EXECUTE SEARCH: Now uses the imported service function
  const executeSearch = async (criteria: RentalCriteria) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const results = await searchProperties(criteria);
      setProperties(results);
    } catch (err) {
      console.error('Error filtering properties:', err);
      setError('An error occurred while filtering properties.');
      setProperties([]);
    } finally {
      setIsLoading(false);
    }
  };

  // 1. Initial Data Fetch on Mount
  useEffect(() => {
    executeSearch(INITIAL_CRITERIA);
    setHasSearched(true); // Treat the initial load as the first 'search'
  }, []);

  // 2. Handler function passed to the form
  const handleFormSearch = (criteria: RentalCriteria) => {
    setHasSearched(true);
    setCurrentCriteria(criteria); // Update criteria for potential future use
    executeSearch(criteria);
  };

  const handleViewDetails = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleBack = () => {
    setSelectedProperty(null);
  };

  if (selectedProperty) {
    return <PropertyDetail property={selectedProperty} onBack={handleBack} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <Home className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">RentalFinder</h1>
              <p className="text-gray-600 text-sm">Discover your perfect home</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <RentalCriteriaForm 
            onSearch={handleFormSearch} 
            isLoading={isLoading} 
            initialCriteria={currentCriteria} 
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Error</h3>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
            <p className="text-gray-600 font-medium">Searching for properties...</p>
          </div>
        )}

        {!isLoading && hasSearched && properties.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Home className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No Properties Found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              We couldn't find any rentals matching all your criteria. Try adjusting your filters or expanding your search area.
            </p>
          </div>
        )}

        {!isLoading && properties.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {properties.length} {properties.length === 1 ? 'Property' : 'Properties'} Found
              </h2>
              <p className="text-gray-600">Showing best matches</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map(property => (
                <PropertyCard 
                  key={property.id} 
                  property={property}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            Find your dream rental property with RentalFinder
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;