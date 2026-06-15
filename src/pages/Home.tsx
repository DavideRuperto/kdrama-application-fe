/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Home Page
 * Displays the cinematic hero section and curated lists of dramas.
 * Features: Parallax hero, trending grid, and atmospheric quote section.
 */
import React, { useRef } from 'react';
import Hero from '../components/Hero';
import MovieCard from '../components/MovieCard';
import { useDramas } from '../context/DramaContext';
import { Plus, ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const ContentRow: React.FC<{ title: string; dramas: any[]; size?: 'normal' | 'small' }> = ({ title, dramas, size = 'normal' }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth + 200 
        : scrollLeft + clientWidth - 200;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (dramas.length === 0) return null;

  return (
    <div className={`mb-12 group/row relative ${size === 'small' ? 'md:mb-8' : ''}`}>
      <h2 className={`section-title ${size === 'small' ? 'text-lg md:text-xl' : ''}`}>{title}</h2>
      
      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 w-8 md:w-12 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronLeft size={32} className="text-white" />
        </button>

        <div 
          ref={scrollRef}
          className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar px-4 md:px-12 scroll-smooth pb-4"
        >
          {dramas.map((drama, idx) => (
            <MovieCard key={drama.id} drama={drama} index={idx} size={size} />
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 w-8 md:w-12 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronRight size={32} className="text-white" />
        </button>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  const { dramas } = useDramas();
  const watching = dramas.filter(d => d.watchedEpisodes > 0 && d.watchedEpisodes < d.episodes);
  const myList = dramas.filter(d => d.isFavorite);

  return (
    <div className="pb-24">
      <Hero />
      
      <div className="-mt-32 relative z-30 space-y-4 md:space-y-4">
        <ContentRow title="Continua a guardare" dramas={watching} size="small" />
        <ContentRow title="Consigliati per te" dramas={dramas} />
        <ContentRow title="La mia lista" dramas={myList} />
        <ContentRow title="Popolari su KDrama Collection" dramas={[...dramas].reverse()} />
      </div>

      <Link to="/add">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 z-[90] w-16 h-16 bg-brand-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-brand-primary/40 group overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <Plus size={32} className="relative z-10" />
        </motion.button>
      </Link>
    </div>
  );
};

export default Home;
