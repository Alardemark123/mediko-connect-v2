'use client';

import BenefitCard from '@/components/BenefitCard';
import { Calendar, ShieldCheck, Lock, Video, HeartPulse, Clock, FileText, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Benefits() {
  const benefits = [
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      description: 'Book appointments with your preferred doctors in just a few clicks. Our streamlined system makes scheduling effortless.',
    },
    {
      icon: ShieldCheck,
      title: 'Verified Doctors',
      description: 'All our doctors are verified and certified professionals with years of experience in their specialties.',
    },
    {
      icon: Lock,
      title: 'Secure Medical Data',
      description: 'Your medical records are encrypted and stored securely with industry-standard security protocols.',
    },
    {
      icon: Video,
      title: 'Online Consultations',
      description: 'Connect with doctors through secure video consultations from the comfort of your home.',
    },
    {
      icon: HeartPulse,
      title: 'Health Monitoring',
      description: 'Track your health metrics and get personalized recommendations from healthcare professionals.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to help you with any questions or concerns.',
    },
    {
      icon: FileText,
      title: 'Digital Prescriptions',
      description: 'Receive and manage your prescriptions digitally, making pharmacy visits more convenient.',
    },
    {
      icon: Users,
      title: 'Family Management',
      description: 'Manage healthcare for your entire family from a single account with ease.',
    },
  ];

  return (
    <div className="max-w-screen-xl mx-auto p-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl font-bold text-darkslate mb-4">Why Use Mediko Connect?</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover how our platform transforms your healthcare experience with cutting-edge technology and personalized care
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((benefit, index) => (
          <BenefitCard key={index} benefit={benefit} index={index} />
        ))}
      </div>
    </div>
  );
}