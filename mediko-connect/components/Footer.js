'use client';

import { HeartPulse, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-darkslate text-white mt-20">
      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Mediko Connect</span>
            </div>
            <p className="text-gray-300">
              Connect with doctors easily and securely. Your health is our priority.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-primary transition-all duration-300">Home</a></li>
              <li><a href="/benefits" className="text-gray-300 hover:text-primary transition-all duration-300">Benefits</a></li>
              <li><a href="/find-doctor" className="text-gray-300 hover:text-primary transition-all duration-300">Find Doctor</a></li>
              <li><a href="/doctor-list" className="text-gray-300 hover:text-primary transition-all duration-300">Doctor List</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-gray-300">support@medikoconnect.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-gray-300">+63 123 456 7890</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-gray-300">Manila, Philippines</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400">© 2025 Mediko Connect Demo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}