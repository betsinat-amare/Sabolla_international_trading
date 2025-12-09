// src/pages/ProductsIndex.tsx
import React from 'react';
import { PRODUCT_CATEGORIES } from '../data/mockData';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const cardVariants = {
  hover: { scale: 1.03, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)" },
};

const ProductsIndex: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-5xl font-extrabold text-corporate-blue mb-10 border-b pb-4">
        Our Product Categories
      </h1>
      <p className="text-xl text-gray-600 mb-12">
        We specialize in connecting suppliers of high-value, essential commodities with the Ethiopian market.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCT_CATEGORIES.map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <motion.div
              className="p-6 border rounded-xl shadow-lg h-full flex flex-col justify-between cursor-pointer bg-white"
              whileHover="hover"
              variants={cardVariants}
            >
              <h2 className="text-2xl font-bold text-corporate-blue mb-3">
                {product.name}
              </h2>
              <p className="text-gray-600 mb-4">{product.description}</p>
              
              <Link 
                to={`/products/${product.slug}`} 
                className="self-start text-corporate-gold font-semibold hover:underline flex items-center mt-4"
              >
                View Details
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </Link>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProductsIndex;