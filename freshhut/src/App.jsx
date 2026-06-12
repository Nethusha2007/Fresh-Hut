import React, { useState, createContext } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { FaHome, FaShoppingCart, FaUser, FaCommentDots, FaSignOutAlt } from 'react-icons/fa';
import { BiFoodMenu } from "react-icons/bi";
import { api } from './services/api';
import './App.css';

// Import Screens
import CatalogScreen from './screens/Catalog';
import LoginScreen from './screens/Login';
import RegisterScreen from './screens/Register';
// 🎯 FIX: Import from './screens/Orders' because your file is named Orders.jsx
import OrdersScreen from './screens/Orders'; 
import FeedbackScreen from './screens/Feedback';
import ProfileScreen from './screens/ProfileScreen';
import OrderSidebar from './components/OrderSidebar';

export const AuthContext = createContext();

const NavItem = ({ to, icon, label, location }) => {
  const isActive = location.pathname === to || (to === '/' && location.pathname === '/catalog');
  return (
    <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`} title={label}>
      {icon}
    </Link>
  );
};

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(!!sessionStorage.getItem('token'));
  const [cart, setCart] = useState([]);
  const [orderMessage, setOrderMessage] = useState(null);

  const handleLogout = () => {
    api.logout();
    setIsLoggedIn(false);
    navigate('/login');
  };

  // Place Order Logic
  const handlePlaceOrder = async () => {
    if (!isLoggedIn) {
        setOrderMessage({ type: 'danger', text: 'You must be logged in to place an order.' });
        setTimeout(() => setOrderMessage(null), 3000);
        return;
    }
    if (cart.length === 0) {
        setOrderMessage({ type: 'warning', text: 'Cart is empty. Add items before placing an order.' });
        setTimeout(() => setOrderMessage(null), 3000);
        return;
    }

    // Payload for Backend
    const orderData = {
      items: cart.map(item => ({ 
          productId: item.id, 
          quantity: item.qty || 1, 
          price: item.price 
      })),
    };

    try {
      const res = await api.placeOrder(orderData);
      setOrderMessage({ type: 'success', text: `Order ${res.id} placed successfully! Total: Rs${res.totalAmount ? res.totalAmount.toFixed(2) : '0.00'}` });
      setCart([]);
      setTimeout(() => setOrderMessage(null), 5000);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order. Server error.';
      setOrderMessage({ type: 'danger', text: msg });
      setTimeout(() => setOrderMessage(null), 5000);
    }
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      <div className="container-fluid p-0">

        {/* SIDEBAR */}
        <div className="sidebar shadow-sm">
          <div className="text-brand fs-2 mb-5"><BiFoodMenu /></div>
          
          <NavItem to="/catalog" icon={<FaHome />} label="Catalog" location={location} />
          <NavItem to="/orders" icon={<FaShoppingCart />} label="Orders" location={location} />
          <NavItem to="/feedback" icon={<FaCommentDots />} label="Feedback" location={location} />
          
          <NavItem to={isLoggedIn ? "/profile" : "/login"} icon={<FaUser />} label="Profile" location={location} />

          {isLoggedIn ? (
            <div className="nav-item mt-auto mb-4" onClick={handleLogout} title="Logout">
              <FaSignOutAlt />
            </div>
          ) : (
            <div className="nav-item mt-auto mb-4"></div>
          )}
        </div>

        {/* CONTENT */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<CatalogScreen cart={cart} setCart={setCart} />} />
            <Route path="/catalog" element={<CatalogScreen cart={cart} setCart={setCart} />} />
            {/* Route for Orders */}
            <Route path="/orders" element={<OrdersScreen />} />
            <Route path="/feedback" element={<FeedbackScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
          </Routes>
        </div>

        {/* ORDER SIDEBAR */}
        <OrderSidebar
          cart={cart}
          orderMessage={orderMessage}
          handlePlaceOrder={handlePlaceOrder}
        />
      </div>
    </AuthContext.Provider>
  );
}

export default App;