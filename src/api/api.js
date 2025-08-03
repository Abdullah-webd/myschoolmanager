// api.js
import axios from 'axios';

// Create an Axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Change this to your deployed URL if needed
  withCredentials: true, // 💡 this sends cookies (important for auth!)
});

// Wrapper for GET requests
export const fetchData = async (endpoint) => {
  try {
    const response = await api.get(endpoint);
    console.log('✅ Data fetched successfully:', response);
    return response;
  } catch (err) {
    console.error('❌ Error fetching data:', err?.response?.data || err.message);
    throw err;
  }
};

// Wrapper for POST requests
export const postData = async (endpoint, payload) => {
  try {
    const response = await api.post(endpoint, payload);
    console.log('✅ Data posted successfully:', response);
    return response;
  } catch (err) {
    console.error('❌ Error posting data:', err?.response?.data || err.message);
    throw err;
  }
};

// Wrapper for PUT requests
export const putData = async (endpoint, payload) => {
  try {
    const  response  = await api.put(endpoint, payload);
    console.log('✅ Data updated successfully:', response);
    return response;
  } catch (err) {
    console.error('❌ Error updating data:', err?.response?.data || err.message);
    throw err;
  }
};

// Wrapper for DELETE requests
export const deleteData = async (endpoint) => {
  try {
    const response = await api.delete(endpoint);
    console.log('✅ Data deleted successfully:', response);
    return response;
  } catch (err) {
    console.error('❌ Error deleting data:', err?.response?.data || err.message);
    throw err;
  }
};

export default api;
