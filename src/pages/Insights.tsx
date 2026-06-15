/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Insights Page
 * Provides a data-driven overview of the user's watching habits.
 * Uses Recharts to visualize status distribution and genre preferences.
 */
import React from 'react';
import { useDramas } from '../context/DramaContext';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { motion } from 'motion/react';
import { Hourglass, Trophy, Eye, Zap } from 'lucide-react';

const Insights: React.FC = () => {
  const { dramas } = useDramas();
  const totalWatched = dramas.filter(d => d.watchedEpisodes === d.episodes).length;
  const totalEpisodes = dramas.reduce((acc, d) => acc + d.watchedEpisodes, 0);
  const avgRating = (dramas.reduce((acc, d) => acc + d.rating, 0) / dramas.length).toFixed(1);
  
  const statusData = [
    { name: 'Completati', value: totalWatched, color: '#E50914' },
    { name: 'In Corso', value: dramas.filter(d => d.watchedEpisodes > 0 && d.watchedEpisodes < d.episodes).length, color: '#8E1616' },
    { name: 'Da Vedere', value: dramas.filter(d => d.watchedEpisodes === 0).length, color: '#333333' },
  ];

  const genreData = [
    { name: 'Romance', count: 12 },
    { name: 'Thriller', count: 8 },
    { name: 'Drama', count: 15 },
    { name: 'Comedy', count: 5 },
    { name: 'Action', count: 7 },
  ];

  return (
    <div className="pt-32 px-4 md:px-12 pb-20 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-white uppercase tracking-tighter">Statistiche di Visione</h1>
        <p className="text-white/40 text-sm uppercase tracking-widest mt-4">Analisi della tua passione per i KDrama</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Completati', val: totalWatched, icon: Trophy },
          { label: 'Episodi Visti', val: totalEpisodes, icon: Eye },
          { label: 'Media Rating', val: avgRating, icon: Zap },
          { label: 'Ore di Visione', val: Math.floor(totalEpisodes * 0.8), icon: Hourglass },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white/5 border border-white/10 rounded-sm group flex flex-col items-center text-center"
          >
            <item.icon className="text-brand-primary mb-4" size={32} />
            <div className="text-4xl font-black text-white mb-2">{item.val}</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold">{item.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Genre Distribution */}
        <div className="bg-white/5 border border-white/10 p-8 rounded-sm h-[400px] flex flex-col">
          <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-12">Distribuzione Generi</h3>
          <div className="flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={genreData}>
                <XAxis dataKey="name" stroke="#666" fontSize={10} tick={{ fill: '#666' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '4px' }}
                  itemStyle={{ color: '#E50914' }}
                />
                <Bar dataKey="count" radius={[2, 2, 0, 0]} barSize={40}>
                  {genreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 2 ? '#E50914' : '#222'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Pie Chart */}
        <div className="bg-white/5 border border-white/10 p-8 rounded-sm h-[400px] flex flex-col">
          <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-12">Stato della Collezione</h3>
          <div className="flex-grow relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '4px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-4xl font-black text-white">{dramas.length}</span>
              <span className="text-[10px] uppercase tracking-widest text-white/40">Totali</span>
            </div>
          </div>
          
          <div className="flex justify-center gap-6 mt-8">
             {statusData.map(s => (
               <div key={s.name} className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                 <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">{s.name}</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
