import { ShieldCheck, Clock, Wrench, RotateCcw, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { icon: Clock, label: 'Same-Day Repair Turnaround' },
  { icon: ShieldCheck, label: '12 Months Warranty Included' },
  { icon: Wrench, label: 'Genuine, Premium-Grade Parts' },
  { icon: RotateCcw, label: 'No Fix, No Fee Guarantee' },
  { icon: Star, label: 'Rated Excellent on Trustpilot' },
];

function TrustBanner() {
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 bg-gray-100">
      <div className="max-w-6xl mx-auto">

        {/* Banner: left red block + right white card side by side */}
        <div className="rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-lg">

          {/* Left — red background with content */}
          <div className="bg-red-600 flex-1 px-10 py-10 flex flex-col justify-center gap-5">
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-snug">
              Fast. Reliable.<br />Trusted Repairs.
            </h2>
            <a
              href="https://uk.trustpilot.com/review/repairmyphonescreen.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 w-fit"
            >
              <span className="text-white text-base font-bold">Excellent</span>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <div key={s} className="w-6 h-6 bg-[#00B67A] flex items-center justify-center rounded-sm">
                    <Star className="w-3.5 h-3.5 fill-white text-white" />
                  </div>
                ))}
              </div>
              <span className="text-white/70 text-sm">✦ Trustpilot</span>
            </a>
            <Link
              to="/book-repair"
              className="w-fit px-8 py-3 bg-white text-red-600 text-base font-bold rounded-full shadow hover:bg-gray-50 transition-all duration-200"
            >
              Book a Repair
            </Link>
          </div>

          {/* Right — white card with feature list, lighter red bg behind it */}
          <div className="relative bg-red-600 md:w-80 flex items-center justify-center p-5">
            {/* Dark circular badge — top right corner of card */}
            <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center shadow-xl z-20">
              <Wrench className="w-4 h-4 text-white" />
            </div>

            {/* White card */}
            <div className="w-full bg-white rounded-2xl shadow-md py-1">
              {features.map(({ icon: Icon, label }, i) => (
                <div key={label}>
                  <div className="flex items-center gap-3 px-5 py-3">
                    <Icon className="w-4 h-4 text-red-500 shrink-0" />
                    <span className="text-sm text-gray-600 font-medium">{label}</span>
                  </div>
                  {i < features.length - 1 && <div className="mx-5 h-px bg-gray-100" />}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default TrustBanner;
