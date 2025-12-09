// src/pages/ServiceDetail.tsx
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { SERVICES_LIST } from '../data/mockData';
import { motion } from 'framer-motion';

// Mock detailed content matching the prompt's requirements
const getDetailedServiceContent = (slug: string) => {
  const service = SERVICES_LIST.find(s => s.slug === slug);
  if (!service) return null;

  return {
    ...service,
    details: [
      { title: "Regulatory Guidance", content: "Expert assistance navigating Ethiopian trade laws, customs duties, and import/export licensing requirements." },
      { title: "Market Intelligence", content: "Up-to-date local market assessments, consumer trends, and competitor analysis to inform your strategy." },
      { title: "Sourcing & Compliance", content: "Identifying reliable local partners and ensuring all products and processes meet Ethiopian standards (ES) and international regulations." },
      { title: "Logistics & Risk Management", content: "Seamless coordination of shipping, storage, and distribution, while identifying and mitigating supply chain risks." },
      { title: "Operational Support", content: "End-to-end support, including documentation, ground handling, and securing necessary governmental permissions." },
    ]
  };
};

const ServiceDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const serviceData = getDetailedServiceContent(slug!);

  if (!serviceData) {
    return (
        <div className="container mx-auto px-6 py-20 text-center">
            <h1 className="text-4xl text-red-600">Service Not Found</h1>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-extrabold text-corporate-blue mb-4"
      >
        {serviceData.name}
      </motion.h1>
      <p className="text-2xl text-corporate-gold mb-10">{serviceData.shortDesc}</p>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <p className="text-lg text-gray-700 leading-relaxed mb-8 border-l-4 border-corporate-gold pl-4">
            Our comprehensive **{serviceData.name}** service is built on two decades of local expertise, ensuring professional, end-to-end support for your entry or expansion into the Ethiopian market.
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mb-6">Key Components of Our Service</h2>
          
          <div className="space-y-6">
            {serviceData.details.map((item, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-5 border-l-4 border-corporate-blue bg-neutral-gray/50 rounded-md"
              >
                <h3 className="text-xl font-semibold text-corporate-blue mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar CTA */}
        <div className="md:col-span-1 bg-corporate-blue text-white p-6 rounded-lg self-start sticky top-20">
          <h3 className="text-2xl font-bold mb-4 text-corporate-gold">Ready to Start?</h3>
          <p className="mb-6">Discuss your specific trade needs with one of our expert consultants today.</p>
          <Link to="/contact" className="w-full inline-block text-center bg-corporate-gold text-corporate-blue font-bold py-2 rounded-full hover:bg-opacity-80 transition">
            Contact Us
          </Link>
        </div>
      </div>

      <Link to="/services" className="mt-12 inline-block text-corporate-blue font-semibold hover:underline">
        ← Back to All Services
      </Link>
    </div>
  );
};

export default ServiceDetail;