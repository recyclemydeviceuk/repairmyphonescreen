import { Link } from 'react-router-dom';
import { Star, Shield, Users } from 'lucide-react';

const deviceCategories = [
  {
    label: 'Phone',
    deviceImage: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773943905/Phone_fvbgkm.png',
    to: '/book-repair',
    state: { deviceType: 'phone' },
  },
  {
    label: 'Tablet',
    deviceImage: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773943906/Tablet_nx3njk.png',
    to: '/book-repair',
    state: { deviceType: 'tablet' },
  },
];

const collageImages = [
  {
    src: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1774457186/pleased-carefree-woman-cute-red-dress_akqisk.jpg',
    alt: 'Happy customer with repaired phone',
    className: 'col-span-1 row-span-1',
  },
  {
    src: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1774457188/repairman-uses-magnifier-tweezers-repair-damaged-smartphone-close-up-photo-disassembled-smartphone_udzuoo.jpg',
    alt: 'Technician repairing phone',
    className: 'col-span-1 row-span-1',
  },
  {
    src: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1774457190/electronic-technician-holds-two-identical-smartphones-comparison-one-hand-broken-another-new_qbprwp.jpg',
    alt: 'Phone repair service',
    className: 'col-span-1 row-span-1',
  },
  {
    src: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1774457316/yung-bearded-master-looks-inside-disassembled-electronic-device-while-repairing-it-with-tools_zzec0r.jpg',
    alt: 'Customer satisfied with repair',
    className: 'col-span-1 row-span-1',
  },
];

const stats = [
  { icon: Star, value: '4.9★', label: 'Trustpilot Rating', color: 'text-red-600' },
  { icon: Shield, value: '50k+', label: 'Repairs Done', color: 'text-red-600' },
  { icon: Users, value: '30k+', label: 'Happy Customers', color: 'text-red-600' },
];

function Hero() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col gap-6">

            {/* Headline */}
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
                UK's Trusted{' '}
                <span className="text-red-600">Phone & Tablet</span>
                {' '}Repair Service
              </h1>
              <p className="mt-4 text-gray-500 text-base leading-relaxed max-w-md">
                Repair My Phone Screen is the UK's go-to repair specialist for iPhones, Samsung, iPads and more — with same-day fixes, 6-month warranty, and free diagnostics.
              </p>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <Link
                to="/book-repair"
                className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-md transition-all duration-200 text-sm"
              >
                Book a Repair
              </Link>
              <Link
                to="/how-it-works"
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl transition-all duration-200 text-sm"
              >
                How It Works
              </Link>
            </div>

            {/* Devices You Can Repair */}
            <div>
              <p className="text-sm font-bold text-gray-700 mb-3">Devices We Repair :</p>
              <div className="grid grid-cols-2 gap-3">
                {deviceCategories.map((cat) => (
                  <Link
                    key={cat.label}
                    to={cat.to}
                    state={cat.state}
                    className="flex flex-col items-center gap-2 bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-2xl p-4 transition-all duration-200 group cursor-pointer"
                  >
                    <div className="w-16 h-16 flex items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm">
                      <img
                        src={cat.deviceImage}
                        alt={cat.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        draggable={false}
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-700 group-hover:text-red-600 transition-colors">
                      {cat.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Stats bar */}
            <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-gray-100">
              {stats.map(({ icon: Icon, value, label, color }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className={`w-5 h-5 ${color}`} />
                  <div>
                    <p className={`font-black text-base ${color} leading-none`}>{value}</p>
                    <p className="text-xs text-gray-500 leading-tight">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT COLUMN: 2×2 Collage ── */}
          <div className="grid grid-cols-2 grid-rows-2 gap-3 h-[420px] sm:h-[480px] lg:h-[520px]">
            {collageImages.map((img, i) => (
              <div
                key={i}
                className="rounded-2xl overflow-hidden bg-gray-100 shadow-md"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
