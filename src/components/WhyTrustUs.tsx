import { ShieldCheck, BadgeCheck, Zap, Truck } from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    label: 'Certified Repair\nProfessionals',
  },
  {
    icon: BadgeCheck,
    label: 'Transparent Repair\nPricing',
  },
  {
    icon: Zap,
    label: 'Same-Day Repair\nCompletion',
  },
  {
    icon: Truck,
    label: 'Free Postal Repair\nAcross the UK',
  },
];

function WhyTrustUs() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-5xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
          Why People{' '}
          <span className="text-red-600">Trust RepairMyPhoneScreen</span>
        </h2>
        <p className="text-gray-500 text-base mb-14">
          We're built to make phone repairs simple, transparent, and stress-free.
        </p>

        {/* Icons Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10">
          {reasons.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-4">
              {/* Icon with green check badge */}
              <div className="relative w-16 h-16">
                <div className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center bg-white">
                  <Icon className="w-8 h-8 text-gray-800 stroke-[1.5]" />
                </div>
                {/* Green checkmark badge */}
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center shadow">
                  <svg
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>

              {/* Label */}
              <p className="text-sm text-gray-600 text-center leading-snug whitespace-pre-line">
                {label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WhyTrustUs;
