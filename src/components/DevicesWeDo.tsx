import { Link } from 'react-router-dom';

const devices = [
  {
    label: 'Phones',
    image: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1774448122/Repair_Your_Phone_iypcth.png',
    state: { deviceType: 'phone' },
  },
  {
    label: 'Tablets',
    image: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1774448122/Repair_Your_Tablet_irlygv.png',
    state: { deviceType: 'tablet' },
  },
];

function DevicesWeDo() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 tracking-tight">
            Devices We Repair
          </h2>
          <div className="mt-3 mx-auto w-12 h-1 bg-red-500 rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {devices.map(({ label, image, state }) => (
            <div key={label} className="group relative overflow-hidden rounded-3xl">
              {/* Device image — full natural width */}
              <img
                src={image}
                alt={label}
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.03]"
                draggable={false}
              />

              {/* Hover overlay — button only, no overlay at rest */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Link
                  to="/book-repair"
                  state={state}
                  className="px-7 py-3 bg-red-600 hover:bg-red-700 text-white text-sm font-bold rounded-full shadow-xl transition-all duration-200 hover:scale-105"
                >
                  Book Repair
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default DevicesWeDo;
