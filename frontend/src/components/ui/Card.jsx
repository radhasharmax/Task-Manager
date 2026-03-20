import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  glass = false,
  hover = false,
  ...props
}) => {
  const baseStyles = 'rounded-xl transition-all duration-300';
  
  const glassStyles = glass
    ? 'bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-glass dark:shadow-glassDark'
    : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-sm dark:shadow-lg';

  const hoverEffect = hover ? 'hover:shadow-lg dark:hover:shadow-xl hover:-translate-y-1' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${baseStyles} ${glassStyles} ${hoverEffect} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};
