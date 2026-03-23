import { useState, useEffect } from 'react';
import { Smartphone, Tablet, Search, X, ChevronDown } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link, useLocation } from 'react-router-dom';
import { brands, DeviceType } from '../data/devices';

export default function BookRepairPage() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<DeviceType | 'all'>('all');
  const [activeBrand, setActiveBrand] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const repairTypes = ['All Repairs', 'Back Replacement', 'Battery Replacement', 'Charging Point', 'Rear Camera', 'Screen Replacement', 'Full Diagnostics'];
  const [activeRepair, setActiveRepair] = useState<string>('All Repairs');
  const [isRepairDropdownOpen, setIsRepairDropdownOpen] = useState(false);

  // Auto-select repair type, brand, and device type from navigation state
  useEffect(() => {
    const state = location.state as { repairType?: string; brandName?: string; deviceType?: DeviceType } | null;
    if (state?.repairType) {
      setActiveRepair(state.repairType);
    }
    if (state?.brandName) {
      setActiveBrand(state.brandName);
    }
    if (state?.deviceType) {
      setActiveTab(state.deviceType);
    }
  }, [location.state]);

  const filteredBrands = brands.map(brand => {
    // If a brand is selected and this isn't it, filter out all of its devices
    if (activeBrand !== 'all' && brand.name !== activeBrand) {
      return { ...brand, devices: [] };
    }

    const devices = brand.devices.filter(device => {
      const matchesType = activeTab === 'all' || device.type === activeTab;
      const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase()) || brand.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesType && matchesSearch;
    });
    return { ...brand, devices };
  }).filter(brand => brand.devices.length > 0);

  const preferredRepair = activeRepair !== 'All Repairs' ? activeRepair : undefined;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Minimalistic Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-gray-900 to-black py-20 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          {/* Single Line Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-12 tracking-tight">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500">Perfect Device</span>
          </h1>

          {/* Clean Search Bar */}
          <div className="w-full max-w-2xl mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search for your device (e.g., iPhone 15 Pro, Samsung Galaxy S24)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-16 pr-16 py-4 bg-white border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none transition-all duration-300 text-base"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center justify-center pointer-events-auto"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-red-100 hover:text-red-600 flex items-center justify-center text-gray-500 transition-all">
                  <X className="w-4 h-4" />
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-8 sm:py-12 flex-grow relative z-20 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Clean Minimalistic Controls */}
          <div className="mb-8">
            {/* Device Type Tabs and Repair Type in Same Row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              {/* Simple Type Tabs */}
              <div className="bg-white rounded-lg p-1 shadow-sm border border-gray-200 flex max-w-fit">
                <div className="flex gap-1">
                  <button
                    onClick={() => setActiveTab('all')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === 'all' 
                        ? 'bg-red-500 text-white' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    All Devices
                  </button>
                  <button
                    onClick={() => setActiveTab('phone')}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === 'phone' 
                        ? 'bg-red-500 text-white' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" /> Phones
                  </button>
                  <button
                    onClick={() => setActiveTab('tablet')}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === 'tablet' 
                        ? 'bg-red-500 text-white' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    <Tablet className="w-4 h-4" /> Tablets
                  </button>
                </div>
              </div>

              {/* Simple Repair Type Dropdown */}
              <div className="relative z-30 w-full sm:w-64">
                <button
                  onClick={() => setIsRepairDropdownOpen(!isRepairDropdownOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-all"
                >
                  <span className="text-sm font-medium text-gray-900">{activeRepair}</span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isRepairDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isRepairDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsRepairDropdownOpen(false)}
                    />
                    <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden py-1 z-50">
                      {repairTypes.map(repair => (
                        <button
                          key={repair}
                          onClick={() => {
                            setActiveRepair(repair);
                            setIsRepairDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${
                            activeRepair === repair ? 'text-red-600 bg-red-50' : 'text-gray-700'
                          }`}
                        >
                          {repair}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Compact Left-Aligned Brand Filter */}
            <div className="flex flex-wrap items-center justify-start gap-2 mb-6">
              <button
                onClick={() => setActiveBrand('all')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${
                  activeBrand === 'all' 
                    ? 'border-red-500 bg-red-50 text-red-600' 
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                }`}
              >
                All Brands
              </button>
              
              {brands.map(brand => {
                const isActive = activeBrand === brand.name;
                return (
                  <button
                    key={brand.name}
                    onClick={() => setActiveBrand(brand.name)}
                    className={`w-14 h-8 rounded-md border flex items-center justify-center p-1 transition-all bg-white ${
                      isActive 
                        ? 'border-red-500' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img 
                      src={brand.logo} 
                      alt={brand.name} 
                      className="w-full h-full object-contain mix-blend-multiply" 
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Beautiful Device Grid */}
          {filteredBrands.length === 0 ? (
            <div className="relative overflow-hidden">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-3xl blur"></div>
              <div className="relative text-center py-24 bg-white/95 backdrop-blur-xl rounded-3xl border border-white/50 shadow-2xl">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-red-500/10 to-pink-500/10 rounded-full blur-xl"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl">
                    <Search className="w-12 h-12 text-gray-400" />
                  </div>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-4">No Devices Found</h3>
                <p className="text-gray-600 text-xl max-w-md mx-auto mb-8 leading-relaxed">We couldn't find any devices matching "<span className="font-bold text-red-600">{searchQuery}</span>" in your selected categories.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setActiveTab('all');
                    setActiveBrand('all');
                    setActiveRepair('All Repairs');
                  }}
                  className="px-10 py-4 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-20">
              {filteredBrands.map((brand, brandIndex) => (
                <div key={brand.name} className="animate-fade-in" style={{ animationDelay: `${brandIndex * 100}ms` }}>
                  
                  {/* Compact Brand Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-white p-2 rounded-lg border border-gray-200 shadow-sm">
                      <img src={brand.logo} alt={brand.name} className="h-8 w-16 object-contain mix-blend-multiply" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{brand.name}</h2>
                      <p className="text-sm text-gray-500">{brand.devices.length} models</p>
                    </div>
                  </div>

                  {/* Beautiful Enhanced Device Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
                    {brand.devices.map((device, i) => (
                      <Link
                        key={i}
                        to={`/repair/${encodeURIComponent(device.name)}`}
                        state={{ preferredRepair }}
                        className="group relative"
                      >
                        {/* Card Glow Effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        {/* Main Card */}
                        <div className="relative flex flex-col bg-white/95 backdrop-blur-xl p-4 rounded-3xl border border-white/80 shadow-lg hover:shadow-2xl hover:border-red-200 transition-all duration-500 overflow-hidden">
                          
                          {/* Background Pattern */}
                          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-500/5 to-pink-500/5 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                          
                          {/* Image Container */}
                          <div className="aspect-[4/3] w-full relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 mb-4">
                            <img 
                              src={device.image} 
                              alt={device.name} 
                              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                              loading="lazy"
                            />
                            
                            {/* Gradient Overlay on Hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            {/* Floating Action Button */}
                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                              <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg shadow-red-500/40 whitespace-nowrap backdrop-blur-sm">
                                Repair Now →
                              </div>
                            </div>

                            {/* Device Type Badge */}
                            <div className="absolute top-3 right-3">
                              <div className={`w-6 h-6 rounded-lg flex items-center justify-center shadow-lg ${
                                device.type === 'phone' ? 'bg-blue-500' : 'bg-purple-500'
                              }`}>
                                {device.type === 'phone' ? (
                                  <Smartphone className="w-3 h-3 text-white" />
                                ) : (
                                  <Tablet className="w-3 h-3 text-white" />
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Enhanced Content */}
                          <div className="relative z-10 flex-grow">
                            <div className="mb-3">
                              <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{brand.name}</p>
                              <h3 className="text-base font-bold text-gray-900 transition-colors leading-tight group-hover:text-red-600 line-clamp-2">
                                {device.name}
                              </h3>
                            </div>
                            
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </section>


      <Footer />
    </div>
  );
}
