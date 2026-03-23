import { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  ChevronRight,
  Store,
  MapPin,
  Clock,
  Calendar,
  CheckCircle,
  ArrowLeft,
  Smartphone,
  Star,
  Navigation,
  Phone,
  Mail,
  Clock3,
  CreditCard,
  Shield,
  User,
  FileText,
  Printer,
  Search,
  Map as MapIcon,
  LocateFixed,
  Loader2,
  AlertTriangle,
  XCircle
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { regionData, locationCoordinates, calculateDistance } from '../data/locations';
import { CartItem } from '../contexts/CartContext';

// Store locations data
const stores = [
  {
    id: 'preston',
    name: 'Preston',
    badge: 'Flagship Store',
    address: '117 Friargate, Preston, PR1 2EE',
    phone: '0333 224 4018',
    hours: { weekday: 'Mon–Fri: 9am–6pm', weekend: 'Sat: 10am–4pm, Sun: Closed' },
    distance: '0.5 miles',
    tags: ['Walk-ins welcome', 'Express repairs', 'Parking nearby', 'Free Wi-Fi'],
    rating: 4.9,
    reviews: 211,
    color: 'from-red-600 to-red-500',
  },
  {
    id: 'manchester',
    name: 'Manchester',
    badge: 'City Centre',
    address: '42 Market Street, Manchester, M1 1WR',
    phone: '0333 224 4018',
    hours: { weekday: 'Mon–Fri: 9am–7pm', weekend: 'Sat–Sun: 10am–5pm' },
    distance: '2.1 miles',
    tags: ['Walk-ins welcome', 'Express repairs', 'Wheelchair accessible', 'Free Wi-Fi'],
    rating: 4.8,
    reviews: 156,
    color: 'from-gray-800 to-gray-700',
  },
  {
    id: 'liverpool',
    name: 'Liverpool',
    badge: 'City Centre',
    address: '15 Church Street, Liverpool, L1 1DA',
    phone: '0333 224 4018',
    hours: { weekday: 'Mon–Fri: 9am–6pm', weekend: 'Sat: 10am–5pm, Sun: Closed' },
    distance: '3.4 miles',
    tags: ['Walk-ins welcome', 'Express repairs'],
    rating: 4.7,
    reviews: 89,
    color: 'from-blue-700 to-blue-600',
  },
  {
    id: 'bolton',
    name: 'Bolton',
    badge: 'Town Centre',
    address: '28 Deansgate, Bolton, BL1 1BF',
    phone: '0333 224 4018',
    hours: { weekday: 'Mon–Fri: 9am–6pm', weekend: 'Sat: 10am–4pm, Sun: Closed' },
    distance: '5.2 miles',
    tags: ['Walk-ins welcome', 'Express repairs', 'Parking nearby'],
    rating: 4.8,
    reviews: 124,
    color: 'from-purple-700 to-purple-600',
  }
];

// Time slots
const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
];

export default function VisitUsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const stateData = location.state || {};
  const cartItems = stateData.cartItems || [];
  
  // For backward compatibility with single repair data
  const singleRepairData = stateData.device ? stateData : null;
  const repairItems = cartItems.length > 0 ? cartItems : (singleRepairData ? [singleRepairData] : []);

  const [currentStep, setCurrentStep] = useState(3);
  const [selectedStore, setSelectedStore] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [postcode, setPostcode] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [nearestMessage, setNearestMessage] = useState<{ type: 'success' | 'warning' | 'error', text: string, nearestLocations?: { city: string, dist: number }[] } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [customerDetails, setCustomerDetails] = useState({
    firstName: '', lastName: '', email: '', phone: '', notes: ''
  });
  const [bookingComplete, setBookingComplete] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  // Location search functions (from LocationsPage)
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

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-GB', { weekday: 'short' }),
        dayNum: date.getDate(),
        month: date.toLocaleDateString('en-GB', { month: 'short' }),
        isWeekend: date.getDay() === 0 || date.getDay() === 6,
        isToday: i === 0,
      });
    }
    return dates;
  };

  const availableDates = generateDates();

  const steps = [
    { num: 1, label: 'Select device', complete: true },
    { num: 2, label: 'Select repair', complete: true },
    { num: 3, label: 'Select store', active: currentStep === 3, complete: currentStep > 3 },
    { num: 4, label: 'Select date', active: currentStep === 4, complete: currentStep > 4 },
    { num: 5, label: 'Book repair', active: currentStep === 5, complete: bookingComplete },
  ];

  const goStep = (s: number) => { setCurrentStep(s); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleStoreSelect = (storeId: string) => {
    setSelectedStore(storeId);
    goStep(4);
  };

  const handleDateTimeContinue = () => {
    if (selectedDate && selectedTime) goStep(5);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'RMP-' + Math.random().toString(36).substr(2, 6).toUpperCase();
    setBookingReference(ref);
    setBookingComplete(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedStoreDetails = stores.find(s => s.id === selectedStore);

  const formattedDate = selectedDate
    ? new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
    : '';

  useEffect(() => {
    if (repairItems.length === 0) navigate('/book-repair');
  }, [repairItems, navigate]);

  if (repairItems.length === 0) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      {/* Progress Bar */}
      <div className="bg-blue-100/40 border-b border-blue-200/50 py-3 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center gap-2 sm:gap-6 text-[11px] md:text-sm font-bold">
          {steps.map((step, i) => (
            <span key={step.num} className="flex items-center gap-2 sm:gap-6">
              <span className={`whitespace-nowrap ${step.complete && !step.active ? 'text-green-600' : step.active ? 'text-red-500' : 'text-gray-400'}`}>
                {step.complete && !step.active && <CheckCircle className="w-3.5 h-3.5 inline mr-1" />}
                {step.num} {step.label}
              </span>
              {i < steps.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-gray-400" />}
            </span>
          ))}
        </div>
      </div>

      <main className="flex-1 w-full pb-24">

        {/* Hero */}
        <section className="text-center pt-12 pb-8 px-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mb-5 shadow-lg shadow-red-200">
            <Store className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-red-500 mb-3">Visit Us — Book Your Repair{repairItems.length > 1 ? 's' : ''}</h1>
          <p className="text-sm font-semibold text-gray-600 max-w-xl mx-auto mb-4 leading-relaxed">
            Select your nearest store, pick a date and time, and our expert technicians will have your device{repairItems.length > 1 ? 's' : ''} fixed fast.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {repairItems.map((item: CartItem, index: number) => (
              <div key={index} className="inline-flex items-center gap-3 bg-white px-4 py-3 rounded-2xl border border-red-200 shadow-sm">
                <Smartphone className="w-4 h-4 text-red-500" />
                <span className="font-bold text-gray-900 text-sm">{item.device}</span>
                <span className="text-gray-300">|</span>
                <span className="font-semibold text-gray-700 text-sm">{item.repair}</span>
                <span className="text-gray-300">|</span>
                <span className="font-black text-red-600 text-sm">{item.price}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── STEP 3: Select Store (LocationsPage Style) ── */}
        {currentStep === 3 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row rounded-3xl border border-gray-200 shadow-xl overflow-hidden" style={{ height: '600px' }}>

              {/* Left Panel - Location Search & List */}
              <div className="w-full lg:w-[440px] xl:w-[500px] flex flex-col border-b lg:border-b-0 lg:border-r border-gray-200 bg-white flex-shrink-0">

                {/* Panel Header */}
                <div className="p-6 border-b border-gray-100 bg-gray-50/80">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                      <MapIcon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-black text-gray-900">Select Store</h2>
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
                            onClick={() => {
                              setSelectedLocation(location);
                              setSelectedStore(location);
                            }}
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

            {/* Continue Button */}
            {selectedLocation && (
              <div className="text-center pt-6">
                <button
                  onClick={() => goStep(4)}
                  className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
                >
                  Continue to Date & Time
                </button>
              </div>
            )}
          </section>
        )}

        {/* ── STEP 4: Date & Time ── */}
        {currentStep === 4 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <button onClick={() => goStep(3)} className="mb-6 flex items-center gap-2 text-gray-500 hover:text-red-600 font-semibold transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to store selection
            </button>

            {/* Selected store reminder */}
            <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-2xl px-6 py-4 mb-6 flex items-center gap-4 shadow-lg">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white/80 text-xs font-semibold uppercase tracking-widest">Selected Store</p>
                <p className="text-white font-black text-lg">{selectedLocation}</p>
                <p className="text-white/70 text-sm">Repair Centre</p>
              </div>
              <button onClick={() => goStep(3)} className="text-white/70 hover:text-white text-xs font-bold underline underline-offset-2 flex-shrink-0">
                Change
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Date + Time — wide column */}
              <div className="md:col-span-2 space-y-6">

                {/* Date picker */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-red-600 to-red-500 px-5 py-4 flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-white" />
                    <h2 className="text-white font-black">Select a Date</h2>
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                      {availableDates.map((d) => (
                        <button
                          key={d.date}
                          onClick={() => { setSelectedDate(d.date); setSelectedTime(''); }}
                          className={`flex flex-col items-center justify-center py-2.5 rounded-xl border-2 transition-all duration-200 ${
                            selectedDate === d.date
                              ? 'border-red-500 bg-red-600 text-white shadow-lg shadow-red-200'
                              : d.isWeekend
                              ? 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                              : 'border-gray-200 bg-white hover:border-red-300 hover:bg-red-50 text-gray-700'
                          }`}
                          disabled={d.isWeekend}
                        >
                          <span className="text-[9px] sm:text-[10px] uppercase font-bold">{d.day}</span>
                          <span className="text-base sm:text-lg font-black leading-tight">{d.dayNum}</span>
                          <span className="text-[9px] sm:text-[10px]">{d.month}</span>
                          {d.isToday && <span className="text-[8px] font-black uppercase mt-0.5 text-red-400">Today</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Time slots */}
                {selectedDate && (
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-5 py-4 flex items-center gap-3">
                      <Clock3 className="w-5 h-5 text-white" />
                      <h2 className="text-white font-black">Select a Time Slot</h2>
                      <span className="ml-auto text-gray-400 text-xs">{formattedDate}</span>
                    </div>
                    <div className="p-5">
                      {/* Morning */}
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Morning</p>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-5">
                        {timeSlots.filter(t => parseInt(t) < 12).map((t) => (
                          <button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`py-2.5 px-3 rounded-xl border-2 font-bold text-sm transition-all duration-200 ${
                              selectedTime === t
                                ? 'border-red-500 bg-red-600 text-white shadow-md'
                                : 'border-gray-200 bg-white hover:border-red-300 hover:bg-red-50 text-gray-700'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      {/* Afternoon */}
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Afternoon</p>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {timeSlots.filter(t => parseInt(t) >= 12).map((t) => (
                          <button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`py-2.5 px-3 rounded-xl border-2 font-bold text-sm transition-all duration-200 ${
                              selectedTime === t
                                ? 'border-red-500 bg-red-600 text-white shadow-md'
                                : 'border-gray-200 bg-white hover:border-red-300 hover:bg-red-50 text-gray-700'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-4">
                {/* Mini repair summary */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-red-600 to-red-500 px-4 py-3 flex items-center gap-3">
                    <Smartphone className="w-4 h-4 text-white" />
                    <p className="text-white font-black text-sm">Your Repair{repairItems.length > 1 ? 's' : ''}</p>
                  </div>
                  <div className="p-4 space-y-4">
                    {repairItems.map((item: CartItem, index: number) => (
                      <div key={index} className={`${index > 0 ? 'border-t border-gray-100 pt-3' : ''}`}>
                        <div>
                          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Device</p>
                          <p className="font-bold text-gray-900 text-sm">{item.device}</p>
                        </div>
                        <div className="mt-2">
                          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Repair</p>
                          <p className="font-bold text-red-500 text-sm leading-snug">{item.repair}</p>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-gray-50 mt-2">
                          <span className="text-xs text-gray-500">Price</span>
                          <span className="font-black text-gray-900">{item.price}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs text-gray-500">Warranty</span>
                          <span className="font-bold text-green-600 text-sm">{item.warranty}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected slot display */}
                {selectedDate && selectedTime && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-4">
                    <p className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">Selected Slot</p>
                    <p className="font-black text-gray-900 text-sm">{formattedDate}</p>
                    <p className="text-2xl font-black text-red-600 mt-1">{selectedTime}</p>
                  </div>
                )}

                {/* Trust */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-4 space-y-2">
                  {[
                    { icon: Shield, text: 'No upfront payment needed', color: 'text-green-600', bg: 'bg-green-100' },
                    { icon: CheckCircle, text: 'Free booking cancellation', color: 'text-blue-600', bg: 'bg-blue-100' },
                    { icon: Star, text: '4.9★ on Trustpilot', color: 'text-yellow-600', bg: 'bg-yellow-100' },
                  ].map(({ icon: Icon, text, color, bg }) => (
                    <div key={text} className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${color}`} />
                      </div>
                      <span className="text-xs font-semibold text-gray-600">{text}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleDateTimeContinue}
                  disabled={!selectedDate || !selectedTime}
                  className={`w-full py-4 rounded-2xl font-black text-white transition-all duration-300 flex items-center justify-center gap-2 text-base ${
                    selectedDate && selectedTime
                      ? 'bg-red-600 hover:bg-red-700 shadow-lg hover:shadow-xl'
                      : 'bg-gray-300 cursor-not-allowed'
                  }`}
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ── STEP 5: Complete Booking ── */}
        {currentStep === 5 && !bookingComplete && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <button onClick={() => goStep(4)} className="mb-6 flex items-center gap-2 text-gray-500 hover:text-red-600 font-semibold transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" /> Back to date selection
            </button>

            <h1 className="text-3xl sm:text-4xl font-black text-red-500 mb-2 text-center">Almost done!</h1>
            <p className="text-gray-500 text-sm text-center mb-8">Confirm your details and we'll lock in your appointment.</p>

            <div className="grid md:grid-cols-5 gap-6">

              {/* Form — wide column */}
              <div className="md:col-span-3 bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                <div className="bg-gradient-to-r from-red-600 to-red-500 px-6 py-4">
                  <h2 className="text-white font-black text-lg flex items-center gap-2">
                    <User className="w-5 h-5" /> Your Details
                  </h2>
                </div>
                <form onSubmit={handleBookingSubmit} className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">First Name *</label>
                      <input type="text" required value={customerDetails.firstName}
                        onChange={e => setCustomerDetails({ ...customerDetails, firstName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="James" />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Last Name *</label>
                      <input type="text" required value={customerDetails.lastName}
                        onChange={e => setCustomerDetails({ ...customerDetails, lastName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="Smith" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Email Address *</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="email" required value={customerDetails.email}
                        onChange={e => setCustomerDetails({ ...customerDetails, email: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="james.smith@example.co.uk" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input type="tel" required value={customerDetails.phone}
                        onChange={e => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="07700 900123" />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Additional Notes <span className="font-normal normal-case text-gray-400">(Optional)</span></label>
                    <textarea value={customerDetails.notes}
                      onChange={e => setCustomerDetails({ ...customerDetails, notes: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm resize-none"
                      rows={2} placeholder="Any additional info for our technicians..." />
                  </div>

                  {/* Payment note */}
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
                    <CreditCard className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-gray-900">Pay at the Store</p>
                      <p className="text-xs text-gray-500 mt-0.5">No upfront payment required. Pay only when your repair is complete.</p>
                    </div>
                  </div>

                  <button type="submit"
                    className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-base">
                    <CheckCircle className="w-5 h-5" /> Confirm Booking
                  </button>

                  <p className="text-xs text-center text-gray-400">
                    By confirming, you agree to our <Link to="/terms" className="text-red-600 font-bold hover:underline">Terms & Conditions</Link>
                  </p>
                </form>
              </div>

              {/* Sidebar */}
              <div className="md:col-span-2 space-y-4">

                {/* Booking summary */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-5 py-4">
                    <h2 className="text-white font-black">Booking Summary</h2>
                  </div>
                  <div className="p-5 space-y-4">
                    {/* Store info */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-gray-500" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Store</p>
                        <p className="text-sm font-bold text-gray-900">{selectedLocation || 'Not selected'}</p>
                      </div>
                    </div>
                    
                    {/* Repair items */}
                    {repairItems.map((item: CartItem, index: number) => (
                      <div key={index} className="border-t border-gray-100 pt-3 space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Smartphone className="w-4 h-4 text-gray-500" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Device</p>
                            <p className="text-sm font-bold text-gray-900">{item.device}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                            <WrenchIcon className="w-4 h-4 text-gray-500" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Repair</p>
                            <p className="text-sm font-bold text-red-500">{item.repair}</p>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Date / time */}
                    <div className="bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-3">
                      <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">Date & Time</p>
                        <p className="text-sm font-black text-gray-900">{formattedDate} at {selectedTime}</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">Repair cost</span>
                        <span className="font-black text-gray-900">{repairItems[0]?.price || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">Warranty</span>
                        <span className="font-bold text-green-600 text-sm">{repairItems[0]?.warranty || '6 Month'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">Est. repair time</span>
                        <span className="font-bold text-gray-700 text-sm">{repairItems[0]?.time || 'Same day'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Store address */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-4">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Store Address</p>
                  <p className="font-bold text-gray-900 text-sm">{selectedLocation || 'Not selected'}</p>
                  <p className="text-gray-500 text-sm">Repair Centre</p>
                  <a href={`https://maps.google.com/?q=${encodeURIComponent(selectedLocation + ', UK')}`}
                    target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-red-600 font-bold text-xs hover:underline">
                    <Navigation className="w-3.5 h-3.5" /> Get Directions
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── BOOKING COMPLETE ── */}
        {bookingComplete && selectedLocation && (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

            {/* Success banner */}
            <div className="text-center mb-10">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl shadow-green-200">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">Booking Confirmed!</h1>
              <p className="text-gray-500 text-base">Thank you, {customerDetails.firstName}! Your appointment is booked.</p>
            </div>

            {/* Reference card */}
            <div className="bg-gradient-to-br from-red-600 to-red-500 rounded-2xl p-8 text-center text-white mb-6 shadow-xl shadow-red-200">
              <p className="text-red-100 text-sm font-semibold uppercase tracking-widest mb-2">Your Booking Reference</p>
              <p className="text-4xl font-black tracking-widest">{bookingReference}</p>
              <p className="text-red-200 text-sm mt-3">Save this reference for your records</p>
            </div>

            {/* Full summary */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-6">
              <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4">
                <h2 className="text-white font-black text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5" /> Appointment Summary
                </h2>
              </div>
              <div className="p-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Repair Details</p>
                    <div className="space-y-4">
                      {repairItems.map((item: CartItem, index: number) => (
                        <div key={index} className={`space-y-2 ${index > 0 ? 'border-t border-gray-100 pt-3' : ''}`}>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Device</span>
                            <span className="font-bold text-gray-900 text-right max-w-[200px]">{item.device}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Repair</span>
                            <span className="font-bold text-red-500 text-right max-w-[200px]">{item.repair}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Warranty</span>
                            <span className="font-bold text-green-600 text-right max-w-[200px]">{item.warranty}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Est. time</span>
                            <span className="font-bold text-gray-900 text-right max-w-[200px]">{item.time}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Price</span>
                            <span className="font-black text-gray-900 text-right max-w-[200px]">{item.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Appointment</p>
                    <div className="space-y-2">
                      {[
                        { label: 'Store', val: selectedLocation || 'Not selected' },
                        { label: 'Date', val: formattedDate },
                        { label: 'Time', val: selectedTime, cls: 'text-red-600 font-black text-base' },
                        { label: 'Name', val: `${customerDetails.firstName} ${customerDetails.lastName}` },
                      ].map(({ label, val, cls }) => (
                        <div key={label} className="flex justify-between text-sm">
                          <span className="text-gray-500">{label}</span>
                          <span className={`font-bold text-gray-900 text-right max-w-[200px] ${cls || ''}`}>{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 mt-5 pt-4 flex justify-between items-center">
                  <span className="text-sm text-gray-500">Payment</span>
                  <div className="text-right">
                    <p className="font-bold text-gray-700 text-sm">Pay at store after repair</p>
                    <p className="font-black text-2xl text-red-600">{repairItems[0]?.price || 'N/A'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What's next */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6 mb-6">
              <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-red-500" /> What Happens Next?
              </h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, text: `Check your inbox at ${customerDetails.email} for your confirmation email.`, bg: 'bg-blue-600' },
                  { icon: MapPin, text: `Head to ${selectedStoreDetails?.name || 'your selected store'} at ${selectedStoreDetails?.address || 'the store address'}.`, bg: 'bg-orange-500' },
                  { icon: Calendar, text: `Arrive on ${formattedDate} at ${selectedTime}. Show your booking reference.`, bg: 'bg-red-600' },
                  { icon: WrenchIcon, text: `Our technician will repair your ${repairItems.length === 1 ? repairItems[0]?.device : 'devices'} in approximately ${repairItems[0]?.time || 'same day'}.`, bg: 'bg-purple-600' },
                  { icon: CreditCard, text: `Pay ${repairItems[0]?.price || 'N/A'} once your repair is complete. No upfront fees.`, bg: 'bg-green-600' },
                ].map(({ icon: Icon, text, bg }, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`w-9 h-9 ${bg} rounded-full flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed pt-1.5">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pb-4">
              <Link to="/"
                className="px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-black rounded-2xl transition-colors flex items-center justify-center gap-2">
                Return to Home
              </Link>
              <button onClick={() => window.print()}
                className="px-8 py-3 bg-white border-2 border-gray-200 hover:border-red-500 text-gray-700 font-black rounded-2xl transition-colors flex items-center justify-center gap-2">
                <Printer className="w-5 h-5" /> Print Confirmation
              </button>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

function WrenchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}
