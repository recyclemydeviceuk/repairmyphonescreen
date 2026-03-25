import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does a repair usually take?',
    answer:
      'Most repairs are completed the same day, often within 1-2 hours. Screen replacements and battery swaps are typically done while you wait.',
  },
  {
    question: 'Do you use genuine parts for repairs?',
    answer:
      'We use premium-grade, OEM-compatible parts for all repairs to ensure the best quality and longevity. Original manufacturer parts are available on request.',
  },
  {
    question: 'Is there a warranty on repairs?',
    answer:
      'Yes - all repairs come with a 12-month warranty covering parts and workmanship. If anything goes wrong related to the repair, we will fix it free of charge.',
  },
  {
    question: 'Can I send my phone in by post?',
    answer:
      'Absolutely. We offer a fully insured postal repair service across the UK. Simply book online, ship your device, and we will repair and return it quickly.',
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <p className="text-lg sm:text-xl font-bold text-gray-900 mb-8">
          The 4 questions people always ask.
        </p>

        {/* Accordion */}
        <div className="divide-y divide-gray-200 border-t border-gray-200">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between py-5 text-left group"
              >
                <span
                  className={`text-base font-medium transition-colors duration-200 ${
                    openIndex === i ? 'text-red-600' : 'text-gray-800'
                  }`}
                >
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 ml-4 text-gray-400 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180 text-red-500' : ''
                  }`}
                />
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === i ? 'max-h-40 pb-5' : 'max-h-0'
                }`}
              >
                <p className="text-sm text-gray-500 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQSection;
