/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Heart, Diamond } from 'lucide-react';
import { UserStats } from '../types';
import { MENTOR_IMAGES } from '../constants';

interface TopAppBarProps {
  stats: UserStats;
  onClose?: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ stats, onClose }) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 h-20 bg-primary text-white px-8 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
          <img 
            className="w-full h-full object-cover" 
            src={MENTOR_IMAGES.THINKING} 
            alt="Mentor" 
          />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight font-h3 leading-tight">EduLingua Ecuador</h1>
          <p className="text-[10px] opacity-80 uppercase tracking-widest font-black font-label">Subnivel Media: 5to EGB</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
          <span className="text-orange-400">🔥</span>
          <span className="font-bold text-xs uppercase tracking-tight">12 DAYS</span>
        </div>
        <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
          <Heart className="w-4 h-4 text-red-400 fill-red-400" />
          <span className="font-bold text-xs">{stats.hearts}/5</span>
        </div>
        <div className="flex items-center gap-2 bg-white/20 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
          <Diamond className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="font-bold text-xs">{stats.diamonds}</span>
        </div>
        
        {onClose && (
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-xl transition-all"
          >
            <span className="material-symbols-outlined text-white">close</span>
          </button>
        )}
      </div>
    </header>
  );
};
