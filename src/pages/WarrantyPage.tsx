import { useState } from 'react';
import { Shield, CheckCircle, XCircle, AlertTriangle, Send, Smartphone, Battery, Droplets } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const warrantyItems = [
  { icon: Smartphone, label: 'Mobile / Tablet screen & component replacements', period: '6 Months' },
  { icon: Battery, label: 'Battery replacements | Refurbished device accessories', period: '6 Months' },
  { icon: Droplets, label: 'Liquid damage | Software repair', period: '6 Months' },
];

export default function WarrantyPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    deviceBrand: '',
    deviceModel: '',
    claimInfo: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend API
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
            <Shield className="w-9 h-9 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Your <span className="text-red-500">Warranty</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl font-light max-w-3xl mx-auto leading-relaxed">
            At Repair My Phone Screen, we stand firmly behind every repair we carry out. All repairs are covered by our comprehensive 6-month warranty.
          </p>
        </div>
      </section>

      {/* Warranty Duration Banner */}
      <section className="bg-red-600 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {warrantyItems.map((item) => (
              <div key={item.label} className="bg-red-700/40 border border-red-500/40 rounded-2xl p-6 flex items-center gap-5">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium leading-snug">{item.label}</p>
                  <p className="text-red-200 font-bold text-lg mt-0.5">{item.period}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Policy Content */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Intro text */}
          <div className="prose prose-lg max-w-none text-gray-600 mb-16">
            <p className="text-lg leading-relaxed mb-6">
              At Repair My Phone Screen, we provide a <strong className="text-gray-900">6-month warranty</strong>. The use of our repair service may void your manufacturer's warranty. If you would like to avoid this, please take your device directly to the manufacturer.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              The Warranty is linked to a specific device as identified by its unique IMEI or serial number, and to a specific customer as identified by the records on our system. It will cover the customer for any re-occurrence of the original fault and for the part replaced/repaired only. However, if additional faults arise, they will not be covered.
            </p>
            <p className="text-lg leading-relaxed">
              Furthermore, the Warranty will <strong className="text-gray-900">not cover accidental damage</strong>, nor will the cover extend should the device change ownership. If you are unsure about our warranty policy, please <Link to="/contact" className="text-red-600 underline font-semibold hover:text-red-700">get in touch</Link> with Repair My Phone Screen.
            </p>
          </div>

          {/* Covered / Not Covered Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-green-50 border border-green-200 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-green-900">What IS Covered</h3>
              </div>
              <ul className="space-y-3 text-green-800">
                {[
                  'Inherent defects with parts we install',
                  'Re-occurrence of the original fault',
                  'Defects in materials or workmanship',
                  'Screen & component replacements',
                  'Battery replacements',
                  'Software repair defects',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px]">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-red-900">What is NOT Covered</h3>
              </div>
              <ul className="space-y-3 text-red-800">
                {[
                  'Accidental damage',
                  'Liquid & water damage post-repair',
                  'Additional faults not part of original repair',
                  'Damaged components not involved in repair',
                  'Device change of ownership',
                  'Loss or theft of the device',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px]">
                    <XCircle className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Important Note */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4 mb-16">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h4 className="font-bold text-amber-900 text-lg mb-2">Important Notice</h4>
              <p className="text-amber-800 leading-relaxed">
                Unless otherwise stated, Repair My Phone Screen will provide repair or replacement services if there is a defect in the materials or workmanship of a product. <strong>Please return with your device to our store</strong> and one of our specialists will be able to assist you further.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Claim Form Section */}
      <section className="bg-gray-50 py-16 sm:py-24 border-t border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex w-14 h-14 bg-gray-900 rounded-2xl items-center justify-center mb-5 shadow-lg">
              <Send className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Warranty Claim Form</h2>
            <p className="text-gray-600 text-lg">Fill in the form below to submit your warranty claim and our team will respond within 1 business day.</p>
          </div>

          {submitted ? (
            <div className="bg-white border border-green-200 rounded-2xl p-10 text-center shadow-sm">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Claim Submitted!</h3>
              <p className="text-gray-600 text-lg">Thank you for submitting your warranty claim. Our team will review your case and get back to you within 1 business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">First Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                    placeholder="John"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Last Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                    placeholder="Smith"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Email Address <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Device Brand <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.deviceBrand}
                    onChange={e => setFormData({...formData, deviceBrand: e.target.value})}
                    placeholder="Apple, Samsung, etc."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Device Model <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.deviceModel}
                    onChange={e => setFormData({...formData, deviceModel: e.target.value})}
                    placeholder="e.g. iPhone 15 Pro, Galaxy S24 Ultra"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Claim Information <span className="text-red-500">*</span></label>
                  <textarea
                    required
                    rows={5}
                    value={formData.claimInfo}
                    onChange={e => setFormData({...formData, claimInfo: e.target.value})}
                    placeholder="Please describe your issue in detail — what was repaired, when, and what fault has re-occurred..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:bg-white outline-none transition-all resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Send className="w-5 h-5" />
                Submit Warranty Claim
              </button>
              <p className="text-xs text-gray-400 text-center mt-4">By submitting this form, you agree to our terms and warranty policy. We'll respond within 1 business day.</p>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
