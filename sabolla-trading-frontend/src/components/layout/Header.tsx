// src/components/layout/Header.tsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from '../ui/Logo';
import React, { useState, useEffect } from 'react';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Services', path: '/services' },
  { name: 'Partners', path: '/partners' },
  { name: 'Contact', path: '/contact', isPrimary: true },
];

const Header: React.FC = () => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setHasScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 80 }}
      className={`sticky top-0 z-50 w-full transition-all duration-300 
      bg-gradient-to-r from-[#0f172a] via-[#0b1f3a] to-[#0f172a]
      ${hasScrolled ? 'shadow-2xl py-2' : 'py-4'}`}
    >
      <div className="container mx-auto flex justify-between items-center px-6">

        <Logo />

        <nav className="hidden lg:flex space-x-8 items-center">
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`text-gray-200 font-medium transition hover:text-corporate-gold ${
                item.isPrimary 
                  ? 'px-6 py-2 bg-corporate-gold text-[#0b1f3a] rounded-full font-bold hover:brightness-110 shadow-lg' 
                  : ''
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
