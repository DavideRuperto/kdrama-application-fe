/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDramas } from '../context/DramaContext';
import MovieCard from '../components/MovieCard';
import { Heart, Plus, Trash2, FolderOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MyList: React.FC = () => {
  const { userLists, dramas, createNewList, deleteList } = useDramas();
  const [newListName, setNewListName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault();
    if (newListName.trim()) {
      createNewList(newListName.trim());
      setNewListName('');
      setIsCreating(false);
    }
  };

  return (
    <div className="pt-32 px-4 md:px-12 pb-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
            Il Mio Archivio
          </h1>
          <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] mt-2 font-bold">Gestisci i tuoi titoli completati e le tue collezioni</p>
        </div>

        <button 
          onClick={() => setIsCreating(!isCreating)}
          className="px-8 py-4 bg-brand-primary text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-sm hover:bg-white hover:text-black transition-all flex items-center gap-3"
        >
          <Plus size={18} />
          Nuova Lista
        </button>
      </div>

      <AnimatePresence>
        {isCreating && (
          <motion.form 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleCreateList}
            className="mb-12 overflow-hidden"
          >
            <div className="p-8 bg-white/5 border border-white/10 rounded-sm flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-grow space-y-2 w-full">
                <label className="block text-[10px] uppercase tracking-widest text-white/40 font-bold">Nome della Lista</label>
                <input 
                  autoFocus
                  type="text" 
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  placeholder="Es: Da vedere con gli amici..."
                  className="w-full bg-transparent border-b border-white/20 py-4 text-xl font-bold text-white focus:outline-none focus:border-brand-primary transition-all"
                />
              </div>
              <div className="flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsCreating(false)}
                  className="px-6 py-4 text-white/40 text-[10px] font-bold uppercase tracking-widest hover:text-white"
                >
                  Annulla
                </button>
                <button 
                  type="submit"
                  className="px-12 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-sm"
                >
                  Crea Lista
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="space-y-16">
        {userLists.map((list) => {
          const listDramas = dramas.filter(d => list.dramaIds.includes(d.id));
          
          return (
            <section key={list.id} className="relative">
              <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
                <div className="flex items-center gap-4">
                  {list.id === 'default' ? <Heart className="text-brand-primary" fill="currentColor" size={24} /> : <FolderOpen className="text-white/40" size={24} />}
                  <h2 className="text-xl font-black text-white uppercase tracking-widest">{list.name}</h2>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] text-white/60 font-bold">{list.dramaIds.length}</span>
                </div>
                {list.id !== 'default' && (
                  <button 
                    onClick={() => deleteList(list.id)}
                    className="text-white/20 hover:text-red-500 transition-colors p-2"
                    title="Elimina lista"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>

              {listDramas.length > 0 ? (
                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6">
                  {listDramas.map((drama, idx) => (
                    <MovieCard key={drama.id} drama={drama} index={idx} />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center border border-dashed border-white/10 rounded-sm">
                  <p className="text-white/20 text-xs font-bold uppercase tracking-widest">Nessun drama in questa lista</p>
                  <Link to="/" className="text-brand-primary text-[10px] font-bold uppercase tracking-widest mt-4 inline-block hover:underline">
                    Esplora Titoli
                  </Link>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default MyList;
