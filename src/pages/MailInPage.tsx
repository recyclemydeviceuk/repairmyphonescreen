import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  ChevronRight,
  ArrowLeft,
  Package,
  Mail,
  Clock,
  CheckCircle,
  Truck,
  Smartphone,
  Shield,
  Info,
  CreditCard,
  Lock,
  User,
  Phone,
  MapPin,
  FileText,
  Star,
  AlertCircle,
  Printer
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CartItem } from '../contexts/CartContext';

const UK_NETWORKS = ['Vodafone', 'O2', 'EE/BT', 'Three', 'Sky Mobile', 'Virgin Mobile', 'giffgaff', 'Smarty', 'iD Mobile', 'Other'];

const MAIL_IN_PRICE = 10;

export default function MailInPage() {
  const location = useLocation();
  const stateData = location.state || {};
  const cartItems = stateData.cartItems || [];
  
  // For backward compatibility with single repair data
  const singleRepairData = stateData.device ? stateData : null;
  const repairItems = cartItems.length > 0 ? cartItems : (singleRepairData ? [singleRepairData] : []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderRef, setOrderRef] = useState('');

  // Form state
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    postcode: '',
    city: '',
    devicePassword: '',
    network: '',
    additionalInfo: '',
    agreeTerms: false,
    agreeMarketing: false,
  });

  // Payment state
  const [payMethod, setPayMethod] = useState<'paypal' | 'card'>('paypal');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    name: '',
    expiry: '',
    cvv: '',
  });

  const getTotalRepairPrice = () => {
    return repairItems.reduce((total: number, item: CartItem) => {
      const price = parseFloat((item.price || '£0').replace('£', '')) || 0;
      return total + price;
    }, 0);
  };
  
  const repairTotal = getTotalRepairPrice();
  const totalPrice = repairTotal + MAIL_IN_PRICE;

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const goStep = (s: 1 | 2 | 3 | 4) => { setStep(s); scrollTop(); };

  const handleConfirmDetails = (e: React.FormEvent) => {
    e.preventDefault();
    goStep(3);
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = 'RMP-MI-' + Math.random().toString(36).substr(2, 7).toUpperCase();
    setOrderRef(ref);
    setOrderComplete(true);
    goStep(4);
  };

  // Steps breadcrumb
  const steps = [
    { num: 1, label: 'Mail-in info', active: step === 1, complete: step > 1 },
    { num: 2, label: 'Your details', active: step === 2, complete: step > 2 },
    { num: 3, label: 'Payment', active: step === 3, complete: step > 3 },
    { num: 4, label: 'Confirmation', active: step === 4, complete: orderComplete },
  ];

  if (repairItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <p className="text-gray-600 font-semibold mb-4">No repair selected.</p>
        <Link to="/book-repair" className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold">Book a Repair</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      {/* Progress Bar */}
      <div className="bg-blue-100/40 border-b border-blue-200/50 py-3 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center gap-2 sm:gap-6 text-[11px] md:text-sm font-bold">
          {/* Back steps (device + repair) */}
          <span className="text-green-600 whitespace-nowrap"><CheckCircle className="w-3.5 h-3.5 inline mr-1" />1 Select device</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="text-green-600 whitespace-nowrap"><CheckCircle className="w-3.5 h-3.5 inline mr-1" />2 Select repair</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          {steps.map((s, i) => (
            <span key={s.num} className="flex items-center gap-2 sm:gap-6">
              <span className={`whitespace-nowrap ${s.complete ? 'text-green-600' : s.active ? 'text-red-500' : 'text-gray-400'}`}>
                {s.complete && <CheckCircle className="w-3.5 h-3.5 inline mr-1" />}
                {s.num + 2} {s.label}
              </span>
              {i < steps.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-gray-400" />}
            </span>
          ))}
        </div>
      </div>

      <main className="flex-1 w-full pb-24">

        {/* ── STEP 1 ── Mail-in Info */}
        {step === 1 && (
          <>
            {/* Hero */}
            <section className="text-center pt-12 pb-8 px-4">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mb-5 shadow-lg shadow-red-200">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-red-500 mb-3">Mail-in Service</h1>
              <p className="text-sm font-semibold text-gray-600 max-w-xl mx-auto mb-3 leading-relaxed">
                Thank you for selecting our mail-in service. This is our most widely accessible service and ideal for customers who do not live near one of our service centres.
              </p>
              {/* Repair pill */}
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

            {/* Info Cards */}
            <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">

                {/* What's the process */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-red-600 to-red-500 px-6 py-4">
                    <h2 className="text-white font-black text-lg flex items-center gap-2">
                      <Package className="w-5 h-5" /> What's the process?
                    </h2>
                  </div>
                  <div className="p-6 space-y-5">
                    {[
                      { icon: Mail, title: 'We send you a mail-in pack', desc: 'We\'ll send a mail-in pack within 1–2 business days of receiving your order.' },
                      { icon: Package, title: 'Post your device', desc: 'Place the device inside the pack and drop into your local post office.' },
                      { icon: Truck, title: 'We repair & return', desc: 'Once we receive your device, we will diagnose the issue, complete the repair, and mail your device back to you.' },
                    ].map(({ icon: Icon, title, desc }) => (
                      <div key={title} className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{title}</p>
                          <p className="text-gray-500 text-sm mt-0.5 leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* How long */}
                <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4">
                    <h2 className="text-white font-black text-lg flex items-center gap-2">
                      <Clock className="w-5 h-5" /> How long will it take?
                    </h2>
                  </div>
                  <div className="p-6">
                    <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-5">
                      <p className="text-red-600 font-bold text-sm leading-relaxed">
                        Usually your device will be returned to you within <span className="underline">5–8 business days</span> from the point we receive your device in our central service centre.
                      </p>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      In certain circumstances, depending on the nature of the issue and parts availability, your repair may take longer than this. In these circumstances we will contact you so that you remain up to date on how your repair is progressing.
                    </p>

                    {/* Guarantees */}
                    <div className="space-y-2">
                      {[
                        { icon: Shield, text: `${repairItems[0]?.warranty || '6 Month'} warranty included`, color: 'text-green-600', bg: 'bg-green-100' },
                        { icon: Clock, text: `${repairItems[0]?.time || 'Up to 3 days'} repair time`, color: 'text-blue-600', bg: 'bg-blue-100' },
                        { icon: Lock, text: 'Secure & insured delivery', color: 'text-purple-600', bg: 'bg-purple-100' },
                      ].map(({ icon: Icon, text, color, bg }) => (
                        <div key={text} className="flex items-center gap-3">
                          <div className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center`}>
                            <Icon className={`w-4 h-4 ${color}`} />
                          </div>
                          <span className="text-sm font-semibold text-gray-700">{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Pricing summary */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6">
                <h3 className="font-black text-gray-900 text-lg mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-red-500" /> Order Summary
                </h3>
                <div className="space-y-3">
                  {repairItems.map((item: CartItem, index: number) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                          <Smartphone className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800 text-sm">{item.repair}</span>
                          <p className="text-xs text-gray-500">{item.device}</p>
                        </div>
                      </div>
                      <span className="font-black text-gray-900">{item.price}</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                        <Package className="w-5 h-5 text-gray-600" />
                      </div>
                      <div>
                        <span className="font-semibold text-gray-800 text-sm">Mail-in Pack</span>
                        <p className="text-xs text-gray-500">Royal Mail special delivery</p>
                      </div>
                    </div>
                    <span className="font-black text-gray-900">£{MAIL_IN_PRICE.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-black text-gray-900 text-lg">Total</span>
                    <span className="font-black text-2xl text-red-600">£{totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="flex justify-end pb-4">
                <button
                  onClick={() => goStep(2)}
                  className="px-10 py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 text-base"
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </section>
          </>
        )}

        {/* ── STEP 2 ── Confirm Details */}
        {step === 2 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
            <button onClick={() => goStep(1)} className="mb-6 flex items-center gap-2 text-gray-500 hover:text-red-600 font-semibold transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <h1 className="text-3xl sm:text-4xl font-black text-red-500 mb-2 text-center">Please confirm your details!</h1>
            <p className="text-gray-500 text-sm text-center mb-8">Make sure everything is correct before continuing to payment.</p>

            <form onSubmit={handleConfirmDetails}>
              <div className="grid md:grid-cols-5 gap-6">

                {/* Left: Your Details */}
                <div className="md:col-span-3 bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-red-600 to-red-500 px-6 py-4">
                    <h2 className="text-white font-black text-lg flex items-center gap-2">
                      <User className="w-5 h-5" /> Your Details
                    </h2>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">First Name *</label>
                        <input type="text" required value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="John" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Last Name *</label>
                        <input type="text" required value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="Doe" />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="john@example.com" />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Phone Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="07700 900123" />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Address Line 1 *</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type="text" required value={form.addressLine1} onChange={e => setForm({ ...form, addressLine1: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="123 High Street" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">City *</label>
                        <input type="text" required value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="London" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Postcode *</label>
                        <input type="text" required value={form.postcode} onChange={e => setForm({ ...form, postcode: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="EC1A 1BS" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Device Password *</label>
                        <input type="text" required value={form.devicePassword} onChange={e => setForm({ ...form, devicePassword: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm" placeholder="••••••" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Mobile Network</label>
                        <select value={form.network} onChange={e => setForm({ ...form, network: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm bg-white">
                          <option value="">Select network</option>
                          {UK_NETWORKS.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Any Additional Info? <span className="font-normal normal-case text-gray-400">(Optional)</span></label>
                      <textarea value={form.additionalInfo} onChange={e => setForm({ ...form, additionalInfo: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none transition-colors text-sm resize-none"
                        rows={3} placeholder="e.g. I have an additional issue to mention..." />
                    </div>

                    <div className="space-y-3 pt-2">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" checked={form.agreeMarketing} onChange={e => setForm({ ...form, agreeMarketing: e.target.checked })}
                          className="mt-1 w-4 h-4 accent-red-600 flex-shrink-0" />
                        <span className="text-xs text-gray-600">To provide further peace of mind, we would love to send our loyal customers special offers, promotions & useful advice.</span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" required checked={form.agreeTerms} onChange={e => setForm({ ...form, agreeTerms: e.target.checked })}
                          className="mt-1 w-4 h-4 accent-red-600 flex-shrink-0" />
                        <span className="text-xs text-gray-600">I agree to the <Link to="/terms" className="text-red-600 font-bold hover:underline">Terms & Conditions</Link>. *</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Right: Repair Details */}
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4">
                      <h2 className="text-white font-black text-lg">Repair Details</h2>
                    </div>
                    <div className="p-5 space-y-4">
                      {repairItems.map((item: CartItem, index: number) => (
                        <div key={index} className="bg-red-50 rounded-xl p-4 flex items-start gap-3 border border-red-100 mb-3">
                          <Smartphone className="w-8 h-8 text-gray-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Repair Type:</p>
                            <p className="font-bold text-red-500 text-sm leading-snug mt-1">{item.repair}</p>
                            <p className="text-xs text-gray-500">{item.device}</p>
                            <p className="font-black text-gray-900 mt-1">{item.price}</p>
                          </div>
                        </div>
                      ))}

                      <div className="bg-gray-50 rounded-xl p-4 flex items-start gap-3 border border-gray-100">
                        <Package className="w-8 h-8 text-gray-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Mail-in Pack:</p>
                          <p className="text-sm text-gray-700 font-semibold mt-1">Royal Mail special delivery for maximum speed and security.</p>
                          <p className="font-black text-gray-900 mt-1">£{MAIL_IN_PRICE.toFixed(2)}</p>
                        </div>
                      </div>

                      <div className="border-t pt-3 flex justify-between items-center">
                        <span className="font-black text-gray-900">Total cost:</span>
                        <span className="font-black text-2xl text-red-600">£{totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Trust signals */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-5 space-y-3">
                    {[
                      { icon: Shield, text: `${repairItems[0]?.warranty || '6 Month'} warranty on all repairs`, color: 'text-green-600', bg: 'bg-green-100' },
                      { icon: Lock, text: 'Your data is 100% secure', color: 'text-blue-600', bg: 'bg-blue-100' },
                      { icon: Star, text: '4.9★ Trustpilot rating', color: 'text-yellow-600', bg: 'bg-yellow-100' },
                    ].map(({ icon: Icon, text, color, bg }) => (
                      <div key={text} className="flex items-center gap-3">
                        <div className={`w-9 h-9 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-4 h-4 ${color}`} />
                        </div>
                        <span className="text-sm font-semibold text-gray-700">{text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end mt-6 pb-2">
                <button type="submit"
                  className="px-10 py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 text-base">
                  Continue to Payment <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </section>
        )}

        {/* ── STEP 3 ── Payment */}
        {step === 3 && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
            <button onClick={() => goStep(2)} className="mb-6 flex items-center gap-2 text-gray-500 hover:text-red-600 font-semibold transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <h1 className="text-3xl sm:text-4xl font-black text-red-500 mb-2 text-center">Confirm Purchase</h1>
            <p className="text-gray-500 text-sm text-center mb-8">Secure checkout — your payment is encrypted and safe.</p>

            <form onSubmit={handlePayment}>
              <div className="grid md:grid-cols-5 gap-6">

                {/* Left: Cart + Payment */}
                <div className="md:col-span-3 space-y-5">

                  {/* Cart items */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4">
                      <h2 className="text-white font-black text-lg">Your Order</h2>
                    </div>
                    <div className="p-5 space-y-4">
                      {/* Repair item */}
                      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="w-12 h-12 bg-white rounded-xl border border-gray-200 flex items-center justify-center flex-shrink-0">
                          <Smartphone className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 text-sm">
                            {repairItems.length === 1 ? repairItems[0].repair : `${repairItems.length} repairs`}
                          </p>
                          <p className="text-xs text-gray-500">
                            {repairItems.length === 1 ? repairItems[0].device : `${repairItems.length} devices`}
                          </p>
                        </div>
                        <span className="font-black text-gray-900">£{repairTotal.toFixed(2)}</span>
                      </div>

                      {/* Mail-in pack */}
                      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="w-12 h-12 bg-white rounded-xl border border-gray-200 flex items-center justify-center flex-shrink-0">
                          <Package className="w-6 h-6 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 text-sm">Post in pack</p>
                          <p className="text-xs text-gray-500">Royal Mail special delivery</p>
                        </div>
                        <span className="font-black text-gray-900">£{MAIL_IN_PRICE.toFixed(2)}</span>
                      </div>

                      <div className="border-t border-gray-200 pt-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600 text-sm">Subtotal</span>
                          <span className="font-bold text-gray-900">£{totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-gray-600 text-sm">VAT (included)</span>
                          <span className="font-semibold text-gray-600">£0.00</span>
                        </div>
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
                          <span className="font-black text-gray-900 text-lg">Total</span>
                          <span className="font-black text-2xl text-red-600">£{totalPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Payment method */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-red-600 to-red-500 px-6 py-4">
                      <h2 className="text-white font-black text-lg flex items-center gap-2">
                        <Lock className="w-5 h-5" /> Secure Payment
                      </h2>
                    </div>
                    <div className="p-5">
                      {/* Method selector */}
                      <div className="grid grid-cols-2 gap-3 mb-5">
                        <button type="button" onClick={() => setPayMethod('paypal')}
                          className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${payMethod === 'paypal' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}>
                          <div className="w-10 h-10 bg-[#003087] rounded-xl flex items-center justify-center">
                            <span className="text-white font-black text-sm">P</span>
                          </div>
                          <span className="text-sm font-bold text-gray-800">PayPal</span>
                          <span className="text-xs text-gray-400">Pay with PayPal or Klarna</span>
                        </button>
                        <button type="button" onClick={() => setPayMethod('card')}
                          className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${payMethod === 'card' ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300'}`}>
                          <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-sm font-bold text-gray-800">Card</span>
                          <span className="text-xs text-gray-400">Credit or Debit</span>
                        </button>
                      </div>

                      {/* PayPal dummy */}
                      {payMethod === 'paypal' && (
                        <div className="bg-[#ffc439]/10 border border-[#ffc439]/40 rounded-2xl p-6 text-center space-y-4">
                          <div className="w-16 h-16 bg-[#003087] rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                            <span className="text-white font-black text-2xl">P</span>
                          </div>
                          <h3 className="font-black text-gray-900 text-lg">Pay with PayPal</h3>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            You can split your payment in 3 with <strong>Klarna</strong>, or checkout using <strong>PayPal</strong>.
                            <br />If you don't have a PayPal account, no worries — you can check out as a guest using a credit or debit card.
                          </p>
                          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 font-semibold flex items-start gap-2">
                            <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            PayPal integration coming soon. This will process your payment securely via PayPal.
                          </div>
                          {/* Dummy PayPal button */}
                          <button type="submit"
                            className="w-full py-4 bg-[#ffc439] hover:bg-[#f0b429] text-[#003087] font-black rounded-2xl shadow-lg transition-all text-base flex items-center justify-center gap-2">
                            <span className="text-[#003087] font-black text-xl">Pay</span>
                            <span className="text-[#0079c1] font-black text-xl">Pal</span>
                            <span className="ml-1">— £{totalPrice.toFixed(2)}</span>
                          </button>
                        </div>
                      )}

                      {/* Card form */}
                      {payMethod === 'card' && (
                        <div className="space-y-4">
                          <div>
                            <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Card Number *</label>
                            <div className="relative">
                              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input type="text" required maxLength={19} value={cardDetails.number}
                                onChange={e => setCardDetails({ ...cardDetails, number: e.target.value.replace(/[^\d\s]/g, '') })}
                                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none text-sm"
                                placeholder="1234 5678 9012 3456" />
                            </div>
                          </div>
                          <div>
                            <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Name on Card *</label>
                            <input type="text" required value={cardDetails.name} onChange={e => setCardDetails({ ...cardDetails, name: e.target.value })}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none text-sm" placeholder="John Doe" />
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">Expiry *</label>
                              <input type="text" required maxLength={5} value={cardDetails.expiry} onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none text-sm" placeholder="MM/YY" />
                            </div>
                            <div>
                              <label className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5 block">CVV *</label>
                              <input type="password" required maxLength={4} value={cardDetails.cvv} onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-red-500 outline-none text-sm" placeholder="•••" />
                            </div>
                          </div>
                          <button type="submit"
                            className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-black rounded-2xl shadow-lg transition-all text-base flex items-center justify-center gap-2">
                            <Lock className="w-5 h-5" /> Pay £{totalPrice.toFixed(2)} Securely
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right: Summary sidebar */}
                <div className="md:col-span-2 space-y-4">
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden">
                    <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-5 py-4">
                      <h2 className="text-white font-black">Order Summary</h2>
                    </div>
                    <div className="p-5 space-y-4">
                      {repairItems.map((item: CartItem, index: number) => (
                        <div key={index} className={`space-y-2 ${index > 0 ? 'border-t border-gray-100 pt-3' : ''}`}>
                          <div>
                            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Device</p>
                            <p className="font-bold text-gray-900 text-sm">{item.device}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Repair</p>
                            <p className="font-bold text-red-500 text-sm">{item.repair}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Price</p>
                            <p className="font-bold text-gray-900 text-sm">{item.price}</p>
                          </div>
                        </div>
                      ))}
                      <div>
                        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Delivery Address</p>
                        <p className="font-semibold text-gray-700 text-sm">{form.firstName} {form.lastName}</p>
                        <p className="text-gray-500 text-xs">{form.addressLine1}, {form.city}</p>
                        <p className="text-gray-500 text-xs">{form.postcode}</p>
                      </div>
                      <div className="border-t pt-3">
                        <div className="flex justify-between">
                          <span className="text-xs text-gray-500">Repair{repairItems.length > 1 ? 's' : ''}</span>
                          <span className="font-bold text-xs">£{repairTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs text-gray-500">Mail-in Pack</span>
                          <span className="font-bold text-xs">£{MAIL_IN_PRICE.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mt-2 pt-2 border-t">
                          <span className="font-black text-sm">Total</span>
                          <span className="font-black text-red-600">£{totalPrice.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Security badges */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-4 space-y-2">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">Secure & Trusted</p>
                    {[
                      { icon: Lock, text: '256-bit SSL encryption', color: 'text-green-600', bg: 'bg-green-100' },
                      { icon: Shield, text: 'PCI DSS compliant', color: 'text-blue-600', bg: 'bg-blue-100' },
                      { icon: AlertCircle, text: 'No hidden charges', color: 'text-orange-600', bg: 'bg-orange-100' },
                    ].map(({ icon: Icon, text, color, bg }) => (
                      <div key={text} className="flex items-center gap-3">
                        <div className={`w-8 h-8 ${bg} rounded-lg flex items-center justify-center`}>
                          <Icon className={`w-4 h-4 ${color}`} />
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{text}</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-center text-gray-400">
                    Any discounts for additional repairs will be added on the checkout stage.
                  </p>
                </div>
              </div>
            </form>
          </section>
        )}

        {/* ── STEP 4 ── Confirmation / Summary */}
        {step === 4 && orderComplete && (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

            {/* Success Banner */}
            <div className="text-center mb-10">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-5 shadow-xl shadow-green-200">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">Order Confirmed!</h1>
              <p className="text-gray-500 text-base">Thank you, {form.firstName}! Your mail-in repair is booked.</p>
            </div>

            {/* Reference card */}
            <div className="bg-gradient-to-br from-red-600 to-red-500 rounded-2xl p-8 text-center text-white mb-6 shadow-xl shadow-red-200">
              <p className="text-red-100 text-sm font-semibold uppercase tracking-widest mb-2">Your Order Reference</p>
              <p className="text-4xl font-black tracking-widest">{orderRef}</p>
              <p className="text-red-200 text-sm mt-3">Save this reference number for your records</p>
            </div>

            {/* Full summary */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden mb-6">
              <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4">
                <h2 className="text-white font-black text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5" /> Booking Summary
                </h2>
              </div>
              <div className="p-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Device & Repair */}
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Repair Details</p>
                    <div className="space-y-4">
                      {repairItems.map((item: CartItem, index: number) => (
                        <div key={index} className={`space-y-2 ${index > 0 ? 'border-t border-gray-100 pt-3' : ''}`}>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Device</span>
                            <span className="font-bold text-gray-900">{item.device}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Repair</span>
                            <span className="font-bold text-red-500 text-right max-w-[200px]">{item.repair}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Warranty</span>
                            <span className="font-bold text-green-600">{item.warranty}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Repair time</span>
                            <span className="font-bold text-gray-900">{item.time}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Price</span>
                            <span className="font-bold text-gray-900">{item.price}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Personal */}
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Your Details</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Name</span>
                        <span className="font-bold text-gray-900">{form.firstName} {form.lastName}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Email</span>
                        <span className="font-bold text-gray-900 text-right max-w-[200px] break-words">{form.email}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Phone</span>
                        <span className="font-bold text-gray-900">{form.phone}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Address</span>
                        <span className="font-bold text-gray-900 text-right">{form.city}, {form.postcode}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment total */}
                <div className="border-t border-gray-100 mt-6 pt-5 flex justify-between items-center">
                  <div>
                    <span className="text-gray-500 text-sm">Payment method</span>
                    <p className="font-bold text-gray-900">{payMethod === 'paypal' ? 'PayPal' : 'Credit/Debit Card'}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-500 text-sm">Amount paid</span>
                    <p className="font-black text-2xl text-red-600">£{totalPrice.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* What's next */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-md p-6 mb-6">
              <h3 className="font-black text-gray-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-red-500" /> What Happens Next?
              </h3>
              <div className="space-y-4">
                {[
                  { step: '1', icon: Mail, text: `Check your inbox at ${form.email} for your order confirmation email.`, color: 'bg-blue-600' },
                  { step: '2', icon: Package, text: 'We\'ll dispatch your mail-in pack via Royal Mail within 1–2 business days.', color: 'bg-orange-500' },
                  { step: '3', icon: Truck, text: 'Place your device in the pack and drop it at any post office.', color: 'bg-purple-600' },
                  { step: '4', icon: Wrench, text: `We'll repair your ${repairItems.length === 1 ? repairItems[0].device : 'devices'} and return ${repairItems.length === 1 ? 'it' : 'them'} within 5–8 business days.`, color: 'bg-red-600' },
                  { step: '5', icon: CheckCircle, text: 'Your repaired device is delivered back to you, as good as new!', color: 'bg-green-600' },
                ].map(({ step, icon: Icon, text, color }) => (
                  <div key={step} className="flex items-start gap-4">
                    <div className={`w-9 h-9 ${color} rounded-full flex items-center justify-center flex-shrink-0 shadow-md`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed pt-1.5">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pb-4">
              <Link to="/"
                className="px-8 py-3 bg-gray-900 hover:bg-gray-800 text-white font-black rounded-2xl transition-colors flex items-center justify-center gap-2">
                Return to Home
              </Link>
              <button onClick={() => window.print()}
                className="px-8 py-3 bg-white border-2 border-gray-200 hover:border-red-500 text-gray-700 font-black rounded-2xl transition-colors flex items-center justify-center gap-2">
                <Printer className="w-5 h-5" /> Print Summary
              </button>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

function Wrench(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}
