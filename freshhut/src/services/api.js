import axios from 'axios';

// ⚡ Final Base URLS
const identityApi = axios.create({ baseURL: 'http://localhost:8086/identity/users' });
const feedbackApi = axios.create({ baseURL: 'http://localhost:8088/feedback' });
const catalogApi = axios.create({ baseURL: 'http://localhost:8087/catalog' });
const orderApi = axios.create({ baseURL: 'http://localhost:8089/orders' }); 

// 🔑 Helper functions use sessionStorage for multi-tab support
const getAuthToken = () => sessionStorage.getItem('token');
const getUserId = () => sessionStorage.getItem('userId');


// --- INTERCEPTOR LOGIC ---
const protectedApis = [catalogApi, feedbackApi, orderApi];

protectedApis.forEach(apiInstance => {
  apiInstance.interceptors.request.use(config => {
    const token = getAuthToken();
    const userId = getUserId();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (userId && (apiInstance === feedbackApi || apiInstance === orderApi)) {
      config.headers['X-User-Id'] = userId;
    }

    return config;
  }, error => {
    return Promise.reject(error);
  });
});

// --- API FUNCTIONS ---
export const api = {
  login: async (credentials) => {
    try {
      const response = await identityApi.post('/login', credentials);
      sessionStorage.setItem('token', response.data.token);
      sessionStorage.setItem('userId', response.data.userId);
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  register: async (userData) => {
    try {
      const response = await identityApi.post('/register', userData);
      return response.data;
    } catch (err) {
      throw err;
    }
  },

  // Catalog
  getProducts: async () => {
    try {
      const response = await catalogApi.get('/products');
      return response.data;
    } catch (err) {
      return []; // Return empty array on fail
    }
  },

  // Feedback
  postReview: async (reviewData) => {
    return (await feedbackApi.post('', reviewData)).data;
  },
  getMyFeedback: async () => {
    try { return (await feedbackApi.get('/my-feedback')).data; } catch (e) { return []; }
  },
  getReviews: async (productId) => {
    try { return (await feedbackApi.get(`/reviews?productId=${productId}`)).data; } catch (e) { return []; }
  },

  // Orders 
  getUserOrders: async () => {
    try {
      const response = await orderApi.get(''); 
      return response.data; 
    } catch (err) {
      return [];
    }
  },
  placeOrder: async (orderData) => {
    try {
      const response = await orderApi.post('', orderData); 
      return response.data;
    } catch (err) {
      throw err;
    }
  },
  // 🎯 NEW: Cancel Order Function
  cancelOrder: async (orderId) => {
    try {
      // Endpoint: DELETE http://localhost:8089/orders/{id}/cancel
      const response = await orderApi.delete(`/${orderId}/cancel`);
      return response.data;
    } catch (err) {
      throw err;
    }
  },

  getUserProfile: async (userId) => {
     return (await identityApi.get(`/${userId}`)).data;
  },
  updateUserProfile: async (userId, data) => {
     return (await identityApi.put(`/${userId}`, data)).data;
  },

  logout: () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('userId');
  }
};