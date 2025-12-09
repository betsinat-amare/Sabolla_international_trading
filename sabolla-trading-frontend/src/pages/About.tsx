// src/pages/About.tsx
import React from 'react';
import { CORE_CONTENT, ACHIEVEMENTS } from '../data/mockData';
import AchievementCard from '../components/ui/AchievementCard';
import { motion } from 'framer-motion';

const AboutPage: React.FC = () => {
  const { aboutUsContent } = CORE_CONTENT;
  
  return (
    <div className="pt-10">
      <div className="container mx-auto px-6">
        
        {/* Hero Banner / Title */}
        <header className="py-12 bg-neutral-gray rounded-lg mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold text-center text-corporate-blue"
          >
            A Legacy of Trust in International Trade
          </motion.h1>
        </header>

        {/* Content Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-corporate-gold mb-4">Who We Are</h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-lg text-gray-700 leading-relaxed"
          >
            {aboutUsContent}
          </motion.p>
          
          <p className="mt-6 text-xl font-semibold text-corporate-blue border-l-4 border-corporate-gold pl-4 italic">
            Our mission is to simplify complex trade operations, reduce risk, and drive sustainable growth for our global partners.
          </p>
        </section>

        {/* Key Achievements (Reused Component as Trust Indicator) */}
        <section className="py-12 bg-white border-t border-b mb-12">
            <h3 className="text-center text-3xl font-bold text-corporate-blue mb-10">
                Our Two Decades of Expertise
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
                {ACHIEVEMENTS.map((achievement, index) => (
                    <AchievementCard 
                        key={index}
                        value={achievement.value}
                        label={achievement.label}
                        delay={0.1 * index}
                    />
                ))}
            </div>
        </section>

      </div>
    </div>
  );
};

export default AboutPage;