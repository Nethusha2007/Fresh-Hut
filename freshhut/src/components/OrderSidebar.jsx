import React from 'react';
import { Link } from 'react-router-dom';

export default function OrderSidebar({ cart, orderMessage, handlePlaceOrder }) {

    // Cart Totals Calculation
    const totalItemsAmount = cart ? cart.reduce((acc, i) => acc + (i.price * (i.qty || 1)), 0) : 0;
    const tax = totalItemsAmount * 0.10;
    const grandTotal = totalItemsAmount + tax;

    return (
        <div className="right-sidebar shadow">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold m-0">Order Detail</h4>
                <span className="text-muted">•••</span>
            </div>

            {/* Tabs */}
            <div className="bg-light p-1 rounded-3 d-flex mb-4">
                <button className="btn btn-brand flex-fill btn-sm rounded-3">On Process</button>
                <Link to="/orders" className="btn text-muted flex-fill btn-sm text-decoration-none">History</Link>
            </div>

            {/* Order Message Display */}
            {orderMessage && <div className={`alert alert-${orderMessage.type} small`}>{orderMessage.text}</div>}

            {/* Cart List */}
            <div className="flex-grow-1 overflow-auto mb-3">
                {cart && cart.length === 0 ? (
                    <p className="text-center text-muted mt-5">Your cart is empty.</p>
                ) : (
                    cart.map((item, idx) => (
                        <div key={idx} className="d-flex align-items-center gap-3 mb-3">
                            <img src={item.imageUrl || 'https://via.placeholder.com/50'} className="rounded" width="50" height="50" style={{ objectFit: 'cover' }} alt={item.name} />
                            <div className="flex-grow-1">
                                <div className="fw-bold small">{item.name}</div>
                                <div className="text-muted small">{(item.qty || 1)}x • Rs{item.price.toFixed(2)}</div>
                            </div>
                            <span className="badge bg-brand-light text-brand">{item.status || 'In Cart'}</span>
                        </div>
                    ))
                )}
            </div>

            {/* Summary */}
            {cart && cart.length > 0 && (
                <div className="border-top pt-3">
                    <div className="d-flex justify-content-between mb-2 small text-muted">
                        <span>Items</span><span>Rs{totalItemsAmount.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-3 small text-muted">
                        <span>Tax (10%)</span><span>Rs{tax.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                        <span>Total</span>
                        <span className="text-brand">Rs{grandTotal.toFixed(2)}</span>
                    </div>
                    <button
                        className="btn btn-brand w-100 py-3 rounded-4 shadow"
                        onClick={handlePlaceOrder}
                    >
                        Place Order
                    </button>
                </div>
            )}
        </div>
    );
}