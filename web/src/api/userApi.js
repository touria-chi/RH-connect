import axiosInstance from './axiosInstance';

export const createUser = async (userData) => {
  const response = await axiosInstance.post('/users', userData);
  return response.data;
};

export const listUsers = async () => {
  const response = await axiosInstance.get('/users');
  return response.data;
};

export const getUser = async (id) => {
  const response = await axiosInstance.get(`/users/${id}`);
  return response.data;
};

export const updateUser = async (id, userData) => {
  const response = await axiosInstance.put(`/users/${id}`, userData);
  return response.data;
};

export const activateUser = async (id) => {
  const response = await axiosInstance.patch(`/users/${id}/activate`);
  return response.data;
};

export const deactivateUser = async (id) => {
  const response = await axiosInstance.patch(`/users/${id}/deactivate`);
  return response.data;
};