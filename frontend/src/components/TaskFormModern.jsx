import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar } from 'lucide-react';

export const TaskFormModern = ({ onSubmit, onClose, initialData = null }) => {
  const [formData, setFormData] = useState(
    initialData || {
      title: '',
      description: '',
      dueDate: '',
    }
  );
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }

    if (formData.dueDate) {
      const dueDate = new Date(formData.dueDate);
      if (dueDate < new Date()) {
        newErrors.dueDate = 'Due date cannot be in the past';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit(formData);
      setFormData({
        title: '',
        description: '',
        dueDate: '',
      });
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl shadow-2xl w-full mx-4 sm:mx-0 max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-4xl border border-gray-200 dark:border-gray-800 overflow-hidden"
    >
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-700 dark:to-purple-800 px-4 py-3 sm:px-6 sm:py-3 md:px-7 md:py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <span className="text-base sm:text-lg font-bold text-white">{initialData ? '✎' : '+'}</span>
          </div>
          <h2 className="text-lg sm:text-xl md:text-xl font-bold text-white">
            {initialData ? 'Edit Task' : 'New Task'}
          </h2>
        </div>
        {onClose && (
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="p-1 sm:p-2 rounded-lg hover:bg-white/20 transition-all duration-200"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </motion.button>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-3 md:space-y-3.5">
        {/* Title Input */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-600"></span>
            Task Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="What needs to be done?"
            className={`w-full px-4 py-2 sm:py-2.5 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border-2 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none transition-all duration-200 ${
              errors.title
                ? 'border-red-500 dark:border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/20'
                : 'border-gray-300 dark:border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
            }`}
          />
          {errors.title && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-xs sm:text-sm text-red-500 font-medium flex items-center gap-1"
            >
              <span>⚠</span> {errors.title}
            </motion.p>
          )}
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-600"></span>
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add more details about this task..."
            rows="2"
            className="w-full px-4 py-2 sm:py-2.5 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200 resize-none"
          />
        </motion.div>

        {/* Due Date */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <label className="block text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-600" />
            Due Date
          </label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className={`w-full px-4 py-2 sm:py-2.5 text-sm sm:text-base bg-gray-50 dark:bg-gray-800 border-2 rounded-lg text-gray-900 dark:text-white focus:outline-none transition-all duration-200 ${
              errors.dueDate
                ? 'border-red-500 dark:border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/20'
                : 'border-gray-300 dark:border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20'
            }`}
          />
          {errors.dueDate && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-xs sm:text-sm text-red-500 font-medium flex items-center gap-1"
            >
              <span>⚠</span> {errors.dueDate}
            </motion.p>
          )}
        </motion.div>

        {/* Submit Error */}
        {errors.submit && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 sm:p-3 bg-red-500/10 dark:bg-red-900/20 border border-red-500/30 dark:border-red-500/40 rounded-lg"
          >
            <p className="text-xs sm:text-sm text-red-600 dark:text-red-400 font-medium flex items-center gap-2">
              <span>✕</span> {errors.submit}
            </p>
          </motion.div>
        )}

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2 sm:pt-2 md:pt-2"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="flex-1 px-4 sm:px-5 py-2 sm:py-2.5 md:py-2.5 text-sm sm:text-base bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                <span className="hidden sm:inline">{initialData ? 'Updating...' : 'Creating...'}</span>
              </span>
            ) : initialData ? (
              'Update Task'
            ) : (
              'Create Task'
            )}
          </motion.button>
          {onClose && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onClose}
              className="flex-1 px-4 sm:px-5 py-2 sm:py-2.5 md:py-2.5 text-sm sm:text-base bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-lg transition-all duration-200"
            >
              Cancel
            </motion.button>
          )}
        </motion.div>
      </form>
    </motion.div>
  );
};
