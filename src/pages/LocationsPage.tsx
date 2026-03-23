import { useState, useMemo } from 'react';
import { MapPin, Navigation, Search, Map as MapIcon, ChevronRight, LocateFixed, Loader2, Truck, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { regionData, locationCoordinates, calculateDistance } from '../data/locations';

function LocationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [postcode, setPostcode] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [nearestMessage, setNearestMessage] = useState<{ type: 'success' | 'warning' | 'error', text: string, nearestLocations?: { city: string, dist: number }[] } | null>(null);

  const findNearestCenters = (lat: number, lng: number) => {
    const distances = Object.entries(locationCoordinates).map(([city, coords]) => ({
      city,
      dist: calculateDistance(lat, lng, coords.lat, coords.lng)
    })).sort((a, b) => a.dist - b.dist);

    const nearest = distances[0];
    if (nearest.dist > 25) {
      setNearestMessage({ type: 'warning', text: `Sorry, we don't have a centre exactly at your location. Here are the nearest options:`, nearestLocations: distances.slice(0, 4) });
      setSelectedRegion('All Regions');
      setSearchQuery('');
    } else {
      setNearestMessage({ type: 'success', text: `Found a centre near you in ${nearest.city} (${nearest.dist.toFixed(1)} miles away).` });
      setSelectedRegion('All Regions');
      setSearchQuery('');
      setSelectedLocation(nearest.city);
    }
  };

  const handleDetectLocation = () => {
    setIsLocating(true);
    setNearestMessage(null);
    if (!navigator.geolocation) {
      setNearestMessage({ type: 'error', text: 'Geolocation is not supported by your browser.' });
      setIsLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => { findNearestCenters(position.coords.latitude, position.coords.longitude); setIsLocating(false); },
      () => { setNearestMessage({ type: 'error', text: 'Unable to retrieve your location. Check browser permissions.' }); setIsLocating(false); }
    );
  };

  const handlePostcodeSearch = async () => {
    if (!postcode.trim()) return;
    setIsLocating(true);
    setNearestMessage(null);
    try {
      const res = await fetch(`https://api.postcodes.io/postcodes/${postcode.replace(/\s+/g, '')}`);
      const data = await res.json();
      if (data.status === 200) {
        findNearestCenters(data.result.latitude, data.result.longitude);
      } else {
        setNearestMessage({ type: 'error', text: 'Invalid UK postcode or location not found.' });
      }
    } catch {
      setNearestMessage({ type: 'error', text: 'Error fetching location data. Please try again.' });
    } finally {
      setIsLocating(false);
    }
  };

  const filteredLocations = useMemo(() => {
    let result = regionData;
    if (selectedRegion !== 'All Regions') result = result.filter(r => r.name === selectedRegion);
    let locations = result.flatMap(r => r.locations);
    if (searchQuery.trim()) locations = locations.filter(loc => loc.toLowerCase().includes(searchQuery.toLowerCase()));
    return locations.sort((a, b) => a.localeCompare(b));
  }, [searchQuery, selectedRegion]);

  const mapQuery = selectedLocation ? `${selectedLocation}, UK` : 'United Kingdom';

  const totalLocations = regionData.reduce((acc, r) => acc + r.locations.length, 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 py-12 sm:py-16 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[url('https://res.cloudinary.com/dpkcimnb2/image/upload/v1774188955/uk-map-locations_jqz5b9.png')] bg-cover bg-center mix-blend-overlay" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
            <MapPin className="w-4 h-4 text-red-400" />
            Nationwide Repair Network
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
            Find Your Nearest<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-500">Repair Centre</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light max-w-xl mx-auto mb-6">
            Search our network of over {totalLocations}+ locations across the UK for fast, expert device repairs.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
            {[
              { value: `${totalLocations}+`, label: 'UK Locations' },
              { value: '30 min', label: 'Average Repair' },
              { value: '6 Month', label: 'Warranty' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-black text-red-400">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Interactive Section */}
      <section className="py-12 bg-white flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col lg:flex-row rounded-3xl border border-gray-200 shadow-xl overflow-hidden" style={{ height: '820px' }}>

            {/* Left Panel */}
            <div className="w-full lg:w-[440px] xl:w-[500px] flex flex-col border-b lg:border-b-0 lg:border-r border-gray-200 bg-white flex-shrink-0">

              {/* Panel Header */}
              <div className="p-6 border-b border-gray-100 bg-gray-50/80">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                    <MapIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-gray-900">Our Locations</h2>
                    <p className="text-xs text-gray-400">{filteredLocations.length} of {totalLocations} centres</p>
                  </div>
                </div>

                {/* Postcode + Detect */}
                <div className="flex gap-2 mb-4">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Enter postcode e.g. PR1 2EE"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handlePostcodeSearch()}
                      className="block w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <button
                    onClick={handlePostcodeSearch}
                    disabled={isLocating || !postcode.trim()}
                    className="px-4 py-2.5 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-40"
                  >
                    Find
                  </button>
                  <button
                    onClick={handleDetectLocation}
                    disabled={isLocating}
                    title="Detect My Location"
                    className="p-2.5 bg-red-50 border border-red-200 text-red-600 rounded-xl hover:bg-red-100 transition-colors disabled:opacity-40 flex items-center justify-center"
                  >
                    {isLocating ? <Loader2 className="w-5 h-5 animate-spin" /> : <LocateFixed className="w-5 h-5" />}
                  </button>
                </div>

                {/* Nearest Message */}
                {nearestMessage && (
                  <div className={`p-4 rounded-2xl text-sm mb-4 border ${
                    nearestMessage.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
                    nearestMessage.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900' :
                    'bg-red-50 border-red-200 text-red-800'
                  }`}>
                    <div className="flex items-start gap-2 mb-2">
                      {nearestMessage.type === 'success' && <CheckCircle className="w-4 h-4 mt-0.5 shrink-0 text-green-600" />}
                      {nearestMessage.type === 'warning' && <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />}
                      {nearestMessage.type === 'error' && <XCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />}
                      <p className="font-semibold leading-snug">{nearestMessage.text}</p>
                    </div>
                    {nearestMessage.nearestLocations && (
                      <div className="flex flex-col gap-1.5 mt-3">
                        {nearestMessage.nearestLocations.map(loc => (
                          <button
                            key={loc.city}
                            onClick={() => { setSelectedLocation(loc.city); setNearestMessage(null); }}
                            className="text-left px-3 py-2 bg-white rounded-xl border border-amber-200 hover:border-amber-400 hover:bg-amber-50 transition-all flex justify-between items-center"
                          >
                            <span className="font-bold text-gray-900">{loc.city}</span>
                            <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-lg">{loc.dist.toFixed(1)} mi</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Search + Region */}
                <div className="flex flex-col gap-2">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search by city e.g. Manchester…"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="block w-full pl-11 pr-12 py-2.5 border border-gray-200 rounded-xl text-sm bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs text-gray-400 hover:text-gray-600 font-semibold">
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select
                      value={selectedRegion}
                      onChange={(e) => setSelectedRegion(e.target.value)}
                      className="block w-full pl-11 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none cursor-pointer transition-all"
                    >
                      <option value="All Regions">All Regions</option>
                      {regionData.map(r => <option key={r.name} value={r.name}>{r.name}</option>)}
                    </select>
                    <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 rotate-90 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Locations List */}
              <div className="flex-1 overflow-y-auto p-3">
                {filteredLocations.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    {filteredLocations.map((location) => {
                      const isSelected = selectedLocation === location;
                      return (
                        <button
                          key={location}
                          onClick={() => setSelectedLocation(location)}
                          className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-150 flex items-center justify-between group ${
                            isSelected
                              ? 'bg-red-600 shadow-md shadow-red-100'
                              : 'hover:bg-gray-50 hover:shadow-sm bg-white border border-transparent hover:border-gray-100'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <MapPin className={`w-4 h-4 shrink-0 ${isSelected ? 'text-red-200' : 'text-gray-300 group-hover:text-red-400'}`} />
                            <span className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-gray-700 group-hover:text-gray-900'}`}>{location}</span>
                          </div>
                          <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-red-200 translate-x-1' : 'text-gray-300 group-hover:text-gray-500'}`} />
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-16 px-4">
                    <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Search className="w-7 h-7 text-gray-300" />
                    </div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1">No locations found</h3>
                    <p className="text-xs text-gray-400">Try adjusting your search or filter</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel: Map */}
            <div className="flex-1 bg-gray-100 relative min-h-[400px] lg:min-h-0">
              <iframe
                title={`Map of ${mapQuery}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
              {/* Overlay when nothing selected */}
              {!selectedLocation && (
                <div className="absolute inset-0 pointer-events-none flex items-end justify-center pb-8">
                  <div className="bg-white/95 backdrop-blur-sm px-6 py-3.5 rounded-2xl shadow-lg text-sm font-semibold text-gray-700 border border-gray-200 flex items-center gap-2 pointer-events-auto">
                    <MapPin className="w-4 h-4 text-red-500" />
                    Select a location from the list to zoom in
                  </div>
                </div>
              )}
              {/* Selected badge */}
              {selectedLocation && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-none">
                  <div className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-2xl shadow-lg text-sm font-bold text-red-600 border border-red-100 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {selectedLocation}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Postal Repair CTA */}
      <section className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 py-20 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-red-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex w-16 h-16 bg-red-600 rounded-2xl items-center justify-center mb-6 shadow-xl">
            <Truck className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-black text-white mb-4">Not Near a Store?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            No problem — our premium postal repair service covers the entire UK. Box it up, ship it, and we'll return it good as new.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-repair" className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200">
              Book Postal Repair
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 transition-all duration-200">
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default LocationsPage;
