/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation, Link, Outlet } from 'react-router-dom';
import { Camera, List, Heart, BarChart2 } from 'lucide-react';

const Layout: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-bg-main overflow-x-hidden">
      <Navbar />
      
      <AnimatePresence mode="wait">
        <motion.main
          key={window.location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="relative min-h-screen"
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      <footer className="py-12 px-4 md:px-12 border-t border-white/5 text-center bg-black/80">
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/20">
          © 2024 KDRAMA COLLECTION ARCHIVE. TUTTI I DIRITTI RISERVATI.
        </p>
      </footer>
    </div>
  );
};

export default Layout;
