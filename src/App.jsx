import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import useStore from './store/useStore';
import Header from './components/layout/Header';
import CartDrawer from './app/cart/CartDrawer';
import HotelDetailsModal from './app/hotels/HotelDetailsModal';
import Home from './pages/Home';
import AuthPage from './pages/AuthPage';
import './index.css';

import HotelDetails from './pages/HotelDetails';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainLayout = ({ children }) => (
  <>
    <ScrollToTop />
    <Header />
    <div style={{ paddingTop: '0' }}>{children}</div>
    <CartDrawer />
    <HotelDetailsModal />
  </>
);

function App() {
  const { theme } = useStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Restoring standard document flow (removing height: 100vh constraint)
  return (
    <Router>
      <div className="app" style={{ minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/hotel/:id" element={<MainLayout><HotelDetails /></MainLayout>} />
          <Route path="/signin" element={<AuthPage />} />
          <Route path="/signup" element={<AuthPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
