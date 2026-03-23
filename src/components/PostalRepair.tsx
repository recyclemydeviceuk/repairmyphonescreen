import { Calendar, Package, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

function PostalRepair() {
  const steps = [
    {
      icon: Calendar,
      step: '01',
      title: 'Book Your Repair Online',
      description: 'Pay online and receive your unique order number'
    },
    {
      icon: Package,
      step: '02',
      title: 'Post Your Phone to Us',
      description: 'Package securely and post to our repair centre'
    },
    {
      icon: Wrench,
      step: '03',
      title: 'We Repair & Post Back',
      description: 'Same-day repair with genuine parts via Royal Mail'
    }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            How Our Postal Repair Works
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connector line - hidden on mobile */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-red-300 to-transparent z-0" style={{ width: 'calc(100% - 4rem)' }} />
                )}
                
                {/* Card */}
                <div className="relative bg-white rounded-3xl p-8 border border-gray-200 hover:border-red-200 hover:shadow-xl transition-all duration-300 group">
                  {/* Step Number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-5xl font-bold text-gray-100 group-hover:text-red-200 transition-colors">
                      {step.step}
                    </span>
                    <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="mt-12 text-center">
          <Link to="/book-repair" className="inline-block px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PostalRepair;
