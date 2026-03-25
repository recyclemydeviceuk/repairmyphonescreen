import { Link } from 'react-router-dom';

const brands = [
  {
    name: 'Apple',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/purepng.com-apple-logologobrand-logoiconslogos-251519938788qhgdl_xqyc0y.png',
  },
  {
    name: 'Samsung',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944773/530-5309308_samsung-logo-70kb-samsung-india-logo-png-transparent-removebg-preview_mhzbxf.png',
  },
  {
    name: 'Sony',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/sony-logo-png-transparent_t4elwp.png',
  },
  {
    name: 'Google Pixel',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/Google-pixel-wordmark-logo_wmlecz.jpg',
  },
  {
    name: 'Huawei',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944714/Huawei_Standard_logo.svg_b4lrzq.png',
  },
  {
    name: 'Nokia',
    logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/Nokia-PNG-Clipart-Background_rtvytw.png',
  },
];

function BrandRepairs() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Left-aligned heading */}
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
          Repair Your Phone by Brand
        </h2>
        <p className="mt-1 text-gray-500 text-sm">
          Select your brand and we'll fix it fast with genuine parts.
        </p>

        {/* Divider with centered label */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 whitespace-nowrap">Choose Your Brand To Book A Repair</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Brand grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              to="/book-repair"
              state={{ brandName: brand.name }}
              className="group flex flex-col items-center gap-3"
            >
              <div className="w-full aspect-square bg-white border border-gray-200 rounded-2xl flex items-center justify-center p-4 group-hover:border-red-300 group-hover:shadow-md transition-all duration-200">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  draggable={false}
                />
              </div>
              <span className="text-xs text-gray-600 font-medium text-center">{brand.name}</span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BrandRepairs;
