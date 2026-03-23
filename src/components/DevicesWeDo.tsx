import { Link } from 'react-router-dom';

function DevicesWeDo() {
  return (
    <section className="bg-gray-50 py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 text-center mb-12">
          Devices We Do 
        </h2>

        {/* Two Columns */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Phones Column */}
          <div className="group">
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-96 sm:h-[450px]">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-red-100 opacity-50" />
              
              {/* Image - positioned to look like it's coming out */}
              <div className="absolute -right-10 sm:-right-16 top-1/2 -translate-y-1/2 w-64 sm:w-80 lg:w-96 transform group-hover:scale-105 group-hover:-translate-x-2 transition-transform duration-500">
                <img
                  src="https://res.cloudinary.com/dn2sab6qc/image/upload/v1773943905/Phone_fvbgkm.png"
                  alt="Phone Repairs"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                  draggable={false}
                />
              </div>

              {/* Content - centered vertically */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-center items-start">
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">
                  Phones
                </h3>
                <div className="mt-3 w-12 h-1 bg-red-500 rounded-full" />
                <Link to="/book-repair" state={{ deviceType: 'phone' }} className="mt-6 inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
                  Book Repair
                </Link>
              </div>

              {/* Hover overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 bg-gradient-to-t from-red-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Tablets Column */}
          <div className="group">
            <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-96 sm:h-[450px]">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 opacity-50" />
              
              {/* Image - positioned to look like it's coming out */}
              <div className="absolute -right-10 sm:-right-16 top-1/2 -translate-y-1/2 w-72 sm:w-96 lg:w-[450px] transform group-hover:scale-105 group-hover:-translate-x-2 transition-transform duration-500">
                <img
                  src="https://res.cloudinary.com/dn2sab6qc/image/upload/v1773943906/Tablet_nx3njk.png"
                  alt="Tablet Repairs"
                  className="w-full h-auto object-contain drop-shadow-2xl"
                  draggable={false}
                />
              </div>

              {/* Content - centered vertically */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-center items-start">
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">
                  Tablets
                </h3>
                <div className="mt-3 w-12 h-1 bg-blue-500 rounded-full" />
                <Link to="/book-repair" state={{ deviceType: 'tablet' }} className="mt-6 inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-200">
                  Book Repair
                </Link>
              </div>

              {/* Hover overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 bg-gradient-to-t from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DevicesWeDo;
