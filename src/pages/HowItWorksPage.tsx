import { Package, Wrench, Truck, MapPin, ShieldCheck, Clock, Star, ArrowRight, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const steps = [
  {
    number: '01',
    icon: Package,
    color: 'bg-blue-600',
    glow: 'shadow-blue-500/30',
    badge: 'bg-blue-50 text-blue-700 border-blue-100',
    title: 'Book Your Repair Online',
    description:
      'Pay for your postal repair service online using our website and you will receive a unique order number. You can also create an account which will allow you to sign in and see the progress of your repair at any time.',
    cta: { label: 'Book a Repair Now', href: '/book-repair' },
    highlights: [
      'Instant online booking',
      'Unique order number issued',
      'Track repair progress via your account',
    ],
  },
  {
    number: '02',
    icon: Truck,
    color: 'bg-red-600',
    glow: 'shadow-red-500/30',
    badge: 'bg-red-50 text-red-700 border-red-100',
    title: 'Post Your Phone to Us',
    description:
      'Place your phone in a sealed box or jiffy bag and post it to our Technical Repair Centre. Our technicians start repairing your mobile phone as soon as we receive it. Make sure you package your device securely and include a note with your unique order number.',
    address: {
      name: 'Technical Repair Centre',
      lines: ['Fonebox', '117 Friargate', 'Preston', 'PR1 2EE'],
    },
    highlights: [
      'Use any sturdy, padded packaging',
      'Include your unique order number',
      'Repairs begin the moment we receive it',
    ],
  },
  {
    number: '03',
    icon: Wrench,
    color: 'bg-green-600',
    glow: 'shadow-green-500/30',
    badge: 'bg-green-50 text-green-700 border-green-100',
    title: 'We Repair & Post It Back',
    description:
      'Our technicians aim to repair your phone the same day we receive it. We only use the highest quality, genuine replacement parts. Once your phone has been fixed, we will post it back to you using Royal Mail\'s Special Delivery — fully tracked and insured.',
    highlights: [
      'Same-day repair turnaround',
      'Genuine, premium-grade parts only',
      'Returned via Royal Mail Special Delivery',
    ],
  },
];

const trustPoints = [
  { icon: ShieldCheck, title: '6-Month Warranty', desc: 'All postal repairs carry our full 6-month parts & labour warranty.' },
  { icon: Clock, title: 'Same-Day Turnaround', desc: 'We aim to repair and dispatch your device the very same day we receive it.' },
  { icon: Star, title: 'Genuine Parts', desc: 'Only the highest quality, genuine replacement parts used on every repair.' },
  { icon: CheckCircle, title: 'No Fix, No Fee', desc: "If we can't fix your device you simply won't be charged. No questions asked." },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 py-12 sm:py-16 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
            <Truck className="w-4 h-4 text-red-400" />
            Postal Repair Service
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
            How Our Postal<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-500">Repair Works</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light max-w-2xl mx-auto mb-6 leading-relaxed">
            Getting your phone repaired has never been this easy. Just 3 simple steps and your device will be back in your hands — as good as new.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-repair" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200">
              Book a Repair <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/locations" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 transition-all duration-200">
              <MapPin className="w-5 h-5" /> Find a Store Instead
            </Link>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {/* Connector line between steps */}
                {i < steps.length - 1 && (
                  <div className="hidden sm:block absolute left-[52px] top-full w-0.5 h-8 bg-gradient-to-b from-gray-200 to-transparent z-0" />
                )}

                <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 sm:p-10 hover:border-gray-300 hover:shadow-lg transition-all duration-300 group">
                  <div className="flex flex-col sm:flex-row gap-8">

                    {/* Step Icon */}
                    <div className="shrink-0 flex flex-col items-center sm:items-start gap-3">
                      <div className={`w-[104px] h-[104px] ${step.color} rounded-3xl flex items-center justify-center shadow-xl ${step.glow} shadow-2xl group-hover:scale-105 transition-transform duration-300`}>
                        <step.icon className="w-12 h-12 text-white" />
                      </div>
                      <span className={`text-xs font-black border rounded-full px-3 py-1 tracking-widest uppercase ${step.badge}`}>
                        Step {step.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">{step.title}</h2>
                      <p className="text-gray-500 text-lg leading-relaxed mb-6">{step.description}</p>

                      {/* Highlights */}
                      <div className="flex flex-col gap-2 mb-6">
                        {step.highlights.map((h, hi) => (
                          <div key={hi} className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                            <span className="text-gray-600 text-[15px] font-medium">{h}</span>
                          </div>
                        ))}
                      </div>

                      {/* Address block for step 2 */}
                      {step.address && (
                        <div className="bg-white border border-gray-200 rounded-2xl p-5 inline-flex gap-4 items-start mb-6">
                          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shrink-0">
                            <MapPin className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-black text-gray-900 text-sm mb-1">{step.address.name}</p>
                            <address className="not-italic text-gray-500 text-sm leading-relaxed">
                              {step.address.lines.map((line, li) => (
                                <span key={li}>{line}<br /></span>
                              ))}
                            </address>
                          </div>
                        </div>
                      )}

                      {/* CTA */}
                      {step.cta && (
                        <Link
                          to={step.cta.href}
                          className={`inline-flex items-center gap-2 px-6 py-3 ${step.color} hover:opacity-90 text-white font-bold rounded-xl transition-all duration-200 shadow-sm`}
                        >
                          {step.cta.label} <ArrowRight className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-red-600 text-sm font-bold uppercase tracking-widest mb-3">Why Trust Us</p>
            <h2 className="text-4xl font-black text-gray-900 mb-4">Every Repair, Every Time</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">Our promise to every customer who trusts us with their device.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {trustPoints.map((tp, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-200 p-7 text-center hover:shadow-md hover:border-red-100 transition-all duration-200 group">
                <div className="w-14 h-14 bg-gray-900 group-hover:bg-red-600 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-colors duration-300">
                  <tp.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-black text-gray-900 mb-2">{tp.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{tp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 py-24 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex w-16 h-16 bg-red-600 rounded-2xl items-center justify-center mb-6 shadow-xl">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-5">Ready to Get Started?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Book your postal repair today and we'll have your device back to you in no time — fully repaired and covered by our 6-month warranty.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-repair" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200">
              <Package className="w-5 h-5" /> Book a Repair
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 transition-all duration-200">
              Contact Support
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
