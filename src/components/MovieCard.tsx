/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Plus, Check, ChevronDown } from 'lucide-react';
import { Drama } from '../types';
import { Link } from 'react-router-dom';
import { useDramas } from '../context/DramaContext';

interface MovieCardProps {
  drama: Drama;
  index: number;
  size?: 'normal' | 'small';
}

const MovieCard: React.FC<MovieCardProps> = ({ drama, index, size = 'normal' }) => {
  const { toggleFavorite } = useDramas();
  const progressPercent = (drama.watchedEpisodes / drama.episodes) * 100;

  const handleToggleList = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(drama.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.05 }}
      className={`netflix-card group shrink-0 ${size === 'small' ? 'w-[140px] md:w-[200px]' : 'w-[200px] md:w-[280px]'}`}
    >
      <Link to={`/drama/${drama.id}`}>
        <div className="aspect-video relative rounded-sm overflow-hidden text-white">
          <img 
            src={drama.backdropUrl} 
            alt={drama.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Progress Bar (Netflix style) */}
          {drama.watchedEpisodes > 0 && (
            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-white/20">
              <div 
                className="h-full bg-brand-primary" 
                style={{ width: `${progressPercent}%` }} 
              />
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
            <h3 className={`font-bold text-white leading-tight line-clamp-1 ${size === 'small' ? 'text-[10px]' : 'text-xs md:text-sm'}`}>
              {drama.title}
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <button 
                onClick={handleToggleList}
                className={`w-6 h-6 md:w-8 md:h-8 rounded-full border flex items-center justify-center transition-all ${
                  drama.isFavorite 
                  ? 'bg-white border-white text-black' 
                  : 'border-white/40 text-white hover:bg-white hover:text-black'
                }`}
              >
                {drama.isFavorite ? <Check size={size === 'small' ? 12 : 16} /> : <Plus size={size === 'small' ? 12 : 16} />}
              </button>
              <div className="ml-auto w-6 h-6 md:w-8 md:h-8 rounded-full border border-white/40 flex items-center justify-center text-white">
                <ChevronDown size={size === 'small' ? 12 : 16} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;
