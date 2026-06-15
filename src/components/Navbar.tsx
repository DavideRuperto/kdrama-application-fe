/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Serie TV', path: '/series' },
    { name: 'Film', path: '/series' },
    { name: 'Nuovi e Popolari', path: '/series' },
    { name: 'Archivio', path: '/list' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-colors duration-300 px-4 md:px-12 py-4 flex justify-between items-center ${isScrolled ? 'bg-black shadow-lg' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center gap-8">
        <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter text-brand-primary flex items-center">
          KDRAMA COLLECTION
        </Link>

        <ul className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#E5E5E5]">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name}>
                <Link 
                  to={item.path} 
                  className={`hover:text-gray-300 transition-colors ${isActive ? 'text-white font-bold' : ''}`}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex items-center gap-5 text-white">
        <button className="hover:text-gray-300 transition-colors hidden sm:block">
          <Search size={20} />
        </button>
        <button className="hover:text-gray-300 transition-colors hidden sm:block">
          <Bell size={20} />
        </button>
        <div className="w-8 h-8 bg-gray-600 rounded flex items-center justify-center cursor-pointer border border-transparent hover:border-white transition-all">
          <User size={20} />
        </div>
        <button 
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[110] bg-black p-8 flex flex-col gap-8"
          >
            <div className="flex justify-between items-center">
              <span className="text-brand-primary font-black text-xl">MENU</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} />
              </button>
            </div>
            <ul className="flex flex-col gap-6 text-2xl font-bold">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-brand-primary transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
