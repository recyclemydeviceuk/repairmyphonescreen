import { Search, ShoppingCart, X, Menu, CheckCircle, Phone, MapPin } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { getAllDevices } from '../data/devices';

function Header() {
  const [searchValue, setSearchValue] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { getTotalCount } = useCart();

  // Get all devices and filter based on search
  const allDevices = useMemo(() => getAllDevices(), []);
  const filteredDevices = useMemo(() => {
    if (!searchValue) return [];
    return allDevices.filter(device => 
      device.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      device.brandName.toLowerCase().includes(searchValue.toLowerCase())
    ).slice(0, 6); // Limit to 6 results
  }, [searchValue, allDevices]);

  // Popular devices to show when search is empty
  const popularDevices = useMemo(() => {
    return [
      allDevices.find(d => d.name === 'iPhone 15 Pro Max'),
      allDevices.find(d => d.name === 'Galaxy S24 Ultra'),
      allDevices.find(d => d.name === 'iPad Pro 12.9" (6th Gen)'),
      allDevices.find(d => d.name === 'Pixel 8 Pro'),
      allDevices.find(d => d.name === 'iPhone 14 Pro'),
      allDevices.find(d => d.name === 'Galaxy Tab S9 Ultra'),
    ].filter((device): device is NonNullable<typeof device> => device !== undefined);
  }, [allDevices]);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Book a Repair', href: '/book-repair', highlight: true },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'About Us', href: '/about' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">

      {/* Top micro-bar — dark premium strip */}
      <div className="hidden sm:block bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-9">
            {/* Left: trust badges */}
            <div className="flex items-center gap-5 text-xs text-gray-400">
              {['Price Promise', 'Express Service', '6 Month Warranty', 'Nationwide Repairs'].map(badge => (
                <span key={badge} className="flex items-center gap-1.5 font-medium">
                  <CheckCircle className="w-3 h-3 text-green-500 shrink-0" />
                  {badge}
                </span>
              ))}
            </div>
            {/* Right: phone */}
            <a href="tel:03332244018" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors font-medium">
              <Phone className="w-3 h-3" />
              0333 224 4018
            </a>
          </div>
        </div>
      </div>

      {/* Main header row */}
      <div className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between py-3 sm:py-4 gap-4">

            {/* Left: Hamburger + Logo */}
            <div className="flex items-center gap-3 shrink-0 flex-1 lg:flex-none">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link to="/" className="flex-shrink-0">
                <img
                  src="https://res.cloudinary.com/dn2sab6qc/image/upload/v1773930131/repair-my-phone-screen-logo_jmngqv.webp"
                  alt="Repair My Phone Screen"
                  className="h-10 sm:h-12 lg:h-14 object-contain"
                />
              </Link>
            </div>

            {/* Centre: Search */}
            <div className="hidden lg:block flex-1 max-w-2xl mx-auto relative">
              <div className={`relative flex items-center transition-all duration-200 ${showSearchDropdown ? 'ring-2 ring-red-500 bg-white rounded-2xl shadow-xl' : 'bg-gray-100 rounded-2xl'}`}>
                <Search className={`absolute left-4 w-4 h-4 transition-colors ${showSearchDropdown ? 'text-red-500' : 'text-gray-400'}`} />
                <input
                  type="text"
                  placeholder="Search iPhone, Samsung, repairs…"
                  value={searchValue}
                  onChange={e => setSearchValue(e.target.value)}
                  onFocus={() => setShowSearchDropdown(true)}
                  onBlur={() => setTimeout(() => setShowSearchDropdown(false), 180)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && filteredDevices.length > 0) {
                      navigate(`/repair/${encodeURIComponent(filteredDevices[0].name)}`);
                      setSearchValue('');
                      setShowSearchDropdown(false);
                    }
                  }}
                  className="w-full pl-11 pr-10 py-3 bg-transparent border-none rounded-2xl text-sm focus:outline-none placeholder-gray-400 text-gray-800"
                />
                {searchValue && (
                  <button
                    onClick={() => setSearchValue('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center bg-gray-200 hover:bg-red-100 hover:text-red-600 text-gray-500 rounded-full transition-all"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {showSearchDropdown && (
                <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                  {searchValue ? (
                    <div className="p-2">
                      {filteredDevices.length > 0 ? (
                        <>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-3 pt-2 pb-1">Devices</p>
                          {filteredDevices.map((device, i) => (
                            <button
                              key={i}
                              onMouseDown={() => {
                                navigate(`/repair/${encodeURIComponent(device.name)}`);
                                setSearchValue('');
                                setShowSearchDropdown(false);
                              }}
                              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 group transition-all text-left"
                            >
                              <div className="w-12 h-12 flex items-center justify-center bg-gray-100 group-hover:bg-red-100 rounded-lg shrink-0 transition-colors overflow-hidden">
                                <img 
                                  src={device.image} 
                                  alt={device.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 group-hover:text-red-600 transition-colors truncate">
                                  {device.name}
                                </p>
                                <p className="text-xs text-gray-500 truncate">{device.brandName}</p>
                              </div>
                            </button>
                          ))}
                        </>
                      ) : (
                        <div className="px-4 py-6 text-center text-sm text-gray-400">No devices found for "<span className="font-medium text-gray-600">{searchValue}</span>"</div>
                      )}
                    </div>
                  ) : (
                    <div className="p-3">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 pt-1 pb-2">Popular Devices</p>
                      <div className="space-y-0.5 mb-3">
                        {popularDevices.map((device, i) => (
                          <button
                            key={i}
                            onMouseDown={() => {
                              navigate(`/repair/${encodeURIComponent(device.name)}`);
                              setShowSearchDropdown(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-red-50 group transition-all text-left"
                          >
                            <div className="w-12 h-12 flex items-center justify-center bg-gray-100 group-hover:bg-red-100 rounded-lg shrink-0 transition-colors overflow-hidden">
                              <img 
                                src={device.image} 
                                alt={device.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900 group-hover:text-red-600 transition-colors truncate">
                                {device.name}
                              </p>
                              <p className="text-xs text-gray-500 truncate">{device.brandName}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                      <div className="border-t border-gray-100 pt-3 px-2">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Quick Picks</p>
                        <div className="flex flex-wrap gap-2">
                          {['iPhone 15', 'Galaxy S24', 'Pixel 8', 'iPad Pro', 'Galaxy Tab'].map(chip => (
                            <button
                              key={chip}
                              onMouseDown={() => { setSearchValue(chip); setShowSearchDropdown(false); }}
                              className="px-3 py-1.5 text-xs font-semibold bg-gray-100 hover:bg-red-600 hover:text-white text-gray-600 rounded-full transition-all duration-150"
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center justify-end gap-2 shrink-0 flex-1 lg:flex-none">
              <Link
                to="/locations"
                className="hidden md:flex items-center gap-2 bg-gray-900 hover:bg-red-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all duration-200"
              >
                <MapPin className="w-4 h-4" />
                Find a Store
              </Link>
              <Link 
                to="/cart"
                className="relative text-gray-500 hover:text-red-600 p-2.5 rounded-xl hover:bg-red-50 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {getTotalCount() > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[20px] h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center px-1 ring-2 ring-white">
                    {getTotalCount()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="sm:hidden border-b border-gray-100 px-4 py-3 bg-gray-50">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search repairs..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 transition-all placeholder-gray-400"
          />
        </div>
      </div>

      {/* Desktop Nav Bar */}
      <div className="hidden lg:block border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1">
            {navItems.map(item => {
              const active = isActive(item.href) && item.href !== '/';
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`relative flex items-center gap-1 px-4 py-4 text-sm font-semibold whitespace-nowrap transition-all duration-200 group
                    ${item.highlight
                      ? 'text-red-600'
                      : active
                        ? 'text-gray-900'
                        : 'text-gray-500 hover:text-gray-900'
                    }`}
                >
                  {item.name}
                  {/* Active underline */}
                  <span className={`absolute bottom-0 left-2 right-2 h-0.5 rounded-full transition-all duration-200
                    ${item.highlight ? 'bg-red-600 scale-x-100' : active ? 'bg-gray-900 scale-x-100' : 'bg-red-600 scale-x-0 group-hover:scale-x-100'}
                  `} />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed top-0 left-0 h-full w-[300px] bg-white z-50 shadow-2xl lg:hidden flex flex-col">
            {/* Drawer header */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-950">
              <img
                src="https://res.cloudinary.com/dn2sab6qc/image/upload/v1773930131/repair-my-phone-screen-logo_jmngqv.webp"
                alt="Repair My Phone Screen"
                className="h-10 object-contain"
              />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-1">
              {navItems.map(item => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-3.5 px-4 rounded-xl transition-colors font-semibold text-sm
                    ${item.highlight ? 'bg-red-600 text-white' : 'text-gray-700 hover:bg-red-50 hover:text-red-600'}`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Drawer footer: trust badges */}
            <div className="p-4 border-t border-gray-100 bg-gray-50">
              <div className="flex flex-col gap-2">
                {['Price Promise', 'Express Service', '6 Month Warranty', 'Nationwide Repairs'].map(badge => (
                  <span key={badge} className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}

export default Header;
