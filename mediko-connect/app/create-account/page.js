'use client';

import SignupForm from '@/components/SignupForm';
import { motion } from 'framer-motion';

export default function CreateAccount() {
  return (
    <div className="max-w-screen-xl mx-auto p-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold text-darkslate mb-4">Create Your Account</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Join Mediko Connect and start your journey to better healthcare
        </p>
      </motion.div>

      <SignupForm />
    </div>
  );
}