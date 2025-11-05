'use client';

import { MapPin, Star, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DoctorCard({ doctor, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 191, 166, 0.15)' }}
      className="bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300 border border-gray-100"
    >
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent overflow-hidden">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="font-bold text-darkslate">{doctor.rating}</span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-darkslate mb-2">{doctor.name}</h3>
        <p className="text-primary font-semibold mb-3">{doctor.specialty}</p>
        
        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <MapPin className="w-4 h-4" />
          <span>{doctor.location}</span>
        </div>

        <button className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-3 rounded-xl hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2">
          <Calendar className="w-5 h-5" />
          Book Now
        </button>
      </div>
    </motion.div>
  );
}