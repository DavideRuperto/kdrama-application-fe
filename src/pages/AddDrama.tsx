import React, { useState } from 'react';
import { DramaStatus } from '../types';
import { PLATFORMS, COUNTRIES } from '../constants';
import { motion } from 'motion/react';
import { Camera, Save, ArrowLeft, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const AddDrama: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    originalTitle: '',
    description: '',
    releaseYear: 2024,
    episodes: 16,
    status: DramaStatus.DA_VEDERE,
    rating: 0,
    platforms: [] as string[],
    country: 'Sud Corea',
    director: '',
    cast: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Drama registrato con successo! (Simulazione)');
    navigate('/');
  };

  const togglePlatform = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  return (
    <div className="pt-32 px-4 md:px-12 pb-20 max-w-4xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 group uppercase tracking-widest text-[10px] font-bold text-white">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Annulla e Torna Indietro
      </Link>

      <div className="mb-12">
        <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-4">Aggiungi Nuovo Drama</h1>
        <p className="text-white/40 text-sm uppercase tracking-[0.2em]">Inserisci i dettagli per espandere la tua collezione</p>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="space-y-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Cover Upload */}
          <div className="space-y-4">
            <h3 className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Artwork</h3>
            <div className="aspect-[2/3] bg-white/5 border-2 border-dashed border-white/10 rounded-sm flex flex-col items-center justify-center cursor-pointer hover:bg-white/10 hover:border-brand-primary/50 transition-all group group relative bg-black">
               <Camera size={48} className="text-white/20 group-hover:text-brand-primary transition-colors mb-4" />
               <span className="text-white/40 font-bold uppercase tracking-widest text-[10px]">Carica Poster</span>
            </div>
          </div>

          {/* Core Details */}
          <div className="space-y-8">
            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Titolo Internazionale</label>
              <input 
                required
                type="text" 
                className="w-full bg-white/5 border-b border-white/20 py-4 px-0 focus:outline-none focus:border-brand-primary transition-all text-xl font-bold text-white placeholder:text-white/10"
                placeholder="E.g. Vincenzo"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Titolo Originale</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border-b border-white/20 py-4 px-0 focus:outline-none focus:border-brand-primary transition-all text-white placeholder:text-white/10 italic"
                placeholder="E.g. Bin-sen-jo"
                value={formData.originalTitle}
                onChange={e => setFormData({...formData, originalTitle: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Anno</label>
                <input 
                  type="number" 
                  className="w-full bg-white/5 border-b border-white/20 py-4 px-0 focus:outline-none focus:border-brand-primary transition-all text-white"
                  value={formData.releaseYear}
                  onChange={e => setFormData({...formData, releaseYear: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Episodi</label>
                <input 
                  type="number" 
                  className="w-full bg-white/5 border-b border-white/20 py-4 px-0 focus:outline-none focus:border-brand-primary transition-all text-white"
                  value={formData.episodes}
                  onChange={e => setFormData({...formData, episodes: parseInt(e.target.value)})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Paese</label>
              <select 
                className="w-full bg-black border-b border-white/20 py-4 px-0 focus:outline-none focus:border-brand-primary transition-all text-white appearance-none"
                value={formData.country}
                onChange={e => setFormData({...formData, country: e.target.value})}
              >
                {COUNTRIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Synopsis */}
        <div className="space-y-4">
          <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Sinossi</label>
          <textarea 
            rows={5}
            className="w-full bg-white/5 border border-white/10 p-6 focus:outline-none focus:border-brand-primary transition-all text-white/80 leading-relaxed rounded-sm"
            placeholder="Racconta brevemente la trama..."
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
        </div>

        {/* Cast & Director */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-2">
            <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Regia</label>
            <input 
              type="text" 
              className="w-full bg-white/5 border-b border-white/20 py-4 px-0 focus:outline-none focus:border-brand-primary transition-all text-white"
              value={formData.director}
              onChange={e => setFormData({...formData, director: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Cast (Nomi separati da virgola)</label>
            <input 
              type="text" 
              className="w-full bg-white/5 border-b border-white/20 py-4 px-0 focus:outline-none focus:border-brand-primary transition-all text-white"
              value={formData.cast}
              onChange={e => setFormData({...formData, cast: e.target.value})}
            />
          </div>
        </div>

        {/* Platforms */}
        <div className="space-y-4">
          <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Piattaforme di Streaming</label>
          <div className="flex flex-wrap gap-4">
            {PLATFORMS.map(p => (
              <button
                type="button"
                key={p}
                onClick={() => togglePlatform(p)}
                className={`px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${
                  formData.platforms.includes(p)
                  ? 'bg-white text-black border-white'
                  : 'border-white/10 text-white/40 hover:border-white/40 hover:text-white'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="space-y-4">
          <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Valutazione Personale</label>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(star => (
              <button
                type="button"
                key={star}
                onClick={() => setFormData({...formData, rating: star})}
                className={`transition-all shrink-0 ${star <= formData.rating ? 'text-brand-primary scale-110' : 'text-white/10 hover:text-white/30'}`}
              >
                <Star size={32} fill={star <= formData.rating ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-12 border-t border-white/10 flex justify-end">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="px-16 py-6 bg-brand-primary text-white font-black uppercase tracking-[0.2em] rounded-sm shadow-2xl shadow-brand-primary/40 hover:bg-white hover:text-black transition-all flex items-center gap-3"
          >
            <Save size={24} />
            Salva Drama
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
};

export default AddDrama;
