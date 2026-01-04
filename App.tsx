
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Checkout from './pages/Checkout';
import ThankYou from './pages/ThankYou';
import Dashboard from './pages/Dashboard/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import CategoryPage from './pages/CategoryPage';
import ProductDetail from './pages/ProductDetail';
import { AppProvider, useAppContext } from './store';
import { MessageCircle } from 'lucide-react';

const AppContent: React.FC = () => {
  const { settings } = useAppContext();
  
  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-sky-500 selection:text-white">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
            <Route path="/checkout/:productId" element={<Checkout />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/about" element={<About />} />
            <Route path="/category/:id" element={<CategoryPage />} />
          </Routes>
        </main>

        <Footer />

        <a 
          href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-50 bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-transform shadow-green-500/30 group"
        >
          <MessageCircle className="w-7 h-7 text-white" />
        </a>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
