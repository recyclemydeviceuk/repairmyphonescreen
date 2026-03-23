import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import LocationsPage from './pages/LocationsPage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import FaqPage from './pages/FaqPage.tsx';
import WarrantyPage from './pages/WarrantyPage.tsx';
import TermsPage from './pages/TermsPage.tsx';
import PrivacyPage from './pages/PrivacyPage.tsx';
import ContactPage from './pages/ContactPage.tsx';
import HowItWorksPage from './pages/HowItWorksPage.tsx';
import BookRepairPage from './pages/BookRepairPage.tsx';
import DeviceRepairPage from './pages/DeviceRepairPage.tsx';
import VisitUsPage from './pages/VisitUsPage.tsx';
import MailInPage from './pages/MailInPage.tsx';
import CartPage from './pages/CartPage.tsx';
import FloatingContact from './components/FloatingContact.tsx';
import ScrollToTop from './components/ScrollToTop.tsx';
import { CartProvider } from './contexts/CartContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faqs" element={<FaqPage />} />
          <Route path="/warranty" element={<WarrantyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/book-repair" element={<BookRepairPage />} />
          <Route path="/repair/:deviceName" element={<DeviceRepairPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/visit-us" element={<VisitUsPage />} />
          <Route path="/mail-in" element={<MailInPage />} />
        </Routes>
        <FloatingContact />
      </BrowserRouter>
    </CartProvider>
  </StrictMode>
);
