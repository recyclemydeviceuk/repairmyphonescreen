import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Book a Repair', href: '/book-repair' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'About Us', href: '/about' },
    { name: 'Locations', href: '/locations' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const repairs = [
    { name: 'iPhone Repairs', href: '/book-repair' },
    { name: 'Samsung Repairs', href: '/book-repair' },
    { name: 'iPad Repairs', href: '/book-repair' },
    { name: 'Screen Replacement', href: '/book-repair' },
    { name: 'Battery Replacement', href: '/book-repair' },
  ];

  const legal = [
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Our Warranty', href: '/warranty' },
    { name: 'FAQs', href: '/faqs' },
  ];

  return (
    <footer className="bg-gray-950 text-gray-400 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand & Contact */}
          <div className="lg:pr-8">
            <Link to="/" className="inline-block mb-8">
              <img
                src="https://res.cloudinary.com/dn2sab6qc/image/upload/v1773930131/repair-my-phone-screen-logo_jmngqv.webp"
                alt="Repair My Phone Screen"
                className="h-14 object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:bg-gray-900 hover:border-red-900/30 transition-colors">
                <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed text-gray-300">Fonebox,<br />117 Friargate,<br />Preston, PR1 2EE</span>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:bg-gray-900 hover:border-red-900/30 transition-colors">
                <Phone className="w-5 h-5 text-red-500 shrink-0" />
                <a href="tel:03332244018" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">0333 224 4018</a>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-900/50 border border-gray-800/50 hover:bg-gray-900 hover:border-red-900/30 transition-colors">
                <Mail className="w-5 h-5 text-red-500 shrink-0" />
                <a href="mailto:info@repairmyphonescreen.co.uk" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors truncate">info@repairmyphonescreen.co.uk</a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-black tracking-wide mb-6">Explore</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="flex items-center gap-2 group text-sm font-medium hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Repairs */}
          <div>
            <h3 className="text-white text-lg font-black tracking-wide mb-6">Our Services</h3>
            <ul className="space-y-3">
              {repairs.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="flex items-center gap-2 group text-sm font-medium hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div>
            <h3 className="text-white text-lg font-black tracking-wide mb-6">Legal</h3>
            <ul className="space-y-3 mb-10">
              {legal.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="flex items-center gap-2 group text-sm font-medium hover:text-white transition-colors">
                    <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-red-500 group-hover:translate-x-1 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-4">Connect With Us</h3>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-12 h-12 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] hover:-translate-y-1 transition-all shadow-lg hover:shadow-[#1877F2]/30">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Twitter" className="w-12 h-12 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#1DA1F2] hover:text-white hover:border-[#1DA1F2] hover:-translate-y-1 transition-all shadow-lg hover:shadow-[#1DA1F2]/30">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Instagram" className="w-12 h-12 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F] hover:-translate-y-1 transition-all shadow-lg hover:shadow-[#E4405F]/30">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Youtube" className="w-12 h-12 rounded-2xl bg-gray-900 border border-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] hover:-translate-y-1 transition-all shadow-lg hover:shadow-[#FF0000]/30">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800/60 bg-gray-950 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm font-medium">
              © {new Date().getFullYear()} Repair My Phone Screen. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm font-medium text-gray-500">
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                Secure Checkout
              </span>
              <span>A subsidiary of Fonebox Ltd</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
