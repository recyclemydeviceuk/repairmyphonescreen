import { useState } from 'react';
import { Phone, Mail, MessageCircle, X, Headphones } from 'lucide-react';

export default function FloatingContact() {
  const [open, setOpen] = useState(false);

  const buttons = [
    {
      label: 'WhatsApp',
      icon: MessageCircle,
      href: 'https://wa.me/447761665499',
      bg: 'bg-green-500 hover:bg-green-600',
      tooltip: '+44 7761 665499',
    },
    {
      label: 'Call Us',
      icon: Phone,
      href: 'tel:03332244018',
      bg: 'bg-blue-600 hover:bg-blue-700',
      tooltip: '0333 224 4018',
    },
    {
      label: 'Email',
      icon: Mail,
      href: 'mailto:info@repairmyphonescreen.co.uk',
      bg: 'bg-red-600 hover:bg-red-700',
      tooltip: 'info@repairmyphonescreen.co.uk',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Action Buttons */}
      <div
        className={`flex flex-col items-end gap-3 transition-all duration-300 origin-bottom ${
          open ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-4 pointer-events-none'
        }`}
      >
        {buttons.map((btn) => (
          <a
            key={btn.label}
            href={btn.href}
            target={btn.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="group flex items-center gap-3"
          >
            {/* Tooltip */}
            <span className="hidden sm:block opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 bg-gray-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
              {btn.tooltip}
            </span>
            {/* Icon Button */}
            <div className={`w-12 h-12 ${btn.bg} rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110`}>
              <btn.icon className="w-5 h-5 text-white" />
            </div>
          </a>
        ))}
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle contact options"
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 ${
          open ? 'bg-gray-800 hover:bg-gray-700 rotate-0' : 'bg-red-600 hover:bg-red-700'
        }`}
      >
        {open ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Headphones className="w-6 h-6 text-white" />
        )}
      </button>
    </div>
  );
}
