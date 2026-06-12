import React, { useEffect, useState, useContext } from 'react';
import { api } from '../services/api';
import { AuthContext } from '../App';
// 🎯 Import Bootstrap-style icons from react-icons
import { FaCalendarAlt, FaBox, FaTimes, FaExclamationCircle } from 'react-icons/fa';

export default function OrdersScreen() {
  const { isLoggedIn } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(''); 

  // Helper to safely format data
  const formatOrderInfo = (order) => {
      const displayId = order.id ? `ORD-${order.id}` : 'ORD-???';
      const dateObj = order.createdAt ? new Date(order.createdAt) : new Date();
      const date = dateObj.toLocaleDateString();
      const itemsList = order.items || []; 
      const totalItems = itemsList.reduce((sum, item) => sum + (item.quantity || 0), 0);
      
      return { displayId, date, totalItems };
  };

  // 🎯 Fetch Orders
  const fetchOrders = () => {
    setLoading(true);
    api.getUserOrders() 
      .then(data => { 
        setOrders(Array.isArray(data) ? data : []); 
        setLoading(false);
      })
      .catch(err => {
        setLoading(false);
        setError('Could not load order history.');
      });
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders();
    } else {
      setOrders([]);
    }
  }, [isLoggedIn]);

  // 🎯 Handle Cancel Order Logic
  const handleCancel = async (orderId) => {
    if(!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      await api.cancelOrder(orderId);
      // Refresh list or update local state to reflect cancellation
      setOrders(prevOrders => prevOrders.map(o => 
        o.id === orderId ? { ...o, status: 'CANCELLED' } : o
      ));
      alert("Order cancelled successfully.");
    } catch (err) {
      alert("Failed to cancel order. It may already be delivered or processed.");
    }
  };

  const getStatusBadge = (status) => {
    const safeStatus = status ? status.toUpperCase() : 'UNKNOWN';
    switch (safeStatus) {
      case 'DELIVERED': return <span className="badge bg-success">DELIVERED</span>;
      case 'SHIPPED': return <span className="badge bg-info text-dark">SHIPPED</span>;
      case 'CANCELLED': return <span className="badge bg-danger">CANCELLED</span>;
      case 'CREATED': return <span className="badge bg-warning text-dark">PENDING</span>;
      default: return <span className="badge bg-secondary">{safeStatus}</span>;
    }
  };

  return (
    <div className="p-4" style={{ minHeight: '80vh', backgroundColor: '#f8f9fa' }}>
      <h2 className="fw-bold mb-4 text-brand">Order History</h2>
      <hr />

      {!isLoggedIn ? (
        <div className="alert bg-brand-light text-brand text-center p-4 rounded-3" role="alert">
          <h4 className="alert-heading"><FaExclamationCircle className="me-2"/>Please Log In!</h4>
          <p className="mb-0">You must be logged in to view your order history.</p>
        </div>
      ) : loading ? (
        <div className="text-center mt-5">
            <div className="spinner-border text-brand" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2 text-muted">Fetching your orders...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : (
        <div className="list-group shadow-sm">
          {orders.length === 0 ? (
                <div className="text-center py-5">
                    <h4 className="text-muted">No orders found.</h4>
                    <p className="text-muted">Go to the catalog and place your first order!</p>
                </div>
            ) : (
                orders.map(order => {
                        const { displayId, date, totalItems } = formatOrderInfo(order); 
                        // Check if order can be cancelled (Only if CREATED/PENDING)
                        const isCancellable = order.status === 'CREATED' || order.status === 'PENDING';

                        return (
                            <div key={order.id || Math.random()} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-4 mb-3 border rounded-3 bg-white">
                                
                                {/* Order Details Column */}
                                <div>
                                    <h5 className="mb-2 fw-bold text-dark">{displayId}</h5>
                                    
                                    <div className="text-muted small mb-2">
                                        {/* 🎯 REPLACED EMOJIS WITH ICONS */}
                                        <span className="me-4 d-inline-flex align-items-center">
                                            <FaCalendarAlt className="me-2 text-brand"/> {date}
                                        </span> 
                                        <span className="d-inline-flex align-items-center">
                                            <FaBox className="me-2 text-brand"/> {totalItems} Items
                                        </span>
                                    </div>

                                    <p className="mb-0 fw-bold fs-5 text-success">
                                        Rs{order.totalAmount ? order.totalAmount.toFixed(2) : '0.00'}
                                    </p>
                                </div>

                                {/* Status & Action Column */}
                                <div className="text-end d-flex flex-column align-items-end gap-2">
                                    {getStatusBadge(order.status)}
                                    
                                    {/* 🎯 CANCEL BUTTON - Only visible if order is active */}
                                    {isCancellable && (
                                      <button 
                                        className="btn btn-outline-danger btn-sm d-flex align-items-center"
                                        onClick={() => handleCancel(order.id)}
                                      >
                                        <FaTimes className="me-1"/> Cancel
                                      </button>
                                    )}
                                </div>
                            </div>
                        );
                    })
            )}
        </div>
      )}
    </div>
  );
}