import React, { useState, useMemo } from 'react';
import { useDramas } from '../context/DramaContext';
import MovieCard from '../components/MovieCard';
import { Filter, Star, Clock, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

const Series: React.FC = () => {
  const { dramas } = useDramas();
  const [activeFilter, setActiveFilter] = useState('all');

  const stats = useMemo(() => {
    const totalEpisodes = dramas.reduce((acc, d) => acc + d.watchedEpisodes, 0);
    const totalHours = Math.round((totalEpisodes * 60) / 60); 
    const completedCount = dramas.filter(d => d.watchedEpisodes === d.episodes).length;
    return { totalHours, completedCount, totalTitles: dramas.length };
  }, [dramas]);

  const filteredDramas = useMemo(() => {
    switch (activeFilter) {
      case 'rating': return [...dramas].sort((a, b) => b.rating - a.rating);
      case 'recent': return [...dramas].sort((a, b) => b.releaseYear - a.releaseYear);
      default: return dramas;
    }
  }, [activeFilter, dramas]);

  return (
    <div className="pt-32 px-4 md:px-12 pb-20 max-w-7xl mx-auto">
      {/* Stats Section */}
      <section className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-8 bg-white/5 rounded-sm border border-white/10 backdrop-blur-md flex flex-col items-center"
        >
          <Clock className="text-brand-primary mb-4" size={32} />
          <span className="text-4xl font-black text-white">{stats.totalHours}</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mt-2">Ore totali di visione</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-8 bg-white/5 rounded-sm border border-white/10 backdrop-blur-md flex flex-col items-center"
        >
          <Star className="text-brand-primary mb-4" size={32} />
          <span className="text-4xl font-black text-white">{stats.completedCount}</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mt-2">Titoli Completati</span>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-8 bg-white/5 rounded-sm border border-white/10 backdrop-blur-md flex flex-col items-center"
        >
          <Calendar className="text-brand-primary mb-4" size={32} />
          <span className="text-4xl font-black text-white">{stats.totalTitles}</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 mt-2">Drama in Archivio</span>
        </motion.div>
      </section>

      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
        <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Archivio Completo</h1>
        
        <div className="flex items-center gap-4 p-1 bg-white/5 rounded-full border border-white/10 overflow-x-auto no-scrollbar max-w-full">
          {[
            { id: 'all', label: 'Tutti', icon: Filter },
            { id: 'recent', label: 'Più Recenti', icon: Calendar },
            { id: 'rating', label: 'Rating', icon: Star },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`flex items-center gap-2 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap ${activeFilter === f.id ? 'bg-brand-primary text-white' : 'text-white/40 hover:text-white'}`}
            >
              <f.icon size={14} />
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-12 gap-x-8">
        {filteredDramas.map((drama, idx) => (
          <MovieCard key={drama.id} drama={drama} index={idx} />
        ))}
      </div>
    </div>
  );
};

export default Series;
