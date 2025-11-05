'use client';

import HeroSection from '@/components/HeroSection';
import { Calendar, ShieldCheck, Lock, Video } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  const features = [
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      description: 'Book appointments with your preferred doctors in just a few clicks',
    },
    {
      icon: ShieldCheck,
      title: 'Verified Doctors',
      description: 'All our doctors are verified and certified professionals',
    },
    {
      icon: Lock,
      title: 'Secure Medical Data',
      description: 'Your medical records are encrypted and stored securely',
    },
    {
      icon: Video,
      title: 'Online Consultations',
      description: 'Connect with doctors through secure video consultations',
    },
  ];

  return (
    <div>
      <HeroSection />
      
      <section className="max-w-screen-xl mx-auto p-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-darkslate mb-4">Why Choose Mediko Connect?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Experience healthcare that puts you first</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 191, 166, 0.2)' }}
                className="bg-white rounded-2xl p-6 shadow-md transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-primary to-accent w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-darkslate mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}