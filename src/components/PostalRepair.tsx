import { MousePointerClick, PackageCheck, Truck } from 'lucide-react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const steps = [
  {
    number: '01',
    icon: MousePointerClick,
    title: 'Book Online',
    description: 'Pay online and receive a unique order number to track your repair.',
    lottie: 'https://lottie.host/815465b1-e58c-4751-80f0-307be89151fe/9bCkO2dQde.lottie',
  },
  {
    number: '02',
    icon: PackageCheck,
    title: 'Post Your Device',
    description: 'Pack securely and post to our repair centre — we start work the moment it arrives.',
    lottie: 'https://lottie.host/62264d29-b275-4491-919c-73bc1b9eae01/LW1u57OCYj.lottie',
  },
  {
    number: '03',
    icon: Truck,
    title: 'Repaired & Sent Back',
    description: 'Same-day fix with genuine parts, returned via Royal Mail Special Delivery.',
    lottie: 'https://lottie.host/ec06f879-2c67-4b82-bd4e-af3ca0b470b3/Wc7SqfEumj.lottie',
  },
];

function PostalRepair() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight">
            How Our{' '}
            <span className="text-red-600">Postal Repair</span>{' '}
            Process Works
          </h2>
          <p className="mt-4 text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            No hassle — send your device to us and we'll fix it fast with genuine parts and post it straight back to you.
          </p>
        </div>

        {/* 3-column cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map(({ number, icon: Icon, title, description, lottie }) => (
            <div
              key={number}
              className="bg-white rounded-3xl p-7 border border-gray-200 hover:border-red-200 hover:shadow-lg transition-all duration-300 flex flex-col gap-5 h-full"
            >
              {/* Step badge + icon row */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-red-600 text-white text-sm font-black shadow-md">
                  {number}
                </span>
                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-red-600" />
                </div>
              </div>

              {/* Illustration */}
              <div className="flex items-center justify-center h-64 bg-gray-50 rounded-2xl overflow-hidden">
                {lottie ? (
                  <DotLottieReact src={lottie} loop autoplay style={{ width: 260, height: 260 }} />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center shadow-inner">
                    <Icon className="w-10 h-10 text-red-500" />
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-lg font-black text-gray-900 leading-snug">{title}</h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PostalRepair;
