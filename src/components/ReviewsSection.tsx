import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Richard Thomas',
    date: '28 October 2021',
    rating: 5,
    text: "100% recommend — phone was back 3 days after I sent in via post office. iPhone screen looks like new after it suffered water damage. Don't waste your time with other repair firms.",
    avatar: 'RT',
  },
  {
    name: 'Ted Penfold',
    date: '15 April 2021',
    rating: 5,
    text: 'Sent my iPhone for a new screen, back the next day, looks like new. Very good price and excellent service. Highly recommended.',
    avatar: 'TP',
  },
  {
    name: 'Maria Stopyra',
    date: '21 July 2021',
    rating: 5,
    text: 'Repaired screen in a couple of hours. Friendly, helpful service.',
    avatar: 'MS',
  },
  {
    name: 'EasterRomantic',
    date: '11 July 2021',
    rating: 5,
    text: 'Quick, good service, reasonable price. Would use again.',
    avatar: 'ER',
  },
  {
    name: 'Salma Umarji',
    date: '5 March 2021',
    rating: 5,
    text: 'Really helpful.',
    avatar: 'SU',
  },
  {
    name: 'Google Reviewer',
    date: '28 October 2021',
    rating: 5,
    text: "Amazing. Couldn't recommend enough. Super quick repair (couple of hours). Top guys.",
    avatar: 'GR',
  },
];

// Google logo SVG inline
function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

interface ReviewsSectionProps {
  dark?: boolean;
}

export default function ReviewsSection({ dark = false }: ReviewsSectionProps) {
  return (
    <section className={`py-24 ${dark ? 'bg-gray-950' : 'bg-white border-t border-gray-100'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2.5 bg-white border border-gray-200 rounded-full px-5 py-2.5 shadow-sm mb-6">
            <GoogleIcon />
            <span className="font-bold text-gray-700 text-sm">Google Reviews</span>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="font-bold text-gray-500 text-sm">5.0</span>
          </div>
          <p className={`text-sm font-bold uppercase tracking-widest mb-3 ${dark ? 'text-red-400' : 'text-red-600'}`}>Customer Reviews</p>
          <h2 className={`text-4xl font-black mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>
            What Our Customers Say
          </h2>
          <p className={`max-w-xl mx-auto text-lg ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
            Real reviews from real customers on Google — unedited, unfiltered.
          </p>
        </div>

        {/* Review Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 flex flex-col transition-all duration-200 hover:shadow-md border ${
                dark
                  ? 'bg-gray-900 border-gray-800 hover:border-gray-700'
                  : 'bg-gray-50 border-gray-200 hover:border-red-100'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-black text-sm shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <p className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{review.name}</p>
                    <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{review.date}</p>
                  </div>
                </div>
                <GoogleIcon />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(review.rating)].map((_, si) => (
                  <Star key={si} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Text */}
              <p className={`text-[14px] leading-relaxed flex-1 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
                "{review.text}"
              </p>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-10">
          <a
            href="https://www.google.com/maps/place/Repair+My+Phone+Screen"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 font-bold text-sm transition-colors ${dark ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <GoogleIcon />
            View all reviews on Google
          </a>
        </div>
      </div>
    </section>
  );
}
