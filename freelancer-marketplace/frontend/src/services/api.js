import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
});

// ============ USER SERVICE ============

export const registerUser = async (userData) => {
    const response = await api.post('/users/register', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await api.post('/users/login', credentials);
    return response.data;
};

export const getUserProfile = async (userId) => {
    const response = await api.get(`/users/profile/${userId}`);
    return response.data;
};

export const updateUserProfile = async (userId, profileData) => {
    const response = await api.put(`/users/profile/${userId}`, profileData);
    return response.data;
};

export const getFreelancers = async () => {
    const response = await api.get('/users/freelancers');
    return response.data;
};

// ============ GIG SERVICE ============

export const createGig = async (gigData) => {
    const response = await api.post('/gigs', gigData);
    return response.data;
};

export const getAllGigs = async (params = {}) => {
    const response = await api.get('/gigs', { params });
    return response.data;
};

export const getGigById = async (gigId) => {
    const response = await api.get(`/gigs/${gigId}`);
    return response.data;
};

export const getGigsByFreelancer = async (freelancerId) => {
    const response = await api.get(`/gigs/freelancer/${freelancerId}`);
    return response.data;
};

export const updateGig = async (gigId, gigData) => {
    const response = await api.put(`/gigs/${gigId}`, gigData);
    return response.data;
};

export const deleteGig = async (gigId) => {
    const response = await api.delete(`/gigs/${gigId}`);
    return response.data;
};

export const addReview = async (gigId, reviewData) => {
    const response = await api.post(`/gigs/${gigId}/reviews`, reviewData);
    return response.data;
};

// ============ ORDER SERVICE ============

export const createOrder = async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data;
};

export const getOrdersByUser = async (userId, role) => {
    const response = await api.get(`/orders/user/${userId}`, { params: { role } });
    return response.data;
};

export const getOrderById = async (orderId) => {
    const response = await api.get(`/orders/${orderId}`);
    return response.data;
};

export const updateOrderStatus = async (orderId, status) => {
    const response = await api.put(`/orders/${orderId}/status`, { status });
    return response.data;
};

// ============ NOTIFICATION SERVICE ============

export const getNotifications = async (userId) => {
    const response = await api.get(`/notifications/user/${userId}`);
    return response.data;
};

export const markNotificationRead = async (notificationId) => {
    const response = await api.put(`/notifications/${notificationId}/read`);
    return response.data;
};

export const getUnreadCount = async (userId) => {
    const response = await api.get(`/notifications/user/${userId}/unread-count`);
    return response.data;
};

export default api;
