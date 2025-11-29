import axios from 'axios';

// Base URL for the backend API (from environment variable or default)
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/todos';
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 10000;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Helper function to handle API errors
 * @param {Error} error - The error object from axios
 * @returns {string} - User-friendly error message
 */
const handleError = (error) => {
  if (error.response) {
    // Server responded with error
    return error.response.data.message || 'An error occurred';
  } else if (error.request) {
    // Request made but no response
    return 'Unable to connect to server. Please try again.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};

/**
 * Get all todos with optional filters
 * @param {Object} filters - Filter object { status, priority, category, tag }
 * @returns {Promise<Array>} - Array of todos
 */
export const getAllTodos = async (filters = {}) => {
  try {
    const params = {};
    if (filters.status && filters.status !== 'all') params.status = filters.status;
    if (filters.priority && filters.priority !== 'all') params.priority = filters.priority;
    if (filters.category) params.category = filters.category;
    if (filters.tag) params.tag = filters.tag;

    const response = await apiClient.get('/', { params });
    return response.data.data || [];
  } catch (error) {
    throw new Error(handleError(error));
  }
};

/**
 * Get a single todo by ID
 * @param {string} id - Todo ID
 * @returns {Promise<Object>} - Todo object
 */
export const getTodoById = async (id) => {
  try {
    const response = await apiClient.get(`/${id}`);
    return response.data.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

/**
 * Create a new todo
 * @param {Object} todoData - Todo data object
 * @returns {Promise<Object>} - Created todo object
 */
export const createTodo = async (todoData) => {
  try {
    const response = await apiClient.post('/', todoData);
    return response.data.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

/**
 * Update an existing todo
 * @param {string} id - Todo ID
 * @param {Object} todoData - Updated todo data
 * @returns {Promise<Object>} - Updated todo object
 */
export const updateTodo = async (id, todoData) => {
  try {
    const response = await apiClient.put(`/${id}`, todoData);
    return response.data.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

/**
 * Delete a todo
 * @param {string} id - Todo ID
 * @returns {Promise<Object>} - Success response
 */
export const deleteTodo = async (id) => {
  try {
    const response = await apiClient.delete(`/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

/**
 * Toggle todo status between pending and completed
 * @param {string} id - Todo ID
 * @returns {Promise<Object>} - Updated todo object
 */
export const toggleTodoStatus = async (id) => {
  try {
    const response = await apiClient.patch(`/${id}/status`);
    return response.data.data;
  } catch (error) {
    throw new Error(handleError(error));
  }
};

export default {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodoStatus,
};
