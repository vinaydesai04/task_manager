import axios from "axios";

const API_BASE_URL = "https://task-manager-backend-6jmj.onrender.com/api/tasks";

export const getTasks = async () => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};

export const createTask = async (formData) => {
  const response = await axios.post(API_BASE_URL, formData);
  return response.data;
};

export const updateTask = async (taskId, payload) => {
  const response = await axios.patch(`${API_BASE_URL}/${taskId}`, payload);
  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await axios.delete(`${API_BASE_URL}/${taskId}`);
  return response.data;
};