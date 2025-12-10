import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com/',
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    config.headers.Authorization = 'Bearer demo-token';
    
    console.log('Request interceptor:', {
      url: config.url,
      method: config.method,
      headers: config.headers,
    });
    
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    console.log('Response interceptor:', {
      status: response.status,
      url: response.config.url,
    });
    return response;
  },
  (error) => {
    if (axios.isCancel(error)) {
      console.log('Request cancelled:', error.message);
    } else {
      console.error('Response error:', error);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;