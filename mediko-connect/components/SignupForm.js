'use client';

import { useState } from 'react';
import { User, Mail, Lock, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SignupForm() {
  const [accountType, setAccountType] = useState('patient');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    specialization: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Account created successfully for ${accountType}!\nThis is a demo - no actual registration occurs.`);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8"
    >
      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setAccountType('patient')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 ${
            accountType === 'patient'
              ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Patient
        </button>
        <button
          onClick={() => setAccountType('doctor')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 ${
            accountType === 'doctor'
              ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg scale-105'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Doctor
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
            <User className="w-5 h-5" />
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
            <Mail className="w-5 h-5" />
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300"
          />
        </div>

        <div>
          <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Confirm Password
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300"
          />
        </div>

        {accountType === 'doctor' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
              <Stethoscope className="w-5 h-5" />
              Specialization
            </label>
            <select
              name="specialization"
              value={formData.specialization}
              onChange={handleChange}
              required={accountType === 'doctor'}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300"
            >
              <option value="">Select your specialization</option>
              <option value="cardiologist">Cardiologist</option>
              <option value="pediatrician">Pediatrician</option>
              <option value="dermatologist">Dermatologist</option>
              <option value="surgeon">General Surgeon</option>
              <option value="ent">ENT Specialist</option>
              <option value="orthopedic">Orthopedic Surgeon</option>
              <option value="neurologist">Neurologist</option>
              <option value="psychiatrist">Psychiatrist</option>
            </select>
          </motion.div>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-4 rounded-xl hover:scale-105 hover:shadow-xl transition-all duration-300"
        >
          Create Account
        </button>

        <p className="text-center text-gray-600">
          Already have an account?{' '}
          <a href="#" className="text-primary font-semibold hover:underline">
            Login
          </a>
        </p>
      </form>
    </motion.div>
  );
}