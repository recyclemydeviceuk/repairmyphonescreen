import { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

function TrustpilotBadge() {
  const [rating, setRating] = useState(5.0);
  const [reviewsCount, setReviewsCount] = useState(211); // Set original static as fallback

  useEffect(() => {
    // Dynamically fetch the real Trustpilot rating from the HTML
    fetch('https://api.allorigins.win/get?url=' + encodeURIComponent('https://uk.trustpilot.com/review/repairmyphonescreen.co.uk'))
      .then(res => {
        if (res.ok) return res.json();
        throw new Error('Network error');
      })
      .then(data => {
        const html = data.contents;
        if (!html) return;
        
        // Extract from JSON-LD or meta tags safely
        const ratingMatch = html.match(/"ratingValue"\s*:\s*"?([\d.]+)"?/);
        const reviewsMatch = html.match(/"reviewCount"\s*:\s*"?(\d+)"?/);
        
        if (ratingMatch && ratingMatch[1]) {
          setRating(parseFloat(ratingMatch[1]));
        }
        if (reviewsMatch && reviewsMatch[1]) {
          setReviewsCount(parseInt(reviewsMatch[1], 10));
        }
      })
      .catch(err => console.error('Error fetching dynamic Trustpilot data:', err));
  }, []);

  return (
    <section className="bg-white py-4 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="https://uk.trustpilot.com/review/repairmyphonescreen.co.uk"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 hover:opacity-80 transition-opacity"
        >
          {/* Trustpilot Logo */}
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="120" height="120" rx="6" fill="#00B67A"/>
              <path d="M60 18L69 48H99L75 66L84 96L60 78L36 96L45 66L21 48H51L60 18Z" fill="white"/>
            </svg>
            <span className="text-lg font-bold text-gray-900">Trustpilot</span>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-6 bg-gray-200"></div>

          {/* Stars & Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <div key={star} className={`w-5 h-5 flex items-center justify-center mr-0.5 ${star <= Math.round(rating) ? 'bg-[#00B67A]' : 'bg-gray-300'}`}>
                  <Star className="w-3.5 h-3.5 fill-white text-white" />
                </div>
              ))}
            </div>
            <span className="text-lg font-bold text-gray-900">{rating.toFixed(1)}</span>
          </div>

          {/* Divider */}
          <div className="hidden sm:block w-px h-6 bg-gray-200"></div>

          {/* Reviews Count */}
          <span className="text-gray-600">
            Based on <span className="font-semibold text-[#00B67A] underline">{reviewsCount.toLocaleString()} reviews</span>
          </span>
        </a>
      </div>
    </section>
  );
}

export default TrustpilotBadge;
