import axiosClient from './axiosClient';



export const usersProductApi = {
  getAll: () => axiosClient.get('/products/getAllProducts'),
  
//   create: (userData) => axiosClient.post('/users', userData),
};
