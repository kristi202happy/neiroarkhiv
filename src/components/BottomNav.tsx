import React from 'react';
import { motion } from 'framer-motion';
import { Home, Sparkles, GraduationCap, Landmark } from 'lucide-react';
import type { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
  hasQuizPending?: boolean;
}

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'ai', label: 'ИИ-Архивариус', icon: Sparkles },
  { id: 'training', label: 'Тренировка', icon: GraduationCap },
  { id: 'region', label: 'Край и Школа', icon: Landmark },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onChange,
  hasQuizPending = false,
}) => {
  return (
    <nav aria-label="Основная навигация" className="grid grid-cols-4 px-1.5 pt-1.5 pb-0.5 bg-white">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            aria-current={isActive ? 'page' : undefined}
            className="relative flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors focus:outline-none active:scale-95"
          >
            {isActive && (
              <motion.span
                layoutId="bottom-nav-pill"
                transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                className="absolute inset-x-2 top-0.5 bottom-0.5 rounded-xl bg-[#EEF3FF]"
              />
            )}
            <span className="relative z-10 flex items-center justify-center mb-0.5">
              <Icon
                className={`w-[20px] h-[20px] transition-colors ${
                  isActive ? 'text-[#1E5EFF] stroke-[2.3]' : 'text-[#667694] stroke-[1.9]'
                }`}
              />
              {tab.id === 'training' && hasQuizPending && !isActive && (
                <span className="absolute -top-0.5 -right-1 w-[7px] h-[7px] rounded-full bg-[#1E5EFF] ring-2 ring-white" />
              )}
            </span>
            <span
              className={`relative z-10 text-[10px] leading-tight tracking-[-0.01em] whitespace-nowrap transition-colors ${
                isActive ? 'font-bold text-[#1E5EFF]' : 'font-semibold text-[#667694]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
