/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Flag, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FAMILY_EXERCISE } from '../constants';

interface ExerciseScreenProps {
  onComplete: () => void;
  onCancel: () => void;
}

export const ExerciseScreen: React.FC<ExerciseScreenProps> = ({ onComplete, onCancel }) => {
  const [selectedCards, setSelectedCards] = useState<Record<string, string>>({});
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [isDone, setIsDone] = useState(false);

  const handleCardClick = (cardId: string) => {
    if (activeWord) {
      setSelectedCards(prev => ({ ...prev, [cardId]: activeWord }));
      setActiveWord(null);
    } else if (selectedCards[cardId]) {
      const newSelected = { ...selectedCards };
      delete newSelected[cardId];
      setSelectedCards(newSelected);
    }
  };

  const allMatched = Object.keys(selectedCards).length === FAMILY_EXERCISE.length;

  const handleDone = () => {
    setIsDone(true);
    setTimeout(onComplete, 2000);
  };

  return (
    <div className="flex-grow pt-24 pb-32 px-6 max-w-5xl mx-auto w-full min-h-screen bg-slate-50 flex flex-col">
      <div className="mb-10 max-w-md w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="font-label text-xs font-bold text-primary uppercase tracking-widest">Lesson Progress</span>
          <span className="font-label text-xs font-bold text-primary">60%</span>
        </div>
        <div className="h-4 w-full bg-primary/10 rounded-full overflow-hidden relative shadow-inner">
          <motion.div 
            initial={{ width: "40%" }}
            animate={{ width: "60%" }}
            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full relative"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-white/20 rounded-full" />
          </motion.div>
        </div>
      </div>

      <section className="mb-10">
        <h1 className="font-h2 text-3xl text-slate-800 mb-2">Match the picture with the word</h1>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="material-symbols-outlined text-lg">family_history</span>
          <span className="font-medium">Topic: My Family</span>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {FAMILY_EXERCISE.map((item) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCardClick(item.id)}
            className={`bento-card p-4 transition-all duration-300 flex flex-col items-center ${
              selectedCards[item.id] ? 'border-primary shadow-lg shadow-primary/10 scale-105' : 'hover:border-primary/50'
            }`}
          >
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 mb-4 relative group">
              <img src={item.image} className="w-full h-full object-cover" alt={item.word} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
            </div>
            
            <div className="flex flex-col items-center gap-3 w-full">
              <button className="w-12 h-12 rounded-2xl tactile-button-primary flex items-center justify-center">
                <Volume2 className="w-6 h-6" />
              </button>
              
              <div className={`w-full h-12 flex items-center justify-center rounded-2xl font-black text-xs uppercase tracking-widest border-2 border-dashed transition-all ${
                selectedCards[item.id] 
                  ? 'bg-primary text-white border-solid border-primary transition-all duration-300' 
                  : 'bg-slate-50 border-slate-200 text-slate-300 font-bold'
              }`}>
                {selectedCards[item.id] || "Drop Here"}
              </div>
            </div>
          </motion.button>
        ))}
      </section>

      <section className="flex flex-wrap justify-center gap-4">
        {FAMILY_EXERCISE.map((item) => {
          const isSelected = Object.values(selectedCards).includes(item.word);
          return (
            <button
              key={item.word}
              disabled={isSelected}
              onClick={() => setActiveWord(item.word)}
              className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                isSelected 
                  ? 'bg-slate-100 text-slate-300 border-none scale-90 opacity-50 cursor-not-allowed' 
                  : activeWord === item.word
                    ? 'bg-primary text-white border-b-8 border-primary-dark scale-110 shadow-xl'
                    : 'bg-white border-2 border-slate-200 text-primary hover:border-primary shadow-sm active:translate-y-1'
              }`}
            >
              {item.word}
            </button>
          );
        })}
      </section>

      <footer className="fixed bottom-0 left-0 w-full bg-white border-t-4 border-slate-100 px-6 py-6 z-50">
        <div className="max-w-4xl mx-auto flex justify-between items-center gap-6">
          <button 
            onClick={onCancel}
            className="px-6 py-3 font-black text-slate-400 hover:text-primary transition-colors flex items-center gap-2 uppercase tracking-widest text-[10px]"
          >
            <Flag className="w-4 h-4" />
            Report Lesson
          </button>
          
          <button 
            disabled={!allMatched || isDone}
            onClick={handleDone}
            className={`flex-grow md:flex-none md:min-w-[280px] h-16 rounded-2xl font-black text-lg flex items-center justify-center gap-3 uppercase tracking-widest transition-all ${
              allMatched && !isDone
                ? 'tactile-button-orange' 
                : 'bg-slate-100 text-slate-400 border-b-4 border-slate-200 cursor-not-allowed'
            }`}
          >
            {isDone ? <AnimatePresence><motion.div initial={{scale: 0}} animate={{scale: 1}}><CheckCircle2 className="w-8 h-8" /></motion.div></AnimatePresence> : 'Check Answer'}
            {!isDone && <ArrowRight className="w-6 h-6" />}
          </button>
        </div>
      </footer>
    </div>
  );
};
