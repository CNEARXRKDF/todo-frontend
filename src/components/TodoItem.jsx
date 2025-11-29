import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Edit2,
  Trash2,
  Calendar,
  Tag,
  GripVertical,
  AlertTriangle,
} from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  formatDate,
  isOverdue,
  isDueSoon,
  getPriorityColor,
  getStatusColor,
} from '../utils/helpers';

/**
 * TodoItem component - displays individual todo with drag-drop support
 * @param {Object} todo - Todo object
 * @param {Function} onToggleStatus - Handler for status toggle
 * @param {Function} onEdit - Handler for edit action
 * @param {Function} onDelete - Handler for delete action
 */
const TodoItem = ({ todo, onToggleStatus, onEdit, onDelete }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Drag and drop setup
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  // Handle delete confirmation
  const handleDelete = () => {
    onDelete(todo._id);
    setShowDeleteConfirm(false);
  };

  // Determine due date status
  const overdue = todo.dueDate && isOverdue(todo.dueDate) && todo.status === 'pending';
  const dueSoon = todo.dueDate && isDueSoon(todo.dueDate) && todo.status === 'pending';

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-all p-4 border-2 ${
        overdue
          ? 'border-red-300'
          : dueSoon
          ? 'border-yellow-300'
          : 'border-transparent'
      } ${todo.status === 'completed' ? 'opacity-75' : ''}`}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 mt-1"
        >
          <GripVertical size={20} />
        </button>

        {/* Status Toggle */}
        <button
          onClick={() => onToggleStatus(todo._id)}
          className="mt-1 flex-shrink-0"
        >
          {todo.status === 'completed' ? (
            <CheckCircle2 className="text-green-500 hover:text-green-600" size={24} />
          ) : (
            <Circle className="text-gray-400 hover:text-blue-500" size={24} />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3
            className={`text-lg font-semibold text-gray-800 mb-2 ${
              todo.status === 'completed' ? 'line-through text-gray-500' : ''
            }`}
          >
            {todo.title}
          </h3>

          {/* Description */}
          {todo.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {todo.description}
            </p>
          )}

          {/* Badges Row */}
          <div className="flex flex-wrap gap-2 mb-3">
            {/* Priority Badge */}
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(
                todo.priority
              )}`}
            >
              {todo.priority?.toUpperCase()}
            </span>

            {/* Status Badge */}
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                todo.status
              )}`}
            >
              {todo.status?.toUpperCase()}
            </span>

            {/* Overdue Warning */}
            {overdue && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200 flex items-center gap-1">
                <AlertTriangle size={12} />
                OVERDUE
              </span>
            )}

            {/* Due Soon Warning */}
            {dueSoon && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200 flex items-center gap-1">
                <AlertTriangle size={12} />
                DUE SOON
              </span>
            )}
          </div>

          {/* Categories */}
          {todo.category && todo.category.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {todo.category.map((cat, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 text-purple-800 rounded text-xs"
                >
                  <Tag size={12} />
                  {cat}
                </span>
              ))}
            </div>
          )}

          {/* Tags */}
          {todo.tags && todo.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {todo.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Due Date */}
          {todo.dueDate && (
            <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
              <Calendar size={14} />
              <span>Due: {formatDate(todo.dueDate)}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(todo)}
              className="flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              <Edit2 size={14} />
              Edit
            </button>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-1 px-3 py-1.5 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                <Trash2 size={14} />
                Delete
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  onClick={handleDelete}
                  className="px-3 py-1.5 text-sm bg-red-600 text-white rounded hover:bg-red-700 transition-colors font-medium"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-1.5 text-sm bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
