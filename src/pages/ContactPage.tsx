import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Building2, Send, CheckCircle, Hash } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex w-16 h-16 bg-red-600 rounded-2xl items-center justify-center mb-6 shadow-xl">
            <Mail className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Contact <span className="text-red-500">Us</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Have a question, a repair to book, or just want to say hello? We'd love to hear from you. Our team typically responds within 1 business hour.
          </p>
        </div>
      </section>

      {/* Contact Cards Row */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* WhatsApp */}
            <a
              href="https://wa.me/447761665499"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-50 border border-green-200 rounded-2xl p-6 flex flex-col items-center text-center group hover:shadow-md hover:border-green-400 transition-all duration-200"
            >
              <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">WhatsApp</h3>
              <p className="text-green-700 font-semibold text-sm">+44 7761 665499</p>
              <p className="text-gray-400 text-xs mt-2">Tap to chat now</p>
            </a>

            {/* Phone */}
            <a
              href="tel:03332244018"
              className="bg-blue-50 border border-blue-200 rounded-2xl p-6 flex flex-col items-center text-center group hover:shadow-md hover:border-blue-400 transition-all duration-200"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">National Number</h3>
              <p className="text-blue-700 font-semibold text-sm">0333 224 4018</p>
              <p className="text-gray-400 text-xs mt-2">Mon–Sat, 9am–6pm</p>
            </a>

            {/* Email */}
            <a
              href="mailto:info@repairmyphonescreen.co.uk"
              className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col items-center text-center group hover:shadow-md hover:border-red-400 transition-all duration-200"
            >
              <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Email Us</h3>
              <p className="text-red-700 font-semibold text-xs break-all">info@repairmyphonescreen.co.uk</p>
              <p className="text-gray-400 text-xs mt-2">We reply within 1 hour</p>
            </a>

            {/* Company Number */}
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-gray-800 rounded-xl flex items-center justify-center mb-4">
                <Hash className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-1">Company Number</h3>
              <p className="text-gray-700 font-semibold text-sm">13087298</p>
              <p className="text-gray-400 text-xs mt-2">Limited Company</p>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content: Addresses + Form */}
      <section className="py-16 sm:py-24 bg-gray-50 flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Left: Addresses + Map */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              {/* Technical Centre */}
              <div className="bg-white border border-gray-200 rounded-2xl p-7 hover:border-red-200 transition-colors">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">Technical Repair Centre</h3>
                </div>
                <address className="not-italic text-gray-600 leading-loose text-[15px]">
                  Fonebox<br />
                  117 Friargate<br />
                  Preston<br />
                  PR1 2EE
                </address>
              </div>

              {/* Registered Office */}
              <div className="bg-white border border-gray-200 rounded-2xl p-7 hover:border-red-200 transition-colors">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg">Registered Office</h3>
                </div>
                <address className="not-italic text-gray-600 leading-loose text-[15px]">
                  Fonebox<br />
                  117 Friargate<br />
                  Preston<br />
                  PR1 2EE
                </address>
              </div>

              {/* Embedded Map */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-56">
                <iframe
                  title="Fonebox Preston Location"
                  src="https://www.google.com/maps?q=117+Friargate,+Preston,+PR1+2EE&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Details</h2>
                <p className="text-gray-500 mb-8">Let us know how to get back to you.</p>

                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Message Sent!</h3>
                    <p className="text-gray-500 text-lg">Thanks for reaching out. We'll get back to you within 1 business hour.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          placeholder="John Smith"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={e => setForm({ ...form, phone: e.target.value })}
                          placeholder="07700 900000"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">How can we help?</label>
                      <p className="text-xs text-gray-400 mb-2">Feel free to ask a question or simply leave a comment.</p>
                      <textarea
                        required
                        rows={6}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        placeholder="Comments / Questions..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex items-center justify-center gap-2.5 w-full bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                    <p className="text-xs text-gray-400 text-center">We typically respond within 1 business hour during opening times.</p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
