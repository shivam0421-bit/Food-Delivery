import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { CartPage } from './pages/CartPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { AdminPage } from './pages/AdminPage';
import { AdvancedFeaturesPage } from './pages/AdvancedFeaturesPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';

const Footer = () => (
  <footer className="border-t border-slate-200/70 bg-white/70 px-4 py-8 text-sm text-slate-600 backdrop-blur-xl dark:border-slate-800/70 dark:bg-slate-950/70 dark:text-slate-300 md:px-8 lg:px-10">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-semibold text-slate-900 dark:text-white">QuickBite</p>
        <p className="mt-1">Premium food delivery built for modern, fast-moving lifestyles.</p>
      </div>
      <div className="flex flex-wrap gap-4">
        <span>Google Auth</span>
        <span>Phone OTP</span>
        <span>Firestore</span>
        <span>Realtime Orders</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <BrowserRouter>
      <Navbar onSearchTriggered={setSearchQuery} />
      <Routes>
        <Route path="/" element={<HomePage searchQuery={searchQuery} onSearch={setSearchQuery} />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
        <Route path="/tracking" element={<ProtectedRoute><OrderTrackingPage /></ProtectedRoute>} />
        <Route path="/address" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
        <Route path="/advanced" element={<AdvancedFeaturesPage />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
