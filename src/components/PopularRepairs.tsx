import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';

const tabs = ['iPhones', 'Samsung', 'Google Pixel', 'Sony', 'Huawei', 'Nokia'];

const repairCards: Record<string, { device: string; repair: string; image: string; price: string; originalPrice: string; badge?: string }[]> = {
  iPhones: [
    { device: 'iPhone 15 Pro Max', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80', price: '£149.99', originalPrice: '£199.99', badge: 'Most Popular' },
    { device: 'iPhone 15 Pro', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80', price: '£129.99', originalPrice: '£169.99', badge: 'Most Popular' },
    { device: 'iPhone 14 Pro Max', repair: 'Battery Replacement', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80', price: '£69.99', originalPrice: '£89.99' },
    { device: 'iPhone 14', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80', price: '£99.99', originalPrice: '£139.99', badge: 'Most Popular' },
    { device: 'iPhone 13 Pro', repair: 'Back Glass Repair', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80', price: '£79.99', originalPrice: '£109.99' },
    { device: 'iPhone 12', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=300&q=80', price: '£79.99', originalPrice: '£109.99' },
  ],
  Samsung: [
    { device: 'Galaxy S24 Ultra', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80', price: '£189.99', originalPrice: '£249.99', badge: 'Most Popular' },
    { device: 'Galaxy S24+', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80', price: '£159.99', originalPrice: '£199.99', badge: 'Most Popular' },
    { device: 'Galaxy S23 Ultra', repair: 'Battery Replacement', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80', price: '£59.99', originalPrice: '£79.99' },
    { device: 'Galaxy S23', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80', price: '£109.99', originalPrice: '£149.99' },
    { device: 'Galaxy Z Fold 5', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80', price: '£249.99', originalPrice: '£329.99', badge: 'Most Popular' },
    { device: 'Galaxy A54 5G', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=300&q=80', price: '£79.99', originalPrice: '£109.99' },
  ],
  'Google Pixel': [
    { device: 'Pixel 8 Pro', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80', price: '£139.99', originalPrice: '£179.99', badge: 'Most Popular' },
    { device: 'Pixel 8', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80', price: '£119.99', originalPrice: '£159.99' },
    { device: 'Pixel 7 Pro', repair: 'Battery Replacement', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80', price: '£59.99', originalPrice: '£79.99' },
    { device: 'Pixel 7', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80', price: '£99.99', originalPrice: '£129.99' },
    { device: 'Pixel 7a', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80', price: '£89.99', originalPrice: '£119.99', badge: 'Most Popular' },
    { device: 'Pixel 6a', repair: 'Back Glass Repair', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80', price: '£69.99', originalPrice: '£89.99' },
  ],
  Sony: [
    { device: 'Xperia 1 V', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1525598912003-663126343e1f?auto=format&fit=crop&w=300&q=80', price: '£149.99', originalPrice: '£199.99', badge: 'Most Popular' },
    { device: 'Xperia 5 V', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1525598912003-663126343e1f?auto=format&fit=crop&w=300&q=80', price: '£129.99', originalPrice: '£169.99' },
    { device: 'Xperia 10 V', repair: 'Battery Replacement', image: 'https://images.unsplash.com/photo-1525598912003-663126343e1f?auto=format&fit=crop&w=300&q=80', price: '£59.99', originalPrice: '£79.99' },
    { device: 'Xperia 1 IV', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1525598912003-663126343e1f?auto=format&fit=crop&w=300&q=80', price: '£139.99', originalPrice: '£179.99' },
    { device: 'Xperia 5 IV', repair: 'Back Glass Repair', image: 'https://images.unsplash.com/photo-1525598912003-663126343e1f?auto=format&fit=crop&w=300&q=80', price: '£89.99', originalPrice: '£119.99' },
  ],
  Huawei: [
    { device: 'P60 Pro', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=300&q=80', price: '£139.99', originalPrice: '£179.99', badge: 'Most Popular' },
    { device: 'Mate X3', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=300&q=80', price: '£199.99', originalPrice: '£259.99' },
    { device: 'Mate 50 Pro', repair: 'Battery Replacement', image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=300&q=80', price: '£59.99', originalPrice: '£79.99' },
    { device: 'P50 Pro', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=300&q=80', price: '£119.99', originalPrice: '£159.99' },
    { device: 'P50 Pocket', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=300&q=80', price: '£149.99', originalPrice: '£199.99' },
  ],
  Nokia: [
    { device: 'G42 5G', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1542487443-4e89bd4b73b2?auto=format&fit=crop&w=300&q=80', price: '£69.99', originalPrice: '£89.99', badge: 'Most Popular' },
    { device: 'X30 5G', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1542487443-4e89bd4b73b2?auto=format&fit=crop&w=300&q=80', price: '£79.99', originalPrice: '£109.99' },
    { device: 'G22', repair: 'Battery Replacement', image: 'https://images.unsplash.com/photo-1542487443-4e89bd4b73b2?auto=format&fit=crop&w=300&q=80', price: '£49.99', originalPrice: '£69.99' },
    { device: 'C32', repair: 'Screen Replacement', image: 'https://images.unsplash.com/photo-1542487443-4e89bd4b73b2?auto=format&fit=crop&w=300&q=80', price: '£59.99', originalPrice: '£79.99' },
    { device: 'XR21', repair: 'Back Glass Repair', image: 'https://images.unsplash.com/photo-1542487443-4e89bd4b73b2?auto=format&fit=crop&w=300&q=80', price: '£69.99', originalPrice: '£89.99' },
  ],
};

function PopularRepairs() {
  const [activeTab, setActiveTab] = useState('iPhones');
  const scrollRef = useRef<HTMLDivElement>(null);

  const cards = repairCards[activeTab] || [];

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'right' ? 320 : -320, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Popular Repairs</h2>
          <Link
            to="/book-repair"
            className="flex items-center gap-1 text-sm text-red-600 font-semibold hover:underline"
          >
            See all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-150 ${
                activeTab === tab
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Scrollable cards row */}
        <div className="relative">
          {/* Left arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-[45%] -translate-y-1/2 -translate-x-4 w-9 h-9 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:border-red-300 transition z-10"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth px-1 py-2"
          >
            {cards.map((card, i) => (
              <Link
                key={i}
                to="/book-repair"
                state={{ brandName: activeTab === 'iPhones' ? 'Apple' : activeTab, deviceName: card.device }}
                className="group shrink-0 w-48 flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-red-200 transition-all duration-200"
              >
                {/* Image area */}
                <div className="relative w-full h-44 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                  {card.badge && (
                    <span className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                      <Flame className="w-2.5 h-2.5" /> {card.badge}
                    </span>
                  )}
                  <img
                    src={card.image}
                    alt={card.device}
                    className="w-32 h-32 object-contain group-hover:scale-105 transition-transform duration-300"
                    draggable={false}
                  />
                </div>

                {/* Info */}
                <div className="px-3.5 py-3 flex flex-col gap-1">
                  <p className="text-xs font-semibold text-gray-800 truncate">{card.device}</p>
                  <p className="text-[11px] text-gray-400 truncate">{card.repair}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-sm font-black text-gray-900">{card.price}</span>
                    <span className="text-xs text-gray-400 line-through">{card.originalPrice}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Right arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-[45%] -translate-y-1/2 translate-x-4 w-9 h-9 bg-white border border-gray-200 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 hover:border-red-300 transition z-10"
          >
            <ChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>

      </div>
    </section>
  );
}

export default PopularRepairs;
