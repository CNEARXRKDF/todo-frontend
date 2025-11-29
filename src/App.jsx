import { useState } from 'react';
import { AlertCircle, X, Plus } from 'lucide-react';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import Modal from './components/Modal';
import useTodos from './hooks/useTodos';

/**
 * Main App Component
 */
function App() {
  // Use custom todos hook
  const {
    todos,
    loading,
    error,
    filters,
    addTodo,
    editTodo,
    removeTodo,
    toggleStatus,
    reorderTodos,
    updateFilters,
    clearFilters,
    clearError,
  } = useTodos();

  // State for modal and editing
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);

  // Handle form submission (create or update)
  const handleFormSubmit = async (todoData) => {
    if (editingTodo) {
      // Update existing todo
      const result = await editTodo(editingTodo._id, todoData);
      if (result.success) {
        setEditingTodo(null);
        setIsModalOpen(false);
      }
      return result;
    } else {
      // Create new todo
      const result = await addTodo(todoData);
      if (result.success) {
        setIsModalOpen(false);
      }
      return result;
    }
  };

  // Handle edit action
  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setIsModalOpen(true);
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingTodo(null);
    setIsModalOpen(false);
  };

  // Handle open create modal
  const handleOpenCreateModal = () => {
    setEditingTodo(null);
    setIsModalOpen(true);
  };

  // Handle delete action
  const handleDelete = async (id) => {
    await removeTodo(id);
  };

  // Handle status toggle
  const handleToggleStatus = async (id) => {
    await toggleStatus(id);
  };

  // Handle filter change
  const handleFilterChange = (newFilters) => {
    updateFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header todos={todos} />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Global Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-200 rounded-lg flex items-start justify-between">
            <div className="flex items-start gap-2">
              <AlertCircle className="text-red-600 mt-0.5" size={20} />
              <div>
                <h3 className="font-semibold text-red-800">Error</h3>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            </div>
            <button
              onClick={clearError}
              className="text-red-600 hover:text-red-800"
            >
              <X size={20} />
            </button>
          </div>
        )}

        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          todos={todos}
          onClearFilters={clearFilters}
        />

        {/* Todo List */}
        <div className="bg-gray-50">
          <TodoList
            todos={todos}
            loading={loading}
            onToggleStatus={handleToggleStatus}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onReorder={reorderTodos}
          />
        </div>
      </main>

      {/* Floating Add Button */}
      <button
        onClick={handleOpenCreateModal}
        className="fixed bottom-8 right-8 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all hover:shadow-xl transform hover:scale-110 z-40"
        aria-label="Add new todo"
      >
        <Plus size={28} />
      </button>

      {/* Todo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCancelEdit}
        title={editingTodo ? 'Edit Todo' : 'Create New Todo'}
        size="lg"
      >
        <TodoForm
          onSubmit={handleFormSubmit}
          editingTodo={editingTodo}
          onCancel={handleCancelEdit}
        />
      </Modal>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            Todo Application &copy; {new Date().getFullYear()} - Built with React, Tailwind CSS & dnd-kit
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
