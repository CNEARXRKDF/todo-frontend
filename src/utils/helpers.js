/**
 * Format date to a readable string
 * @param {string} dateString - ISO date string
 * @returns {string} - Formatted date
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';

  const date = new Date(dateString);
  const now = new Date();

  // Check if date is today
  if (date.toDateString() === now.toDateString()) {
    return 'Today';
  }

  // Check if date is tomorrow
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (date.toDateString() === tomorrow.toDateString()) {
    return 'Tomorrow';
  }

  // Check if date is yesterday
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) {
    return 'Yesterday';
  }

  // Return formatted date
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

/**
 * Check if a date is overdue
 * @param {string} dateString - ISO date string
 * @returns {boolean} - True if overdue
 */
export const isOverdue = (dateString) => {
  if (!dateString) return false;
  const dueDate = new Date(dateString);
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate < now;
};

/**
 * Check if a date is due soon (within 2 days)
 * @param {string} dateString - ISO date string
 * @returns {boolean} - True if due soon
 */
export const isDueSoon = (dateString) => {
  if (!dateString) return false;
  const dueDate = new Date(dateString);
  const now = new Date();
  const twoDaysLater = new Date(now);
  twoDaysLater.setDate(twoDaysLater.getDate() + 2);

  now.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  twoDaysLater.setHours(23, 59, 59, 999);

  return dueDate > now && dueDate <= twoDaysLater;
};

/**
 * Get priority color class
 * @param {string} priority - Priority level (low/medium/high)
 * @returns {string} - Tailwind color classes
 */
export const getPriorityColor = (priority) => {
  switch (priority?.toLowerCase()) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

/**
 * Get status color class
 * @param {string} status - Status (pending/completed)
 * @returns {string} - Tailwind color classes
 */
export const getStatusColor = (status) => {
  return status === 'completed'
    ? 'bg-green-100 text-green-800 border-green-200'
    : 'bg-blue-100 text-blue-800 border-blue-200';
};

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Extract unique values from array of todos for a given field
 * @param {Array} todos - Array of todos
 * @param {string} field - Field name (category or tags)
 * @returns {Array} - Unique values
 */
export const getUniqueValues = (todos, field) => {
  const values = todos.flatMap(todo => todo[field] || []);
  return [...new Set(values)].filter(Boolean);
};
