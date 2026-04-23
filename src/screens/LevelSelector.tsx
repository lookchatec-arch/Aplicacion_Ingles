/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { LEVEL_BIOMES } from '../constants';
import { EGBLevel } from '../types';
import { ArrowRight, PlayCircle, Lock } from 'lucide-react';

interface LevelSelectorProps {
  onSelect: (level: EGBLevel) => void;
}

export const LevelSelector: React.FC<LevelSelectorProps> = ({ onSelect }) => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-6xl mx-auto">
      <motion.section 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-10 text-center md:text-left"
      >
        <h1 className="font-h1 text-4xl text-slate-800 mb-2">Select your Level</h1>
        <p className="text-slate-500 text-lg">Choose your biome and start your English journey.</p>
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {LEVEL_BIOMES.map((biome, idx) => (
          <motion.div
            key={biome.level}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={biome.locked ? {} : { y: -8 }}
            className={`group relative bg-white rounded-3xl overflow-hidden shadow-sm border-2 transition-all duration-300 ${
              biome.locked 
                ? 'opacity-80 scale-95 border-slate-200' 
                : 'border-slate-200 hover:border-primary/30 hover:shadow-xl'
            }`}
          >
            <div className={`h-48 relative overflow-hidden ${biome.locked ? 'grayscale grayscale-opacity-50' : ''}`}>
              <img 
                src={biome.image} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={biome.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <span className={`font-label text-xs font-black px-3 py-1 rounded-lg text-white border-b-4 ${
                  biome.theme === 'emerald' ? 'bg-emerald-500 border-emerald-700' : biome.theme === 'secondary' ? 'bg-secondary border-teal-900' : 'bg-primary border-primary-dark'
                }`}>
                  {biome.mcer}
                </span>
                {biome.locked && <Lock className="w-4 h-4 text-white/80" />}
              </div>
            </div>

            <div className="p-6">
              <h3 className={`font-h3 text-xl font-bold mb-1 ${biome.locked ? 'text-slate-400' : 'text-slate-800'}`}>
                {biome.level} ({biome.mcer})
              </h3>
              <p className="text-slate-500 text-sm mb-6 font-medium italic">{biome.title}</p>
              
              <div className="space-y-2">
                <div className="flex justify-between items-end text-[10px] font-black tracking-widest text-slate-400 uppercase">
                  <span>Progress</span>
                  <span>{biome.progress}%</span>
                </div>
                <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${biome.progress}%` }}
                    className={`h-full relative ${
                      biome.theme === 'emerald' ? 'bg-emerald-500' : biome.theme === 'secondary' ? 'bg-secondary' : 'bg-primary'
                    }`}
                  >
                    <div className="absolute top-0 left-0 w-full h-[30%] bg-white/20" />
                  </motion.div>
                </div>
              </div>

              <button
                disabled={biome.locked}
                onClick={() => onSelect(biome.level)}
                className={`w-full mt-8 h-14 rounded-2xl font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                  biome.locked
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none border-b-4 border-slate-300'
                    : biome.progress === 0 
                      ? 'tactile-button-orange' 
                      : 'tactile-button-primary'
                }`}
              >
                {biome.locked ? (
                  'LOCKED'
                ) : biome.progress === 0 ? (
                  <>START JOURNEY <ArrowRight className="w-5 h-5" /></>
                ) : (
                  <>CONTINUE <PlayCircle className="w-5 h-5" /></>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
