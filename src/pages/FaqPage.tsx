import { useState } from 'react';
import { ChevronDown, MessageCircle, Search, Settings, Truck, HelpCircle, MapPin } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const faqCategories = [
  {
    title: 'General Questions',
    icon: MessageCircle,
    color: 'bg-violet-600',
    lightColor: 'bg-violet-50 border-violet-100',
    textColor: 'text-violet-600',
    faqs: [
      { q: 'How long does a typical repair take?', a: 'Most standard repairs like screen and battery replacements are completed within 30 to 60 minutes in-store. For postal repairs, we aim to complete the repair and dispatch it back to you within 24–48 hours of receiving your device.' },
      { q: 'Do you offer a warranty on your repairs?', a: 'Yes! We provide a comprehensive 6-month warranty on almost all our repairs. This covers any spontaneous defects in the parts we install and our workmanship. Note that accidental damage post-repair is not covered.' },
      { q: 'What happens if you cannot fix my device?', a: 'We operate on a strict "No Fix, No Fee" policy. If our expert technicians determine that your device is beyond economic repair, or we simply cannot fix it, you will not be charged a single penny for the attempt.' },
    ]
  },
  {
    title: 'Booking & Postal',
    icon: Truck,
    color: 'bg-blue-600',
    lightColor: 'bg-blue-50 border-blue-100',
    textColor: 'text-blue-600',
    faqs: [
      { q: 'Do I need to book an appointment to visit a store?', a: 'While walk-ins are always welcome at all our locations, we highly recommend booking an appointment online. This ensures we have the specific parts for your device in stock and minimises any wait time.' },
      { q: 'How does the postal repair service work?', a: "It's simple! Book your repair online, package your device securely, and send it to our central repair hub using our provided insured shipping label. We repair it same-day upon arrival and return it via next-day trackable delivery." },
      { q: 'Is my device fully insured during postal transit?', a: 'Yes. All packages sent using our provided labels and returned via our courier partners are fully insured up to £500, giving you complete peace of mind.' },
    ]
  },
  {
    title: 'Parts & Service',
    icon: Settings,
    color: 'bg-red-600',
    lightColor: 'bg-red-50 border-red-100',
    textColor: 'text-red-600',
    faqs: [
      { q: 'Do you use original (OEM) Apple or Samsung parts?', a: 'We use the highest quality premium graded parts available on the market, which match OEM specifications perfectly. For certain devices, we also offer the option of official genuine parts at an additional cost.' },
      { q: 'Will I lose my data during the repair?', a: 'In 99% of hardware repairs (like screens and batteries), your data remains completely secure and untouched. However, we always strongly advise backing up your device before any repair, as electronics can be unpredictable.' },
      { q: 'Does replacing the screen affect Face ID or Touch ID?', a: 'No, our expert technicians carefully transfer your original biometric sensors to the new screen, ensuring Face ID, Touch ID, and True Tone functionality remains 100% intact.' },
    ]
  },
];

function FaqItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-all duration-300 ${isOpen ? 'border-gray-300 shadow-md' : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'} bg-white`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none"
      >
        <div className="flex items-start gap-3">
          <HelpCircle className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${isOpen ? 'text-red-500' : 'text-gray-300'}`} />
          <span className="text-[16px] font-bold text-gray-900 leading-snug">{q}</span>
        </div>
        <div className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-red-600 rotate-180' : 'bg-gray-100'}`}>
          <ChevronDown className={`w-4 h-4 transition-colors ${isOpen ? 'text-white' : 'text-gray-500'}`} />
        </div>
      </button>

      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pb-6 pt-0 text-gray-500 leading-relaxed text-[15px] border-t border-gray-100 mt-0 pl-[60px]">
          <p className="pt-4">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FaqPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`;
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredCategories = faqCategories
    .filter(c => !activeCategory || c.title === activeCategory)
    .map(category => ({
      ...category,
      faqs: category.faqs.filter(
        faq =>
          faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.a.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter(category => category.faqs.length > 0);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 py-12 sm:py-16 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-violet-600/20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-red-400" />
            Frequently Asked Questions
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
            How Can We<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-500">Help You?</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light mb-6 max-w-xl mx-auto">
            Find instant answers to the questions our customers ask most often.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder='Try "warranty" or "postal repair"…'
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="block w-full pl-14 pr-5 py-4 rounded-2xl shadow-2xl bg-white text-gray-900 text-base placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-red-500/30 transition-shadow"
            />
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex gap-3 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveCategory(null)}
            className={`shrink-0 px-5 py-2 rounded-full text-sm font-bold border transition-all ${!activeCategory ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
          >
            All Topics
          </button>
          {faqCategories.map(cat => (
            <button
              key={cat.title}
              onClick={() => setActiveCategory(activeCategory === cat.title ? null : cat.title)}
              className={`shrink-0 flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold border transition-all ${activeCategory === cat.title ? `${cat.color} text-white border-transparent` : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}
            >
              <cat.icon className="w-3.5 h-3.5" />
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Content */}
      <section className="py-16 sm:py-24 flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Search className="w-9 h-9 text-gray-300" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-400 text-lg">We couldn't find anything matching "<span className="text-gray-700 font-medium">{searchQuery}</span>"</p>
              <button onClick={() => { setSearchQuery(''); setActiveCategory(null); }} className="mt-6 font-semibold text-red-600 hover:text-red-700 underline-offset-2 underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-16">
              {filteredCategories.map((category, cIdx) => (
                <div key={category.title}>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`w-12 h-12 ${category.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-gray-900">{category.title}</h2>
                      <p className="text-sm text-gray-400">{category.faqs.length} question{category.faqs.length !== 1 ? 's' : ''}</p>
                    </div>
                    <div className="flex-1 h-px bg-gray-200 ml-2"></div>
                  </div>

                  {/* FAQ Items */}
                  <div className="flex flex-col gap-3">
                    {category.faqs.map((faq, fIdx) => {
                      const key = `${cIdx}-${fIdx}`;
                      const isOpen = !!openItems[key] || (searchQuery.trim().length > 0);
                      return (
                        <FaqItem
                          key={fIdx}
                          q={faq.q}
                          a={faq.a}
                          isOpen={isOpen}
                          onClick={() => toggleItem(cIdx, fIdx)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Still need help CTA */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex w-16 h-16 bg-red-600 rounded-2xl items-center justify-center mb-6 shadow-xl">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-black text-white mb-4">Still have a question?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Our expert support team is always on hand to help you get your device sorted fast.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2">
              <MessageCircle className="w-5 h-5" /> Contact Support
            </Link>
            <Link to="/locations" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 transition-all duration-200 flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5" /> Find a Store
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
