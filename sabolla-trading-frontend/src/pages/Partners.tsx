// src/pages/Partners.tsx
import React from 'react';
import { PARTNER_LOGOS } from '../data/mockData';
import { motion } from 'framer-motion';

const PartnersPage: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-5xl font-extrabold text-corporate-blue text-center mb-4">
                Our Global Network
            </h1>
            <p className="text-xl text-gray-600 text-center mb-12">
                We proudly partner with leading international firms to deliver quality and reliability to the Ethiopian market.
            </p>

            <div className="bg-neutral-gray p-8 rounded-lg">
                <h2 className="text-2xl font-bold text-corporate-blue mb-8">
                    International Suppliers & Partners
                </h2>
                
                {/* Partner Logo Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
                    {PARTNER_LOGOS.map((partner, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.5 }}
                            className="p-4 bg-white rounded-lg shadow-md w-full h-24 flex items-center justify-center grayscale hover:grayscale-0 transition duration-300"
                            title={partner.name}
                        >
                            {/* Placeholder for actual logos. In production, use optimized SVGs or images. */}
                            <span className="text-center text-sm font-semibold text-gray-500">{partner.name}</span>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t">
                    <h2 className="text-2xl font-bold text-corporate-blue mb-4">
                        Local Ethiopian Firms
                    </h2>
                    <p className="text-gray-700 italic">
                        The list of our key Ethiopian firm partners is dynamically managed via the CMS to reflect our current strong local collaborations. (CMS-editable placeholder)
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PartnersPage;