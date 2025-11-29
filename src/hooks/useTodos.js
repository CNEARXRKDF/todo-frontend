import { useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';

/**
 * Custom hook for managing todos state and operations
 * @returns {Object} - Todos state and operations
 */
const useTodos = () => {
  // State management
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    category: '',
    tag: '',
    search: '',
  });

  /**
   * Fetch todos from API with current filters
   */
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Build filter object (excluding search as it's client-side)
      const apiFilters = {
        status: filters.status,
        priority: filters.priority,
        category: filters.category,
        tag: filters.tag,
      };

      const data = await api.getAllTodos(apiFilters);

      // Apply client-side search filter
      let filteredData = data;
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredData = data.filter(todo =>
          todo.title?.toLowerCase().includes(searchLower) ||
          todo.description?.toLowerCase().includes(searchLower)
        );
      }

      setTodos(filteredData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  /**
   * Fetch todos when filters change
   */
  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  /**
   * Add a new todo
   * @param {Object} todoData - Todo data
   * @returns {Promise<Object>} - Created todo
   */
  const addTodo = async (todoData) => {
    try {
      setError(null);
      const newTodo = await api.createTodo(todoData);
      setTodos(prev => [newTodo, ...prev]);
      return { success: true, data: newTodo };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  /**
   * Update an existing todo
   * @param {string} id - Todo ID
   * @param {Object} todoData - Updated data
   * @returns {Promise<Object>} - Updated todo
   */
  const editTodo = async (id, todoData) => {
    try {
      setError(null);
      const updatedTodo = await api.updateTodo(id, todoData);
      setTodos(prev => prev.map(todo =>
        todo._id === id ? updatedTodo : todo
      ));
      return { success: true, data: updatedTodo };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  /**
   * Delete a todo
   * @param {string} id - Todo ID
   * @returns {Promise<Object>} - Success response
   */
  const removeTodo = async (id) => {
    try {
      setError(null);
      await api.deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo._id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  /**
   * Toggle todo status between pending and completed
   * @param {string} id - Todo ID
   * @returns {Promise<Object>} - Updated todo
   */
  const toggleStatus = async (id) => {
    try {
      setError(null);
      const updatedTodo = await api.toggleTodoStatus(id);
      setTodos(prev => prev.map(todo =>
        todo._id === id ? updatedTodo : todo
      ));
      return { success: true, data: updatedTodo };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  /**
   * Reorder todos (for drag and drop)
   * @param {number} sourceIndex - Source index
   * @param {number} destinationIndex - Destination index
   */
  const reorderTodos = (sourceIndex, destinationIndex) => {
    const result = Array.from(todos);
    const [removed] = result.splice(sourceIndex, 1);
    result.splice(destinationIndex, 0, removed);
    setTodos(result);

    // Note: If backend supports order persistence, you would call API here
    // For now, this is client-side only
  };

  /**
   * Update filters
   * @param {Object} newFilters - New filter values
   */
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  /**
   * Clear all filters
   */
  const clearFilters = () => {
    setFilters({
      status: 'all',
      priority: 'all',
      category: '',
      tag: '',
      search: '',
    });
  };

  /**
   * Clear error
   */
  const clearError = () => {
    setError(null);
  };

  // Return state and operations
  return {
    // State
    todos,
    loading,
    error,
    filters,

    // Operations
    fetchTodos,
    addTodo,
    editTodo,
    removeTodo,
    toggleStatus,
    reorderTodos,
    updateFilters,
    clearFilters,
    clearError,
  };
};

export default useTodos;
