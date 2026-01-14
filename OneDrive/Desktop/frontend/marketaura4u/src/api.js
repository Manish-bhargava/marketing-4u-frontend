import axios from 'axios';

const API = axios.create({ 
  baseURL: 'http://localhost:3000/api/v1',
  withCredentials: true 
});

API.interceptors.request.use((req) => {
  // Pulling token from the 'user' object in localStorage as per your current setup
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    req.headers.Authorization = `Bearer ${user.token}`;
  }
  return req;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Server Response Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Updated paths to include the correct sub-folders
export const signup = (data) => API.post('/auth/signup', data);
export const login = (data) => API.post('/auth/login', data);
export const logout = () => API.post('/auth/logout');
export const onboarding = (data) => API.post('/auth/onboarding', data);

// New export for the Dashboard to use
export const generateContent = (data) => API.post('/content/generate', data);