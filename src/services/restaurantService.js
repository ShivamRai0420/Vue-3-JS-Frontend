import axios from 'axios';
const BASE_URL="http://localhost:8089";

export const getAllRestaurants=()=>{
    return axios.get(`${BASE_URL}/getAll`)
};
export const getRestaurantById = (id) => {
  return axios.get(`${BASE_URL}/getById/${id}`);
};

export const saveRestaurant = (data) => {
  return axios.post(`${BASE_URL}/save`, data);
};

export const updateRestaurant = (id, data) => {
  return axios.put(`${BASE_URL}/updateById/${id}`, data);
};

export const deleteRestaurant = (id) => {
  return axios.delete(`${BASE_URL}/delById/${id}`);
};