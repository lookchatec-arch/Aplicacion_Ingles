/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { LevelSelector } from './screens/LevelSelector';
import { LearningPath } from './screens/LearningPath';
import { ExerciseScreen } from './screens/ExerciseScreen';
import { TopAppBar } from './components/TopAppBar';
import { BottomNavBar } from './components/BottomNavBar';
import { UserStats, EGBLevel, LessonNode } from './types';
import { MENTOR_IMAGES } from './constants';
import { MentorOverlay } from './components/MentorOverlay';

type AppScreen = 'welcome' | 'level-selector' | 'learning-path' | 'exercise';
type NavTab = 'learning' | 'profile' | 'shop' | 'achievements';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [activeTab, setActiveTab] = useState<NavTab>('learning');
  const [selectedLevel, setSelectedLevel] = useState<EGBLevel | null>(null);
  
  const [stats, setStats] = useState<UserStats>({
    hearts: 5,
    diamonds: 120,
    streak: 3,
    xp: 450,
    level: 1,
  });

  const handleStart = () => setScreen('level-selector');
  
  const handleLevelSelect = (level: EGBLevel) => {
    setSelectedLevel(level);
    setScreen('learning-path');
  };

  const handleNodeSelect = (node: LessonNode) => {
    setScreen('exercise');
  };

  const handleExerciseComplete = () => {
    setStats(prev => ({ 
      ...prev, 
      xp: prev.xp + 20, 
      diamonds: prev.diamonds + 5 
    }));
    setScreen('learning-path');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return <WelcomeScreen onStart={handleStart} />;
      case 'level-selector':
        return <LevelSelector onSelect={handleLevelSelect} />;
      case 'learning-path':
        return <LearningPath level={selectedLevel!} onSelectNode={handleNodeSelect} />;
      case 'exercise':
        return <ExerciseScreen onComplete={handleExerciseComplete} onCancel={() => setScreen('learning-path')} />;
      default:
        return null;
    }
  };

  const showNavbar = screen !== 'welcome' && screen !== 'exercise';
  const showHeader = screen !== 'welcome';

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-primary/20">
      {showHeader && (
        <TopAppBar 
          stats={stats} 
          onClose={screen === 'exercise' ? () => setScreen('learning-path') : undefined} 
        />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col min-h-screen"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {showNavbar && (
        <BottomNavBar 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
      )}

      {/* Persistent Mentor logic */}
      {screen === 'learning-path' && (
        <MentorOverlay 
          message="Keep going! The Forest Boss awaits!" 
          image={MENTOR_IMAGES.DEFAULT} 
        />
      )}
      {screen === 'level-selector' && (
        <MentorOverlay 
          message="Ready for a new adventure? Select a biome!" 
          image={MENTOR_IMAGES.DEFAULT} 
        />
      )}
    </div>
  );
}
