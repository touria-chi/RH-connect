import axiosInstance from './axiosInstance';

export const createUser = async (userData) => {
  const response = await axiosInstance.post('/users', userData);
  return response.data;
};