import { Shield, Clock, Users, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

function USPs() {
  const features = [
    {
      icon: Clock,
      title: 'Same Day Repair',
      description: 'Quick turnaround time - most repairs completed within hours'
    },
    {
      icon: Shield,
      title: '90 Day Warranty',
      description: 'All repairs backed by our comprehensive warranty guarantee'
    },
    {
      icon: Users,
      title: 'Expert Technicians',
      description: 'Certified professionals with years of experience'
    },
    {
      icon: MapPin,
      title: 'Walk-in Service',
      description: 'Visit our Preston location for instant repair service'
    }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose Us
          </h2>
          <p className="text-gray-300 text-lg">
            Professional repair services you can trust
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-red-600 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-500/10 to-transparent rounded-2xl transform translate-x-8 -translate-y-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link to="/book-repair" className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200">
            Book Your Repair Now
          </Link>
        </div>
      </div>
    </section>
  );
}

export default USPs;
