import axios from 'axios'

export const  baseURL = "https://e-commerce-mean-production.up.railway.app/api/v1"
const axiosClient = axios.create({
  baseURL: baseURL || 'localhost:3001',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000, 
});

// Request Interceptor
// axiosClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
    
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
    
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

//  Response Interceptor
// axiosClient.interceptors.response.use(
//   (response) => {
//     return response.data;
//   },
//   (error) => {
//     if (error.response) {
//       const status = error.response.status;
      
//       if (status === 401) {
//         localStorage.removeItem('token');
//         window.location.href = '/login';
//       }
      
//       if (status === 403) {
//         console.error(status)
//     }
    
//     if (status === 500) {
//           console.error(status)
//         }
//     } else if (error.request) {
//         console.error(status)
//     } else {
//         console.error(status)
//     }

//     return Promise.reject(error.response?.data || error.message);
//   }
// );

export default axiosClient;