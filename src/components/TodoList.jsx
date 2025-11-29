import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useState } from 'react';
import { Inbox, Loader2 } from 'lucide-react';
import TodoItem from './TodoItem';

/**
 * TodoList component with drag-and-drop functionality
 * @param {Array} todos - Array of todos
 * @param {boolean} loading - Loading state
 * @param {Function} onToggleStatus - Handler for status toggle
 * @param {Function} onEdit - Handler for edit
 * @param {Function} onDelete - Handler for delete
 * @param {Function} onReorder - Handler for reordering
 */
const TodoList = ({
  todos = [],
  loading = false,
  onToggleStatus,
  onEdit,
  onDelete,
  onReorder,
}) => {
  const [activeId, setActiveId] = useState(null);

  // Configure sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // 8px movement required before drag starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag start
  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  // Handle drag end
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = todos.findIndex((todo) => todo._id === active.id);
      const newIndex = todos.findIndex((todo) => todo._id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        // Call reorder handler
        onReorder(oldIndex, newIndex);
      }
    }

    setActiveId(null);
  };

  // Handle drag cancel
  const handleDragCancel = () => {
    setActiveId(null);
  };

  // Get the currently dragged todo
  const activeTodo = activeId ? todos.find((todo) => todo._id === activeId) : null;

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="text-lg">Loading todos...</p>
      </div>
    );
  }

  // Empty state
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-500">
        <Inbox size={64} className="mb-4 text-gray-400" />
        <h3 className="text-xl font-semibold mb-2">No todos found</h3>
        <p className="text-gray-600">
          Create your first todo or adjust your filters
        </p>
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <SortableContext
        items={todos.map((todo) => todo._id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {todos.map((todo) => (
            <TodoItem
              key={todo._id}
              todo={todo}
              onToggleStatus={onToggleStatus}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      </SortableContext>

      {/* Drag Overlay - shows the dragged item */}
      <DragOverlay>
        {activeTodo ? (
          <div className="bg-white rounded-lg shadow-2xl p-4 border-2 border-blue-500 opacity-90">
            <h3 className="text-lg font-semibold text-gray-800">
              {activeTodo.title}
            </h3>
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};

export default TodoList;
