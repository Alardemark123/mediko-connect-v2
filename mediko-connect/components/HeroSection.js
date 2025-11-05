'use client';

import Link from 'next/link';
import { ArrowRight, Calendar, ShieldCheck, Lock, Video } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-white to-primary opacity-30"></div>
      
      <div className="relative max-w-screen-xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-bold text-darkslate mb-6 leading-tight">
              Mediko Connect
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 mb-8">
              Connect with doctors easily and securely. Your health journey starts here.
            </p>
            <Link
              href="/find-doctor"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white font-bold px-8 py-4 rounded-xl hover:scale-105 hover:shadow-2xl transition-all duration-300"
            >
              Find Your Doctor
              <ArrowRight className="w-5 h-5" />
            </Link>

            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-md">
                <div className="text-3xl font-bold text-primary mb-1">500+</div>
                <div className="text-gray-600 text-sm">Verified Doctors</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-md">
                <div className="text-3xl font-bold text-primary mb-1">10k+</div>
                <div className="text-gray-600 text-sm">Happy Patients</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/10 to-accent rounded-xl hover:scale-105 transition-all duration-300">
                <div className="bg-primary p-3 rounded-xl">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-darkslate">Easy Booking</h3>
                  <p className="text-sm text-gray-600">Schedule in seconds</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/10 to-accent rounded-xl hover:scale-105 transition-all duration-300">
                <div className="bg-primary p-3 rounded-xl">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-darkslate">Verified Doctors</h3>
                  <p className="text-sm text-gray-600">Certified professionals</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/10 to-accent rounded-xl hover:scale-105 transition-all duration-300">
                <div className="bg-primary p-3 rounded-xl">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-darkslate">Secure Data</h3>
                  <p className="text-sm text-gray-600">Your privacy matters</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-primary/10 to-accent rounded-xl hover:scale-105 transition-all duration-300">
                <div className="bg-primary p-3 rounded-xl">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-darkslate">Online Consults</h3>
                  <p className="text-sm text-gray-600">From anywhere</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}