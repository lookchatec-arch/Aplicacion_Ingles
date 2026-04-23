/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { EGBLevel, LessonNode } from '../types';
import { Check, Lock, Trophy, Users, Coins, School as SchoolIcon, Dog } from 'lucide-react';

interface LearningPathProps {
  level: EGBLevel;
  onSelectNode: (node: LessonNode) => void;
}

const NODES: LessonNode[] = [
  { id: '1', id_title: 'Greetings', status: 'completed', icon: 'waving_hand', topic: 'Greetings' },
  { id: '2', id_title: 'Family', status: 'current', icon: 'family_history', topic: 'My Family' },
  { id: '3', id_title: 'School', status: 'locked', icon: 'school', topic: 'School Objects' },
  { id: '4', id_title: 'Animals', status: 'locked', icon: 'pets', topic: 'Pets' },
];

export const LearningPath: React.FC<LearningPathProps> = ({ level, onSelectNode }) => {
  return (
    <main className="pt-24 pb-32 min-h-screen px-6">
      <div className="max-w-2xl mx-auto flex flex-col gap-8">
        {/* Header Summary Card */}
        <motion.section 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[2rem] border-2 border-slate-200 shadow-sm flex flex-col items-center text-center relative z-10"
        >
          <div className="flex items-center gap-3 mb-4">
             <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
               <span className="material-symbols-outlined text-3xl">forest</span>
             </div>
             <div>
               <h1 className="font-h1 text-2xl text-slate-800">The Road of Knowledge</h1>
               <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest">{level} • Journey</p>
             </div>
          </div>
          
          <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <div className="flex justify-between items-center mb-2">
              <span className="font-label text-xs font-black text-slate-400 uppercase tracking-widest">Global Progress</span>
              <span className="font-h3 text-emerald-600 italic">60%</span>
            </div>
            <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden relative shadow-inner">
              <div className="h-full bg-emerald-success rounded-full w-3/5 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-white/30 rounded-full" />
              </div>
            </div>
          </div>
        </motion.section>

        {/* The Path Map Card */}
        <section className="bg-white rounded-[2rem] border-2 border-slate-200 shadow-sm p-8 md:p-12 relative overflow-hidden flex-1 min-h-[600px]">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
            <svg className="w-full h-full" preserveAspectRatio="none">
              <path 
                d="M190,50 Q280,200 190,350 Q100,500 190,650" 
                stroke="#4169e1" 
                strokeWidth="12" 
                fill="none" 
                strokeDasharray="20, 20"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="relative flex flex-col items-center gap-20">
            {NODES.map((node, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative z-10 flex flex-col items-center ${
                    isLeft ? '-translate-x-12 md:-translate-x-20' : 'translate-x-12 md:translate-x-20'
                  }`}
                >
                  <div className="relative group">
                    <button
                      disabled={node.status === 'locked'}
                      onClick={() => onSelectNode(node)}
                      className={`relative z-10 ${
                        node.status === 'completed' 
                          ? 'node-completed' 
                          : node.status === 'current'
                            ? 'node-current ring-8 ring-primary/10'
                            : 'node-locked'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-4xl ${
                        node.status === 'locked' ? 'text-slate-500' : 'text-white'
                      }`} style={{ fontVariationSettings: "'FILL' 1" }}>
                        {node.status === 'completed' ? 'check' : node.status === 'locked' ? 'lock' : node.icon}
                      </span>
                      <div className="absolute inset-0 rounded-full glossy-shine opacity-40" />
                    </button>
                    
                    <div className={`absolute -top-10 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-xl shadow-md border font-black text-[10px] uppercase tracking-widest whitespace-nowrap transition-all ${
                      node.status === 'completed' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                        : node.status === 'current'
                          ? 'bg-primary text-white border-primary-dark'
                          : 'bg-white text-slate-400 border-slate-200'
                    }`}>
                      {node.id_title}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Boss Challenge node */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="mt-12 flex flex-col items-center"
            >
              <button className="w-28 h-28 bg-teal-secondary rounded-2xl flex items-center justify-center border-b-8 border-teal-900 shadow-xl active:translate-y-2 active:border-b-0 transition-all rotate-3 text-white">
                <Trophy className="w-14 h-14" />
              </button>
              <div className="mt-8 px-6 py-2 bg-teal-secondary text-white rounded-xl shadow-lg font-black text-xs uppercase tracking-widest">
                Unit Finale
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
};
