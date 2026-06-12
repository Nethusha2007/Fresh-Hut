import React, { useEffect, useState, useContext } from 'react';
import { api } from '../services/api';
import { FaPlus, FaSearch } from 'react-icons/fa';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar as fasStar } from '@fortawesome/free-solid-svg-icons';

// Categories must be derived from backend data, but used for static filtering buttons
const CATEGORIES = ['All', 'Main Course', 'Appetizer', 'Dessert', 'Beverage'];

// Helper to render star ratings
const renderStars = (rating) => {
  return Array(5).fill(0).map((_, i) => (
    <FontAwesomeIcon
      key={i}
      icon={fasStar}
      className={`star-icon ${i < rating ? 'active' : 'muted'}`}
      size="sm"
      style={{ marginRight: '2px' }}
    />
  ));
};

export default function CatalogScreen({ cart, setCart }) {

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Initial Data Fetch
  useEffect(() => {
    api.getProducts()
      .then(data => {
        // Data is assumed to be correctly mapped by the API service itself
        setProducts(data);
        setFilteredProducts(data);
      })
      .catch(err => console.error("API Error fetching products:", err));
  }, []);

  // 2. Search & Filter Logic
  useEffect(() => {
    let currentProducts = products;

    if (activeCategory !== 'All') {
      // Filtering by the 'category' property provided by the backend
      currentProducts = currentProducts.filter(p => p.category === activeCategory);
    }

    if (searchTerm) {
      currentProducts = currentProducts.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProducts(currentProducts);
  }, [products, searchTerm, activeCategory]);


  // Add to Cart function
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1, status: 'On Process', price: product.price }]);
    }
  };


  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="search-bar d-flex align-items-center w-50">
          <FaSearch className="text-secondary me-3" />
          <input type="text" placeholder="Search Burger or Restaurant" className="border-0 w-100" style={{ outline: 'none' }} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      </div>

      {/* Green Banner */}
      <div className="promo-banner mb-5 shadow">
        <div>
          <span className="badge bg-light text-dark mb-2">Limited time!</span>
          <h2 className="fw-bold">Get Special Discount</h2>
          <h1 className="display-4 fw-bold">40%</h1>
          <button className="btn btn-light text-brand fw-bold rounded-pill px-4 mt-3">Claim Voucher</button>
        </div>
      </div>

      {/* Categories */}
      <div className="d-flex gap-3 mb-4 border-bottom pb-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`filter-button ${cat === activeCategory ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProducts.length === 0 && <p className="text-center text-muted mt-5">No products found matching your search or filter.</p>}

      {/* Product Grid */}
      <div className="row g-4 mb-5">
        {filteredProducts.map((product) => (
          <div key={product.id} className="col-md-4">
            <div className="product-card h-100">
              <div className="product-image-professional position-relative">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-100 h-100"
                  // object-fit: cover is handled by CSS class .product-image-professional img
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://via.placeholder.com/300x160?text=Image+Not+Found" }}
                />
                <button
                  className="btn-add-to-cart position-absolute bottom-0 end-0 me-3 mb-3"
                  onClick={() => addToCart(product)}
                >
                  <FaPlus />
                </button>
              </div>

              <h5 className="fw-bold mt-2">{product.name}</h5>
              <p className="text-muted small mb-2 text-truncate">{product.description}</p>
              <p className="text-muted small text-truncate">Category: {product.category}</p>

              <div className="d-flex justify-content-between align-items-center mt-3">
                <span className="fw-bold fs-5">Rs{product.price ? product.price.toFixed(2) : '0.00'}</span>
                <span className="small">{renderStars(product.rating || 4.5)}</span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </>
  );
}