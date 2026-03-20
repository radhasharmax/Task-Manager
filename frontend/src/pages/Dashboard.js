import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, CheckCircle2, Circle, Loader } from 'lucide-react';
import { TaskFormModern } from '../components/TaskFormModern';
import { TaskListModern } from '../components/TaskListModern';
import { tasksAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function DashboardPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const response = await tasksAPI.getTasks();
      if (response.data && response.data.data) {
        setTasks(response.data.data);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateTask = async (formData) => {
    try {
      const response = await tasksAPI.createTask({
        title: formData.title,
        description: formData.description,
        dueDate: formData.dueDate || null,
      });
      setTasks([response.data.data, ...tasks]);
      showToast('Task created successfully!', 'success');
      setShowForm(false);
    } catch (error) {
      console.error('Error creating task:', error);
      showToast('Error creating task', 'error');
    }
  };

  const handleUpdateTask = async (taskId, updatedData) => {
    try {
      const response = await tasksAPI.updateTask(taskId, {
        title: updatedData.title,
        description: updatedData.description,
        status: updatedData.status,
        dueDate: updatedData.dueDate,
      });
      setTasks(
        tasks.map((task) => (task._id === taskId ? response.data.data : task))
      );
      showToast('Task updated successfully!', 'success');
    } catch (error) {
      console.error('Error updating task:', error);
      showToast('Error updating task', 'error');
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await tasksAPI.deleteTask(taskId);
      setTasks(tasks.filter((task) => task._id !== taskId));
      showToast('Task deleted successfully!', 'success');
    } catch (error) {
      console.error('Error deleting task:', error);
      showToast('Error deleting task', 'error');
    }
  };

  const completedCount = tasks.filter((t) => t.status === 'completed').length;
  const pendingCount = tasks.filter((t) => t.status === 'pending').length;

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 overflow-y-auto">
      {/* Toast Notifications */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, y: -20, x: 20 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border backdrop-blur-xl ${
                toast.type === 'success'
                  ? 'bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30'
                  : 'bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <Circle className="w-5 h-5 text-red-500" />
              )}
              <span className="font-medium text-sm">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pt-24 sm:pt-8 lg:pt-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                You have {tasks.length} task{tasks.length !== 1 ? 's' : ''} to manage
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(!showForm)}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white text-sm sm:text-base rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
            >
              <Plus className="w-5 h-5" />
              New Task
            </motion.button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              { label: 'Total Tasks', value: tasks.length, icon: Circle, color: 'from-purple-600 to-purple-700' },
              { label: 'Completed', value: completedCount, icon: CheckCircle2, color: 'from-green-600 to-green-700' },
              { label: 'Pending', value: pendingCount, icon: Circle, color: 'from-amber-600 to-amber-700' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className={`bg-gradient-to-r ${stat.color} rounded-xl p-4 sm:p-6 text-white shadow-lg overflow-hidden relative`}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-xs sm:text-sm font-medium">{stat.label}</p>
                      <p className="text-2xl sm:text-4xl font-bold mt-2">{stat.value}</p>
                    </div>
                    <Icon className="w-10 h-10 sm:w-12 sm:h-12 opacity-30" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Task Form Modal */}
        <AnimatePresence>
          {showForm && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
                onClick={() => setShowForm(false)}
              />
              
              {/* Modal Container - Centered on full viewport */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                onClick={() => setShowForm(false)}
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.95, opacity: 0, y: 20 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <TaskFormModern
                    onSubmit={handleCreateTask}
                    onClose={() => setShowForm(false)}
                  />
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Tasks Section */}
        {loading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <Loader className="w-10 h-10 text-purple-600 animate-spin mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">Loading your tasks...</p>
          </motion.div>
        ) : (
          <TaskListModern
            tasks={tasks}
            loading={loading}
            onUpdate={handleUpdateTask}
            onDelete={handleDeleteTask}
          />
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
