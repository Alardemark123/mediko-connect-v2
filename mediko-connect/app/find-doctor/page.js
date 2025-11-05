'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Stethoscope } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FindDoctor() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    router.push('/doctor-list');
  };

  return (
    <div className="max-w-screen-xl mx-auto p-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h1 className="text-5xl font-bold text-darkslate mb-4">Find Your Doctor</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Search for verified healthcare professionals in your area
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-3xl mx-auto"
      >
        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-lg p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
                <Search className="w-5 h-5" />
                Search by Name or Specialty
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="e.g., Dr. Maria Santos or Cardiologist"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location
              </label>
              <input
                type="text"
                placeholder="e.g., Manila, Cebu, Davao"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-darkslate font-semibold mb-2 flex items-center gap-2">
                <Stethoscope className="w-5 h-5" />
                Specialty
              </label>
              <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-all duration-300">
                <option value="">All Specialties</option>
                <option value="cardiologist">Cardiologist</option>
                <option value="pediatrician">Pediatrician</option>
                <option value="dermatologist">Dermatologist</option>
                <option value="surgeon">General Surgeon</option>
                <option value="ent">ENT Specialist</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary to-accent text-white font-bold py-4 rounded-xl hover:scale-105 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              Search Doctors
            </button>
          </div>
        </form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-gray-600">Verified Doctors</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-4xl font-bold text-primary mb-2">50+</div>
            <div className="text-gray-600">Specialties</div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md">
            <div className="text-4xl font-bold text-primary mb-2">20+</div>
            <div className="text-gray-600">Cities</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}