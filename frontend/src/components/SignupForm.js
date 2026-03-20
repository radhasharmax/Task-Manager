import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Input, Button } from './ui';
import { motion } from 'framer-motion';

function SignupForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      });

      const { token, user } = response.data;
      login(user, token);
      navigate('/');
    } catch (error) {
      const message = error.response?.data?.message || 'Signup failed';
      setErrors({ submit: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errors.submit && (
        <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-400 text-sm font-medium">
          {errors.submit}
        </div>
      )}

      <Input
        label="Full Name"
        type="text"
        name="name"
        icon={User}
        value={formData.name}
        onChange={handleChange}
        placeholder="John Doe"
        error={errors.name}
      />

      <Input
        label="Email Address"
        type="email"
        name="email"
        icon={Mail}
        value={formData.email}
        onChange={handleChange}
        placeholder="you@example.com"
        error={errors.email}
      />

      <Input
        label="Password"
        type="password"
        name="password"
        icon={Lock}
        value={formData.password}
        onChange={handleChange}
        placeholder="••••••••"
        error={errors.password}
      />

      <Input
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        icon={Lock}
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="••••••••"
        error={errors.confirmPassword}
      />

      {/* Agree to Terms */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="pt-2"
      >
        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleChange}
            className="w-4 h-4 mt-1 rounded border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 checked:bg-purple-600 checked:border-purple-600 cursor-pointer focus:ring-2 focus:ring-purple-500/20 transition-all duration-200 flex-shrink-0"
          />
          <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors">
            I agree to the{' '}
            <button
              type="button"
              className="text-purple-600 dark:text-purple-400 hover:underline font-medium"
            >
              Terms of Service
            </button>
            {' '}and{' '}
            <button
              type="button"
              className="text-purple-600 dark:text-purple-400 hover:underline font-medium"
            >
              Privacy Policy
            </button>
          </span>
        </label>
        {errors.agreeToTerms && (
          <p className="mt-1.5 text-sm text-red-500 font-medium">{errors.agreeToTerms}</p>
        )}
      </motion.div>

      <Button
        type="submit"
        size="lg"
        loading={loading}
        className="w-full mt-8"
      >
        {loading ? 'Creating Account...' : 'Create Account'}
      </Button>
    </form>
  );
}

export default SignupForm;
