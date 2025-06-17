// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'https://api.pakclassified.com/v1';

// Set up axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Add auth token to requests if available
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper function to handle errors
const handleError = (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    throw new Error(error.response.data.message || 'Request failed');
  } else if (error.request) {
    // The request was made but no response was received
    throw new Error('No response from server');
  } else {
    // Something happened in setting up the request that triggered an Error
    throw new Error(error.message || 'Request setup failed');
  }
};

// Authentication
export const login = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    localStorage.setItem('authToken', response.data.token);
    return response.data.user;
  } catch (error) {
    handleError(error);
  }
};

export const signup = async (userData) => {
  try {
    const formData = new FormData();
    Object.keys(userData).forEach(key => {
      if (key !== 'image') {
        formData.append(key, userData[key]);
      } else if (userData[key]) {
        formData.append('image', userData[key]);
      }
    });
    
    const response = await api.post('/auth/signup', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const verifyOTP = async (email, otp) => {
  try {
    const response = await api.post('/auth/verify', { email, otp });
    localStorage.setItem('authToken', response.data.token);
    return response.data.user;
  } catch (error) {
    handleError(error);
  }
};

// Categories
export const fetchCategories = async () => {
  try {
    const response = await api.get('/categories');
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Cars
export const fetchCars = async (filters = {}) => {
  try {
    const response = await api.get('/cars', { params: filters });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const fetchCarDetails = async (id) => {
  try {
    const response = await api.get(`/cars/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const fetchLatestCars = async () => {
  try {
    const response = await api.get('/cars/latest');
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// User Ads
export const fetchUserAds = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}/ads`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const postAd = async (adData) => {
  try {
    const formData = new FormData();
    Object.keys(adData).forEach(key => {
      if (key !== 'images') {
        formData.append(key, adData[key]);
      } else {
        adData.images.forEach(image => formData.append('images', image));
      }
    });
    
    const response = await api.post('/ads', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const updateAd = async (adId, adData) => {
  try {
    const formData = new FormData();
    Object.keys(adData).forEach(key => {
      if (key !== 'images') {
        formData.append(key, adData[key]);
      } else {
        adData.images.forEach(image => formData.append('images', image));
      }
    });
    
    const response = await api.put(`/ads/${adId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const deleteAd = async (adId) => {
  try {
    await api.delete(`/ads/${adId}`);
    return true;
  } catch (error) {
    handleError(error);
  }
};

// User Profile
export const updateProfile = async (userId, profileData) => {
  try {
    const formData = new FormData();
    Object.keys(profileData).forEach(key => {
      if (key !== 'image') {
        formData.append(key, profileData[key]);
      } else if (profileData[key]) {
        formData.append('image', profileData[key]);
      }
    });
    
    const response = await api.put(`/users/${userId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};