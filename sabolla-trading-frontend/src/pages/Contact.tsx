// src/pages/Contact.tsx
import React from 'react';
import { CONTACT_INFO } from '../data/mockData';
import ContactForm from '../components/ui/ContactForm';
import { motion } from 'framer-motion';

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-5xl font-extrabold text-corporate-blue mb-12 text-center">
        Get In Touch
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Contact Information */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 p-8 bg-neutral-gray rounded-lg"
        >
          <h2 className="text-3xl font-bold text-corporate-gold mb-6 border-b pb-2">
            Contact SABOLLA
          </h2>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-corporate-blue">Address</h3>
            <p className="text-gray-700 text-lg">{CONTACT_INFO.address}</p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-corporate-blue">Email</h3>
            <a href={`mailto:${CONTACT_INFO.email}`} className="text-lg text-blue-600 hover:underline">
              {CONTACT_INFO.email}
            </a>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-corporate-blue">Phone</h3>
            <a href={`tel:${CONTACT_INFO.phone}`} className="text-lg text-blue-600 hover:underline">
              {CONTACT_INFO.phone}
            </a>
          </div>
          
          {/* Map Placeholder */}
          <div className="mt-8">
             <div className="h-64 bg-gray-300 flex items-center justify-center rounded-lg">
                <p className="text-gray-600">Map Placeholder (Google Maps Embed)</p>
             </div>
          </div>
        </motion.div>
        
        {/* Contact Form */}
        <div>
          <h2 className="text-3xl font-bold text-corporate-blue mb-6">Send Us an Inquiry</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;