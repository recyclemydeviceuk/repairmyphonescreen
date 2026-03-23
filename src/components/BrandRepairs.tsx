import { Link } from 'react-router-dom';

function BrandRepairs() {
  const brands = [
    {
      name: 'Apple',
      logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/purepng.com-apple-logologobrand-logoiconslogos-251519938788qhgdl_xqyc0y.png'
    },
    {
      name: 'Samsung',
      logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944773/530-5309308_samsung-logo-70kb-samsung-india-logo-png-transparent-removebg-preview_mhzbxf.png'
    },
    {
      name: 'Sony',
      logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/sony-logo-png-transparent_t4elwp.png'
    },
    {
      name: 'Google Pixel',
      logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/Google-pixel-wordmark-logo_wmlecz.jpg'
    },
    {
      name: 'Huawei',
      logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944714/Huawei_Standard_logo.svg_b4lrzq.png'
    },
    {
      name: 'Nokia',
      logo: 'https://res.cloudinary.com/dn2sab6qc/image/upload/v1773944712/Nokia-PNG-Clipart-Background_rtvytw.png'
    }
  ];

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-left mb-8">
          Brand Repairs
        </h2>

        {/* Grid of brand cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              to="/book-repair"
              state={{ brandName: brand.name }}
              className="group cursor-pointer block"
            >
              <div className="relative bg-white rounded-2xl border-2 border-black overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-40 sm:h-48 flex items-center justify-center p-6">
                <img
                  src={brand.logo}
                  alt={`${brand.name} repairs`}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  draggable={false}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandRepairs;
