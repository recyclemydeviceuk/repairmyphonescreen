import Header from './components/Header';
import Hero from './components/Hero';
import TrustpilotBadge from './components/TrustpilotBadge';
import RepairsWeDo from './components/DevicesWeDo';
import BrandRepairs from './components/BrandRepairs';
import PopularRepairs from './components/PopularRepairs';
import TrustBanner from './components/TrustBanner';
import WhyTrustUs from './components/WhyTrustUs';
import FAQSection from './components/FAQSection';
import USPs from './components/USPs';
import RepairServices from './components/RepairServices';
import PostalRepair from './components/PostalRepair';
import AboutUs from './components/AboutUs';
import ReviewsSection from './components/ReviewsSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';


function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustpilotBadge />
      <RepairsWeDo />
      <PostalRepair />
      <BrandRepairs />
      <PopularRepairs />
      <TrustBanner />
      <WhyTrustUs />
      <FAQSection />
      <AboutUs />
      <ReviewsSection />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
