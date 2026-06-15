import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Star, Laptop, CheckCircle, Plus, Globe } from 'lucide-react';
import { useDramas } from '../context/DramaContext';

const DramaDetail: React.FC = () => {
  const { id } = useParams();
  const { dramas, updateEpisodes, toggleFavorite, addToList } = useDramas();
  const drama = dramas.find(d => d.id === id);
  const [userRating, setUserRating] = useState(drama?.rating || 0);

  if (!drama) return <div className="pt-32 text-center text-white">Drama non trovato.</div>;

  const handleEpisodeClick = (epNumber: number) => {
    updateEpisodes(drama.id, epNumber);
  };

  return (
    <div className="relative min-h-screen bg-black">
      {/* Backdrop */}
      <div className="fixed inset-0 z-0 h-screen">
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-black/40 z-0" />
        <img 
          src={drama.backdropUrl} 
          alt={drama.title}
          className="w-full h-full object-cover blur-[2px] opacity-60"
        />
      </div>

      <div className="relative z-20 pt-24 md:pt-32 px-4 md:px-12 pb-20 max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8 group uppercase tracking-widest text-[10px] font-bold">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Torna all'Archivio
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Info */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-7xl font-black text-white mb-2 uppercase tracking-tighter">{drama.title}</h1>
              <p className="text-xl md:text-2xl text-white/60 font-medium italic mb-6">{drama.originalTitle}</p>
              
              <div className="flex flex-wrap items-center gap-6 mb-8 text-sm md:text-base font-bold text-white/80 uppercase tracking-widest text-[10px]">
                <span className="text-brand-primary">{Math.round(drama.rating * 10)}% Compatibile</span>
                <span>{drama.releaseYear}</span>
                <span className="border border-white/40 px-2 py-0.5 rounded">13+</span>
                <span>{drama.episodes} Episodi</span>
                <div className="flex items-center gap-1">
                  <Globe size={14} />
                  <span>{drama.country}</span>
                </div>
              </div>

              <p className="text-lg md:text-xl leading-relaxed text-white/90 mb-12 max-w-3xl">
                {drama.description}
              </p>

              {/* Episodes Section */}
              <div className="mb-16">
                <h3 className="text-sm font-bold text-white mb-8 uppercase tracking-[0.3em] flex items-center gap-3">
                  <span className="w-8 h-px bg-brand-primary" />
                  Stato Visione (Episodi)
                </h3>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
                  {Array.from({ length: drama.episodes }, (_, i) => i + 1).map((ep) => {
                    const isSeen = ep <= drama.watchedEpisodes;
                    return (
                      <button
                        key={ep}
                        onClick={() => handleEpisodeClick(ep)}
                        className={`aspect-square flex flex-col items-center justify-center rounded-sm text-[10px] font-bold border transition-all ${
                          isSeen 
                          ? 'bg-brand-primary border-brand-primary text-white' 
                          : 'bg-white/5 border-white/10 text-white/40 hover:border-white/40'
                        }`}
                      >
                        <span className="block mb-1">EP</span>
                        <span className="text-lg leading-none">{ep}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-white/40">
                  <div className="w-3 h-3 bg-brand-primary rounded-sm" />
                  <span>Episodi Visti</span>
                  <div className="w-3 h-3 bg-white/5 border border-white/10 rounded-sm ml-4" />
                  <span>Da Vedere</span>
                </div>
              </div>

              <div className="space-y-12">
                {/* Cast */}
                <div>
                  <h3 className="text-sm font-bold text-white mb-8 uppercase tracking-[0.3em]">Cast Principale</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {drama.cast.map((actor, idx) => (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 shrink-0">
                          <img 
                            src={actor.imageUrl || 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200'} 
                            alt={actor.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-white font-bold text-xs uppercase tracking-wider">{actor.name}</p>
                          <p className="text-white/40 text-[10px] uppercase tracking-widest">{actor.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: Actions & Details */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="p-8 bg-black/60 border border-white/10 backdrop-blur-xl rounded-sm space-y-8 text-white"
            >
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4 font-bold">Valuta questo Drama</h4>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                    <button 
                      key={star}
                      onClick={() => setUserRating(star)}
                      className={`transition-all hover:scale-125 ${star <= userRating ? 'text-brand-primary' : 'text-white/10'}`}
                    >
                      <Star size={16} fill={star <= userRating ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => handleEpisodeClick(drama.episodes)}
                  className={`w-full py-5 rounded-sm flex items-center justify-center gap-3 font-bold uppercase tracking-[0.2em] text-[10px] transition-all ${drama.watchedEpisodes === drama.episodes ? 'bg-green-600' : 'bg-brand-primary hover:bg-white hover:text-black shadow-lg shadow-brand-primary/20'}`}
                >
                  <CheckCircle size={18} />
                  {drama.watchedEpisodes === drama.episodes ? 'Titolo Completato' : 'Segna come Completato'}
                </button>
                <button 
                  onClick={() => toggleFavorite(drama.id)}
                  className={`w-full py-5 border rounded-sm flex items-center justify-center gap-3 font-bold uppercase tracking-[0.2em] text-[10px] transition-all ${drama.isFavorite ? 'bg-white text-black border-white' : 'bg-transparent border-white/20 text-white hover:border-white'}`}
                >
                  <Plus size={18} />
                  {drama.isFavorite ? 'Rimuovi dall\'Archivio' : 'Aggiungi all\'Archivio'}
                </button>
              </div>

              <div className="pt-8 border-t border-white/10 space-y-4">
                <div className="flex justify-between">
                  <span className="text-white/40 font-bold uppercase tracking-widest text-[9px]">Regista</span>
                  <span className="text-white font-bold text-[10px] uppercase tracking-wider">{drama.director}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/40 font-bold uppercase tracking-widest text-[9px]">Stato attuale</span>
                  <span className="text-brand-primary font-bold px-3 py-1 bg-brand-primary/10 rounded-sm text-[9px] uppercase tracking-widest">{drama.status}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-white/40 font-bold uppercase tracking-widest text-[9px]">Progresso</span>
                  <span className="text-white font-bold text-[10px] uppercase tracking-wider">{drama.watchedEpisodes} / {drama.episodes} EP</span>
                </div>
              </div>

              {/* Streaming Branding */}
              <div className="pt-4 flex flex-wrap gap-2">
                {drama.platforms.map(p => (
                  <span key={p} className="text-[8px] font-black uppercase tracking-[0.2em] px-2 py-1 bg-white/5 border border-white/10 text-white/60 rounded-sm">
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DramaDetail;
