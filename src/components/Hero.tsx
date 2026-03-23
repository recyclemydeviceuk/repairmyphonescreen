import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="w-full">
      <Link to="/book-repair" className="block w-full">
        <img
          src="https://res.cloudinary.com/dn2sab6qc/image/upload/v1773941766/Homepage_Banner_slpid5.png"
          alt="Homepage Banner"
          className="w-full h-auto max-h-[200px] sm:max-h-[300px] md:max-h-[400px] lg:max-h-none object-cover object-center"
          draggable={false}
        />
      </Link>
    </section>
  );
}

export default Hero;
