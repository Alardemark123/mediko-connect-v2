'use client';

import { motion } from 'framer-motion';

export default function BenefitCard({ benefit, index }) {
  const Icon = benefit.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 191, 166, 0.2)' }}
      className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300 border border-gray-100"
    >
      <div className="bg-gradient-to-br from-primary to-accent w-16 h-16 rounded-xl flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-xl font-bold text-darkslate mb-3">{benefit.title}</h3>
      <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
    </motion.div>
  );
}