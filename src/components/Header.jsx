import { CheckCircle2, Circle, ListTodo } from 'lucide-react';

/**
 * Header component with app title and statistics
 * @param {Array} todos - Array of all todos
 */
const Header = ({ todos = [] }) => {
  // Calculate statistics
  const totalTodos = todos.length;
  const pendingCount = todos.filter(todo => todo.status === 'pending').length;
  const completedCount = todos.filter(todo => todo.status === 'completed').length;
  const completionPercentage = totalTodos > 0
    ? Math.round((completedCount / totalTodos) * 100)
    : 0;

  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <ListTodo size={32} className="text-white" />
          <h1 className="text-3xl md:text-4xl font-bold">Todo Application</h1>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Total Todos */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-100">Total Tasks</p>
                <p className="text-3xl font-bold mt-1">{totalTodos}</p>
              </div>
              <ListTodo size={40} className="text-blue-200 opacity-70" />
            </div>
          </div>

          {/* Pending Todos */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-100">Pending</p>
                <p className="text-3xl font-bold mt-1">{pendingCount}</p>
              </div>
              <Circle size={40} className="text-yellow-300 opacity-70" />
            </div>
          </div>

          {/* Completed Todos */}
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-all">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-100">Completed</p>
                <p className="text-3xl font-bold mt-1">{completedCount}</p>
              </div>
              <CheckCircle2 size={40} className="text-green-300 opacity-70" />
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {totalTodos > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-blue-100">Overall Progress</span>
              <span className="text-sm font-semibold">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2.5">
              <div
                className="bg-gradient-to-r from-green-400 to-green-500 h-2.5 rounded-full transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
