import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

export const uploadResume = async (formData) => {
  try {
    const response = await api.post('/upload_resume', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getStudentById = async (studentId) => {
  try {
    const response = await api.get(`/student/${studentId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAllStudents = async () => {
  try {
    const response = await api.get('/all_students');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getLeaderboard = async (limit = 10) => {
  try {
    const response = await api.get(`/leaderboard?limit=${limit}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getStudentsByBranch = async (branch) => {
  try {
    const response = await api.get(`/students/branch/${branch}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getComparison = async () => {
  try {
    const response = await api.get('/compare');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getAnalytics = async () => {
  try {
    const response = await api.get('/analytics');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getBranches = async () => {
  try {
    const response = await api.get('/branches');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default api;
