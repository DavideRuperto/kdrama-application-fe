/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Info, Plus } from 'lucide-react';
import { DRAMAS } from '../constants';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const featured = DRAMAS[0];

  return (
    <section className="relative h-[85vh] md:h-[95vh] w-full overflow-hidden flex items-center">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
        <img 
          src={featured.backdropUrl} 
          alt={featured.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 max-w-2xl px-4 md:px-12 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-7xl font-black mb-4 leading-none text-white drop-shadow-lg">
            {featured.title}
          </h1>

          <p className="text-base md:text-lg text-gray-200 font-medium mb-8 line-clamp-3 md:line-clamp-none max-w-xl drop-shadow-md">
            {featured.description}
          </p>

          <div className="flex items-center gap-3">
            <Link to={`/drama/${featured.id}`}>
              <button className="flex items-center gap-2 px-6 md:px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold rounded-sm transition-all">
                <Info size={24} />
                Altre Info
              </button>
            </Link>
            <button className="flex items-center gap-2 px-6 md:px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-sm transition-all border border-white/10">
              <Plus size={24} />
              La mia lista
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
