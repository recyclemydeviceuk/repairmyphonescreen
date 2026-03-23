import { Shield, Clock, Wrench, Users, CheckCircle, Award, MapPin, Star, ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import ReviewsSection from '../components/ReviewsSection';

const features = [
  { icon: Clock, title: 'Express Repairs', desc: "Over 90% of our repairs are completed on the very same day. We know your device is your lifeline and you can't afford to wait." },
  { icon: Wrench, title: 'Premium Parts', desc: 'We strictly use the highest grade replacement parts available, meeting or exceeding OEM specifications every time.' },
  { icon: Shield, title: '6-Month Warranty', desc: 'Every repair is backed by our comprehensive 6-month warranty on parts and workmanship — no small print.' },
  { icon: Users, title: 'Expert Technicians', desc: 'Our certified technicians undergo rigorous, ongoing training and have mastered everything from screen swaps to micro-soldering.' },
  { icon: CheckCircle, title: 'No Fix, No Fee', desc: "Transparency is everything to us. If we can't fix your device, you won't pay a single penny for the attempt." },
  { icon: MapPin, title: 'Nationwide Network', desc: 'With hundreds of stores across the UK and a fully insured postal service, expert repairs are never far away.' },
];

const stats = [
  { value: '1M+', label: 'Devices Repaired' },
  { value: '200+', label: 'Nationwide Stores' },
  { value: '99%', label: 'Same-Day Repairs' },
  { value: '10+', label: 'Years Experience' },
];



export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 py-12 sm:py-16 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            Trusted by 1 Million+ Customers Across the UK
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
            The UK's Most Trusted<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-500">Device Repair Experts</span>
          </h1>
          <p className="text-gray-400 text-base sm:text-lg font-light max-w-2xl mx-auto mb-6 leading-relaxed">
            Since our founding, we've set the gold standard for fast, reliable, and honest device repairs — with a nationwide network that puts expert help right on your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/locations" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200">
              <MapPin className="w-5 h-5" /> Find Your Store
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl border border-white/20 transition-all duration-200">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-red-600 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(stat => (
              <div key={stat.label}>
                <p className="text-4xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-red-200 text-sm font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-red-600 text-sm font-bold uppercase tracking-widest mb-4">Our Story</p>
              <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">
                We Saw an Industry That<br />
                <span className="text-red-600">Needed Fixing.</span>
              </h2>
              <p className="text-gray-500 text-lg mb-5 leading-relaxed">
                We saw an industry plagued by slow turnarounds, hidden fees, and unreliable parts. So we decided to change the standard — building a network of repair centres where honesty, speed, and quality are non-negotiable.
              </p>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Today, over a million customers have trusted us with their most essential devices. We're proud of every one of those repairs and of the team that makes it all possible.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="font-black text-gray-900">Certified</p>
                    <p className="text-sm text-gray-400">Expert Technicians</p>
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center shrink-0">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="font-black text-gray-900">Guaranteed</p>
                    <p className="text-sm text-gray-400">6-Month Warranty</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-red-100 to-gray-100 rounded-3xl transform rotate-2 pointer-events-none"></div>
              <img
                src="https://images.unsplash.com/photo-1588691880482-ebc3e61ff0ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Phone repair technician at work"
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[520px]"
              />
              {/* Floating badge */}
              <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl px-5 py-4 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-black text-gray-900 text-lg">No Fix, No Fee</p>
                  <p className="text-gray-400 text-sm">We mean it.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-red-600 text-sm font-bold uppercase tracking-widest mb-3">Why Choose Us</p>
            <h2 className="text-4xl font-black text-gray-900 mb-4">We Don't Just Fix Devices.<br />We Deliver Peace of Mind.</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">Here is what you can expect every single time you trust us with your device.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-red-100 transition-all duration-200 group">
                <div className="w-14 h-14 bg-gray-900 group-hover:bg-red-600 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed text-[15px]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReviewsSection />

      {/* CTA */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 py-24 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-black text-white mb-5">Ready for the Best Repair Experience?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Whether it's a shattered screen, a drained battery, or complex board-level damage, our experts are ready.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/locations" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200">
              <MapPin className="w-5 h-5" /> Find Nearest Store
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
