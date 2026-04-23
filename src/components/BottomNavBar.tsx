/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { School, User, ShoppingBag, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavBarProps {
  activeTab: 'learning' | 'profile' | 'shop' | 'achievements';
  onTabChange: (tab: any) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'learning', icon: '📚', label: 'Aprender' },
    { id: 'profile', icon: '👤', label: 'Perfil' },
    { id: 'shop', icon: '🛒', label: 'Tienda' },
    { id: 'achievements', icon: '🏅', label: 'Logros' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 h-24 bg-white border-t-4 border-slate-100 flex items-center justify-around px-8 md:px-24 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center gap-1 group relative outline-none"
          >
            <div className={`w-14 h-10 rounded-2xl flex items-center justify-center transition-all duration-200 ${
              isActive 
                ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' 
                : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100'
            }`}>
              <span className="text-xl leading-none">{tab.icon}</span>
            </div>
            <span className={`text-[10px] font-black uppercase tracking-wider mt-1 font-label transition-colors duration-200 ${
              isActive 
                ? 'text-primary' 
                : 'text-slate-400 group-hover:text-slate-600'
            }`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
