/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface MentorOverlayProps {
  message: string;
  image: string;
  position?: 'bottom-right' | 'center';
}

export const MentorOverlay: React.FC<MentorOverlayProps> = ({ 
  message, 
  image, 
  position = 'bottom-right' 
}) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`fixed z-40 flex flex-col items-end ${
        position === 'bottom-right' ? 'bottom-28 right-8' : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
      } max-w-[240px] px-4 pointer-events-none`}
    >
      <div className="bg-white p-5 rounded-3xl shadow-xl border-2 border-slate-100 mb-3 relative">
        <p className="text-charcoal font-black text-[10px] uppercase tracking-widest leading-relaxed mb-1 opacity-40">Condorit says:</p>
        <p className="text-charcoal font-bold text-sm leading-relaxed">"{message}"</p>
        <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white rotate-45 border-b-2 border-r-2 border-slate-100" />
      </div>
      <motion.img 
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        src={image} 
        alt="Mentor" 
        className="w-20 h-20 drop-shadow-2xl"
      />
    </motion.div>
  );
};
