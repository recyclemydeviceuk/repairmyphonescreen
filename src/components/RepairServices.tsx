import { Link } from 'react-router-dom';

function RepairServices() {
  const services = [
    {
      name: 'Back Replacement',
      image: 'https://res.cloudinary.com/dpkcimnb2/image/upload/v1774092905/Back_replacement_th6gqs.png'
    },
    {
      name: 'Battery Replacement',
      image: 'https://res.cloudinary.com/dpkcimnb2/image/upload/v1774092905/Battery_Replacement_ynyflz.png'
    },
    {
      name: 'Charging Point',
      image: 'https://res.cloudinary.com/dpkcimnb2/image/upload/v1774092905/Charging_Point_vjm5nr.png'
    },
    {
      name: 'Rear Camera',
      image: 'https://res.cloudinary.com/dpkcimnb2/image/upload/v1774092905/Rear_Camera_trqtc5.png'
    },
    {
      name: 'Screen Replacement',
      image: 'https://res.cloudinary.com/dpkcimnb2/image/upload/v1774092905/Screen_Replacement_tbvhjn.png'
    },
    {
      name: 'Full Diagnostics',
      image: 'https://res.cloudinary.com/dpkcimnb2/image/upload/v1774092908/Full_Diagnostics_d4ld03.png'
    }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Repairs We Do
          </h2>
        </div>

        {/* Images Grid - 3 per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <Link
              key={index}
              to="/book-repair"
              state={{ repairType: service.name }}
              className="group p-1 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl hover:from-red-100 hover:to-blue-100 transition-all duration-300 cursor-pointer block"
            >
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                draggable={false}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RepairServices;
