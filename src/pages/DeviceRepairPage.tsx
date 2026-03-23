import { useMemo, useState } from 'react';
import { useParams, Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Store, Truck, Smartphone, BatteryCharging, Camera, Settings, Wrench, ChevronRight, Star } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../contexts/CartContext';

// Define the tabs and their associated repairs
const repairCategories = [
  { id: 'screen', label: 'Front\nscreen', icon: Smartphone },
  { id: 'back', label: 'Back\ncover', icon: Smartphone },
  { id: 'battery', label: 'Battery\n& charging', icon: BatteryCharging },
  { id: 'camera', label: 'Camera\n(front or rear)', icon: Camera },
  { id: 'other', label: 'Other\nrepairs', icon: Settings },
];

export default function DeviceRepairPage() {
  const { deviceName } = useParams<{ deviceName: string }>();
  const decodedDeviceName = deviceName ? decodeURIComponent(deviceName) : 'Device';
  const { state } = useLocation();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const preferredRepair = (state as { preferredRepair?: string } | null)?.preferredRepair;
  const defaultTab = useMemo(() => {
    const normalizedRepair = preferredRepair?.toLowerCase() ?? '';

    if (normalizedRepair.includes('screen')) return 'screen';
    if (normalizedRepair.includes('back')) return 'back';
    if (normalizedRepair.includes('battery') || normalizedRepair.includes('charging')) return 'battery';
    if (normalizedRepair.includes('camera')) return 'camera';

    return 'screen';
  }, [preferredRepair]);

  const [activeTab, setActiveTab] = useState(defaultTab);

  // Breadcrumb steps
  const steps = [
    { num: 1, label: 'Select device', active: false },
    { num: 2, label: 'Select repair', active: true },
    { num: 3, label: 'Select store', active: false },
    { num: 4, label: 'Select date', active: false },
    { num: 5, label: 'Book repair', active: false },
  ];

  // Dynamic mock data based on device name and selected tab
  const repairsByTab: Record<string, any[]> = {
    screen: [
      {
        title: `Premium ${decodedDeviceName} Screen Replacement`,
        price: '£149',
        desc: 'Cracked or shattered screen? We can fit a brand new premium aftermarket screen to get it working and looking like new again!',
        warranty: 'Lifetime',
        time: 'Up to 60 minutes',
        icon: Smartphone
      },
      {
        title: `Genuine ${decodedDeviceName} Screen Replacement`,
        price: '£299',
        desc: 'An Original Screen, refurbished with new, pristine glass ensuring perfect color accuracy and touch sensitivity.',
        warranty: 'Lifetime',
        time: 'Up to 60 minutes',
        icon: Smartphone
      }
    ],
    back: [
      {
        title: `Genuine ${decodedDeviceName} Rear Glass Replacement`,
        price: '£249',
        desc: 'Broken back glass? Our specialist technicians can repair this with a genuine replacement glass using precision laser removal technology.',
        warranty: '3 Months',
        time: 'Up to 120 minutes',
        icon: Smartphone
      }
    ],
    battery: [
      {
        title: `Genuine ${decodedDeviceName} Battery Replacement`,
        price: '£179',
        desc: 'Is your battery no longer lasting the day? Our highly-trained technicians can fix it with a brand new replacement!',
        warranty: '3 Months',
        time: 'Up to 60 minutes',
        icon: BatteryCharging
      }
    ],
    camera: [
      {
        title: `Genuine ${decodedDeviceName} Rear Camera Replacement`,
        price: '£329',
        desc: 'Is your device experiencing issues with the rear camera? We can fit a brand new module, to get it working again!',
        warranty: '3 Months',
        time: 'Up to 60 minutes',
        icon: Camera
      },
      {
        title: `Genuine ${decodedDeviceName} Front Camera`,
        price: '£279',
        desc: 'Is your device experiencing issues with the front camera? We can fit a brand new module, to get it working again!',
        warranty: '3 Months',
        time: 'Up to 60 minutes',
        icon: Camera
      },
      {
        title: `${decodedDeviceName} Rear Camera Lens`,
        price: '£65',
        desc: 'Does your camera still work, but you\'ve cracked or broken the glass? We can easily fit a brand new glass lens!',
        warranty: 'Lifetime',
        time: 'Up to 60 minutes',
        icon: Camera
      }
    ],
    other: [
      {
        title: `${decodedDeviceName} Diagnostics`,
        price: '£20',
        desc: 'Not sure what\'s wrong with your device? Let our experts run a full diagnostic test to find out. Fee is subtracted from final repair cost if you proceed.',
        warranty: 'N/A',
        time: 'Up to 24 hours',
        icon: Wrench
      },
      {
        title: `${decodedDeviceName} Top Speaker Replacement`,
        price: '£149',
        desc: 'Is your device experiencing issues with the top speaker? We can fit a brand new module.',
        warranty: '3 Months',
        time: 'Up to 60 minutes',
        icon: Settings
      }
    ]
  };

  const currentRepairs = repairsByTab[activeTab] || [];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />

      {/* Progress Bar Header */}
      <div className="bg-[#dbeafe]/40 border-b border-[#bfdbfe]/50 py-3 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center gap-2 sm:gap-4 md:gap-8 text-[11px] md:text-sm font-bold text-gray-800">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-4 md:gap-8 opacity-90">
              <span className={`whitespace-nowrap ${step.active ? 'text-red-500' : 'text-gray-600'}`}>
                {step.num} {step.label}
              </span>
              {i < steps.length - 1 && <ChevronRight className="w-3.5 h-3.5 text-gray-400" />}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full pb-20">
        
        {/* Title Section */}
        <section className="text-center pt-10 pb-8 px-4">
          <h1 className="text-3xl sm:text-4xl font-black text-red-500 mb-3 tracking-tight">
            {decodedDeviceName} Repairs
          </h1>
          <p className="text-sm font-semibold text-gray-600 max-w-2xl mx-auto mb-6 leading-relaxed">
            If your {decodedDeviceName} is damaged, we understand that you would want this repaired in no time so you can go back to enjoying the great features of your device.
          </p>
          
          <a 
            href="https://uk.trustpilot.com/review/repairmyphonescreen.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white px-5 py-2.5 border border-[#00b67a]/40 hover:border-[#00b67a] hover:bg-[#00b67a]/5 rounded-xl transition-all duration-300"
          >
            <span className="text-[14px] font-semibold text-[#1c2b33]">Review us on</span>
            <span className="flex items-center gap-1.5 text-[#00b67a] text-[15px] tracking-tight font-black">
              <Star className="w-5 h-5 fill-[#00b67a] text-[#00b67a]" /> Trustpilot
            </span>
          </a>
        </section>

        {/* Tab Selection */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap justify-start lg:justify-center gap-4 sm:gap-6 pb-6 px-1 hide-scrollbar">
            {repairCategories.map(tab => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex-shrink-0 flex flex-col items-center justify-center gap-3 w-[105px] h-[120px] rounded-[20px] border-2 transition-all duration-300
                    ${isActive 
                      ? 'border-red-500 bg-white shadow-[0_10px_30px_rgba(239,68,68,0.2)]' 
                      : 'border-[#dbeafe] bg-[#f8fafc] hover:border-[#bfdbfe] hover:bg-white shadow-sm'
                    }`}
                >
                  {/* Tab Icon */}
                  <Icon strokeWidth={isActive ? 2 : 1.5} className={`w-8 h-8 ${isActive ? 'text-red-600' : 'text-slate-600'}`} />
                  
                  {/* Tab Text */}
                  <span className={`text-[12px] font-bold leading-snug text-center whitespace-pre-line ${isActive ? 'text-red-600' : 'text-slate-600'}`}>
                    {tab.label}
                  </span>
                  
                  {/* Notch Triangle for active tab (Rotated Square bridging the border) */}
                  {isActive && (
                    <div className="absolute -bottom-[9.5px] left-1/2 -translate-x-1/2 w-[16px] h-[16px] bg-white border-b-2 border-r-2 border-red-500 rotate-45 z-10 rounded-bl-[2px]"></div>
                  )}
                </button>
              );
            })}
          </div>
        </section>


        {/* Selected Repair Content */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-red-500 rounded-[28px] overflow-hidden shadow-xl shadow-red-500/5 relative z-0">
            {currentRepairs.length === 0 ? (
              <div className="p-10 text-center text-gray-500 font-semibold">
                No repairs currently listed for this category.
              </div>
            ) : (
              <div className="flex flex-col">
                {currentRepairs.map((repair, idx) => {
                  const RepairIcon = repair.icon;
                  return (
                    <div 
                      key={idx} 
                      className={`flex flex-col md:flex-row gap-6 lg:gap-10 p-6 sm:p-8 hover:bg-red-50/20 transition-colors ${idx !== currentRepairs.length - 1 ? 'border-b border-gray-100' : ''}`}
                    >
                      {/* Left Block - Icon, Title, Price, Button */}
                      <div className="flex-1 flex flex-col items-center md:items-center justify-center text-center max-w-sm mx-auto md:max-w-none">
                        <div className="w-20 h-24 mb-4 flex items-center justify-center">
                          {/* Emulating the robust black icon graphic from screenshot */}
                          <RepairIcon className="w-20 h-20 text-gray-900" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-[17px] sm:text-[19px] font-bold text-red-500 mb-2 leading-snug">
                          {repair.title}
                        </h3>
                        <div className="text-2xl font-black text-gray-900 mb-4">
                          {repair.price}
                        </div>
                        <div className="w-full max-w-[240px] space-y-3">
                          <button 
                            onClick={() => {
                              addItem({
                                device: decodedDeviceName,
                                repair: repair.title,
                                price: repair.price,
                                warranty: repair.warranty,
                                time: repair.time,
                                flowType: 'visit-us'
                              });
                              navigate('/cart');
                            }}
                            className="flex items-center justify-center gap-2 px-8 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all text-sm w-full"
                          >
                            <Store className="w-4 h-4" /> Add to Cart - Visit Us
                          </button>
                          <button
                            onClick={() => {
                              addItem({
                                device: decodedDeviceName,
                                repair: repair.title,
                                price: repair.price,
                                warranty: repair.warranty,
                                time: repair.time,
                                flowType: 'mail-in'
                              });
                              navigate('/cart');
                            }}
                            className="flex items-center justify-center gap-2 px-8 py-2.5 bg-white hover:bg-gray-50 text-gray-700 font-bold rounded-xl border border-gray-200 transition-all text-sm w-full"
                          >
                            <Truck className="w-4 h-4" /> Add to Cart - Mail In
                          </button>
                        </div>
                      </div>

                      {/* Right Block - Descriptions and details */}
                      <div className="flex-1 flex flex-col justify-center gap-4 text-xs sm:text-sm pl-0 md:pl-6 lg:pl-10 md:border-l border-gray-100 mt-6 md:mt-0">
                        <div>
                          <h4 className="font-extrabold text-gray-900 mb-1.5">Repair description</h4>
                          <p className="text-gray-600 leading-relaxed max-w-md">
                            {repair.desc}
                          </p>
                        </div>
                        
                        <div className="h-px w-full bg-blue-50/80 my-1"></div>
                        
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold text-gray-900">Warranty:</span>
                          <span className="font-bold text-red-500">{repair.warranty}</span>
                        </div>
                        
                        <div className="h-px w-full bg-blue-50/80 my-1"></div>
                        
                        <div>
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="font-extrabold text-gray-900">Repair time:</span>
                            <span className="font-bold text-red-500">{repair.time}</span>
                          </div>
                          <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed max-w-md">
                            Please ensure you book online prior to arriving, so we can make sure your required part is on site and ready for your repair. Note: this time is an estimate, and may vary slightly depending on location.
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}
