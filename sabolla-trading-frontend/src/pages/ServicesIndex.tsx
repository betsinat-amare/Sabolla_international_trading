// src/pages/ServicesIndex.tsx
import React from 'react';
import { SERVICES_LIST } from '../data/mockData';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const cardVariants = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  hover: { y: -5, transition: { type: "spring" as const, stiffness: 300 } },
};

const ServicesIndex: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-5xl font-extrabold text-corporate-blue mb-10 border-b pb-4">
        Our Trade Solutions
      </h1>
      <p className="text-xl text-gray-600 mb-12">
        We offer end-to-end services designed to streamline your operations and ensure compliance in the Ethiopian market.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {SERVICES_LIST.map((service, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <motion.div
              className="p-6 bg-white border-t-4 border-corporate-blue shadow-xl rounded-lg h-full flex flex-col justify-between"
              whileHover="hover"
            >
              <h2 className="text-2xl font-bold text-corporate-blue mb-3">
                {service.name}
              </h2>
              <p className="text-gray-600 mb-4 flex-grow">{service.shortDesc}</p>
              
              <Link 
                to={`/services/${service.slug}`} 
                className="self-start text-corporate-gold font-semibold hover:underline"
              >
                Learn More →
              </Link>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ServicesIndex;