// src/services/api.js
import axios from 'axios';
import { blobToBase64 } from './imageHelpers';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL ;
console.log("Base URL")
console.log(API_BASE_URL);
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
    const response = await api.get('/categories/getAll');
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Cars
export const fetchCars = async (filters = {}) => {
  try {
    const response = await api.get('/categories/getAll', { params: filters });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const fetchCarDetails = async (id) => {
  try {
    const response = await api.get(`/categories/${id}`);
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
    
    const response = await api.post('/post-ad/create', formData, {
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
      if (key !== 'image') {
        formData.append(key, adData[key]);
      } else if (adData[key]) {
        formData.append('image', adData[key]);
      }
    });
    
    const response = await api.post(`/post-ad/update/${adId}`, formData, {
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
    await api.post(`/post-ad/delete/${adId}`);
    return true;
  } catch (error) {
    handleError(error);
  }
};

// User Profile
export const updateProfile = async (userId, formData) => {
  try {
    // formData is already a FormData object
    const response = await api.post(`/users/update/${userId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Get user by ID
export const getUserById = async (userId) => {
  try {
    const response = await api.get(`/users/${userId}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

// Fetch user advertisements by ID
export const fetchUserAdvertisements = async (userId) => {
  try {
    const response = await api.get(`/post-ad/user/${userId}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const getPostAdsByUserId = async (userId) => {
  try {
    // Use the correct route as per your backend (e.g., /postAd/:id)
    const response = await api.get(API_BASE_URL+`/post-ad/user/${userId}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
};

export const fetchCategoryImage = async (categoryId) => {
  try {
    const response = await api.get(`/images/${categoryId}`);
    return blobToBase64(response.data); // return the base64 string
  } catch (error) {
    return null;
  }
};