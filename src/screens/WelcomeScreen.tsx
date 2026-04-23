/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MENTOR_IMAGES } from '../constants';
import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between text-center px-6 pb-16 pt-24 overflow-hidden bg-soft-cream">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <h1 className="font-h1 text-4xl text-primary italic mb-2 tracking-tighter">EduLingua</h1>
        <div className="bg-secondary/10 px-4 py-1 rounded-full inline-block border border-secondary/20">
          <span className="font-label text-xs font-bold text-secondary uppercase tracking-widest">ECUADOR</span>
        </div>
      </motion.div>

      <div className="relative flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center mb-8"
        >
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl scale-150 animate-pulse" />
          <motion.img 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            src={MENTOR_IMAGES.DEFAULT} 
            alt="Mentor" 
            className="w-full h-full object-contain relative z-10 drop-shadow-2xl"
          />
        </motion.div>
        
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "12rem" }}
          transition={{ delay: 0.5, duration: 1 }}
          className="h-2 bg-primary/10 rounded-full overflow-hidden relative"
        >
          <motion.div 
            animate={{ x: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 h-full w-1/2 bg-gradient-to-r from-transparent via-primary/40 to-transparent"
          />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="w-full max-w-md px-4"
      >
        <p className="text-xl text-slate-600 mb-8 font-h3 leading-relaxed">
          Learning English, the <span className="text-primary font-black">Ecuadorian Way!</span>
        </p>
        
        <button 
          onClick={onStart}
          className="w-full h-20 tactile-button-orange rounded-3xl font-black text-xl flex items-center justify-center gap-3 group uppercase tracking-widest"
        >
          Get Started
          <motion.span 
            animate={{ x: [0, 5, 0] }} 
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <ArrowRight className="w-8 h-8" />
          </motion.span>
        </button>
      </motion.div>
    </div>
  );
};
