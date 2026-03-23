import { Link } from 'react-router-dom';

function AboutUs() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              About Repair My Phone Screen
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              A subsidiary of Fonebox Ltd and one of the UK's leading mobile phone screen repair brands. We offer express smartphone and tablet repairs at competitive prices.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our qualified technicians are experts in mobile phone repairs. We specialise in iPhone, iPad, Samsung and all popular smartphone brands. Simply select your repair type and send your device to us.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link to="/book-repair" className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
                Book Your Repair
              </Link>
              <Link to="/contact" className="inline-block px-6 py-3 bg-white border-2 border-gray-300 hover:border-red-600 text-gray-700 hover:text-red-600 font-semibold rounded-full transition-all duration-200">
                Any Questions?
              </Link>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <img
              src="https://res.cloudinary.com/dpkcimnb2/image/upload/v1774094777/ABout_us_section_image_qteewz.png"
              alt="About Repair My Phone Screen"
              className="w-full h-auto"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
