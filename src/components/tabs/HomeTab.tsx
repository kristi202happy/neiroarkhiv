import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Plus,
  Link2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  BookOpen,
  ChevronRight,
  CheckCircle2,
  GraduationCap,
} from 'lucide-react';
import type { EraFilter, FamilyStory, TabId } from '../../types';

interface HomeTabProps {
  stories: FamilyStory[];
  memoryIndex: number;
  unreadNotifications: number;
  studiedDecadesCount: number;
  onAddStory: () => void;
  onOpenStory: (storyId: string) => void;
  onOpenMemoryIndex: () => void;
  onOpenNotifications: () => void;
  onAskAiAboutStory: (story: FamilyStory) => void;
  onSwitchTab: (tab: TabId) => void;
}

const FILTERS: { id: EraFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'ww2', label: '1941–1945' },
  { id: 'ussr', label: 'СССР' },
];

export const HomeTab: React.FC<HomeTabProps> = ({
  stories,
  memoryIndex,
  unreadNotifications,
  studiedDecadesCount,
  onAddStory,
  onOpenStory,
  onOpenMemoryIndex,
  onOpenNotifications,
  onAskAiAboutStory,
  onSwitchTab,
}) => {
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');

  const filteredStories =
    eraFilter === 'all' ? stories : stories.filter((story) => story.era === eraFilter);

  const clampedIndex = Math.min(100, Math.max(0, memoryIndex));
  const ringRadius = 29;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (clampedIndex / 100) * ringCircumference;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F5F7FB]">
      {/* Sticky top greeting header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 pt-2 pb-3 bg-white/95 backdrop-blur-md border-b border-[#E8EDF5]">
        <button
          type="button"
          onClick={onOpenMemoryIndex}
          className="flex items-center gap-2.5 text-left group active:opacity-80"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#1E5EFF] to-[#0F1F40] text-white text-[13px] font-extrabold tracking-wide shrink-0 shadow-sm">
            МК
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-[16px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F1F40]">
              Привет, Максим!
            </h1>
            <p className="text-[11.5px] font-medium text-[#5B6B8A] truncate mt-0.5">
              9 класс, МБОУ СОШ № 202
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Уведомления"
          className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#F2F5FB] text-[#0F1F40] hover:bg-[#E6ECF8] transition-colors active:scale-95"
        >
          <Bell className="w-[18px] h-[18px] stroke-[2.1]" />
          {unreadNotifications > 0 && (
            <span className="absolute top-1.5 right-1.5 min-w-[14px] h-[14px] px-0.5 flex items-center justify-center rounded-full bg-[#1E5EFF] text-white text-[9px] font-bold leading-none ring-2 ring-white">
              {unreadNotifications}
            </span>
          )}
        </button>
      </header>

      <div className="px-4 pt-3.5 pb-5 space-y-4">
        {/* Progress Widget: Индекс исторической памяти */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.985 }}
          onClick={onOpenMemoryIndex}
          className="w-full text-left navy-card-pattern rounded-[22px] p-4 text-white shadow-[0_14px_30px_-14px_rgba(15,31,64,0.55)] relative overflow-hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#A9C2FF]">
                Личный прогресс
              </span>
              <div className="text-[14px] font-bold text-white/95 leading-snug mt-0.5">
                Индекс исторической памяти
              </div>
              <div className="flex items-baseline gap-1 mt-1.5">
                <span className="font-mono text-[30px] font-semibold leading-none tracking-tight text-white tabular-nums">
                  {clampedIndex}
                </span>
                <span className="font-mono text-[15px] font-medium text-[#9BB7FF] tabular-nums">
                  /100
                </span>
                <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full bg-[#10B981]/20 border border-[#34D399]/35 text-[#6EE7B7] text-[10.5px] font-bold">
                  {clampedIndex > 78 ? `+${clampedIndex - 78} сегодня` : '+6 за неделю'}
                </span>
              </div>
            </div>

            {/* Compact animated SVG ring */}
            <div className="relative w-[72px] h-[72px] shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 72 72">
                <circle
                  cx="36"
                  cy="36"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="6.5"
                />
                <motion.circle
                  cx="36"
                  cy="36"
                  r={ringRadius}
                  fill="none"
                  stroke="#4A7FFF"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  initial={false}
                  animate={{ strokeDashoffset: ringOffset }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />
              </svg>
              <span className="absolute font-mono text-[12px] font-semibold text-white tabular-nums">
                {clampedIndex}%
              </span>
            </div>
          </div>

          <div className="mt-3.5 pt-2.5 border-t border-white/12 flex items-center justify-between text-[11px] text-[#C8D8FF]">
            <div className="flex items-center gap-3">
              <span>
                Историй: <strong className="text-white tabular-nums">{stories.length}</strong>
              </span>
              <span className="w-[3px] h-[3px] rounded-full bg-white/35" />
              <span>
                Эпох XX в.:{' '}
                <strong className="text-white tabular-nums">{studiedDecadesCount}/10</strong>
              </span>
            </div>
            <span className="inline-flex items-center gap-0.5 font-semibold text-white">
              Детали
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </motion.button>

        {/* Primary CTA Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onAddStory}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-[16px] bg-[#1E5EFF] hover:bg-[#1649D6] text-white text-[14px] font-bold tracking-[-0.01em] shadow-[0_10px_22px_-10px_rgba(30,94,255,0.72)] transition-colors"
        >
          <Plus className="w-[18px] h-[18px] stroke-[2.6]" />
          <span>Добавить семейную историю</span>
        </motion.button>

        {/* Sync with Russian history feed */}
        <section className="space-y-3 pt-0.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15.5px] font-extrabold tracking-[-0.02em] text-[#0F1F40]">
              Синхронизация с историей России
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-1.5">
            {FILTERS.map((filter) => {
              const active = eraFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setEraFilter(filter.id)}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-bold transition-colors ${
                    active
                      ? 'bg-[#0F1F40] text-white'
                      : 'bg-white text-[#5B6B8A] border border-[#E3E9F4] hover:border-[#C7D4EC]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
            <span className="ml-auto text-[11px] font-semibold text-[#6B7B99] tabular-nums">
              {filteredStories.length}{' '}
              {filteredStories.length === 1
                ? 'запись'
                : filteredStories.length < 5
                  ? 'записи'
                  : 'записей'}
            </span>
          </div>

          {/* Story cards */}
          <div className="space-y-3">
            {filteredStories.map((story, idx) => (
              <motion.article
                key={story.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx === 0 ? 0 : 0.04 }}
                className="card-elevated rounded-[20px] overflow-hidden"
              >
                {story.image && (
                  <button
                    type="button"
                    onClick={() => onOpenStory(story.id)}
                    className="relative block w-full h-[132px] overflow-hidden bg-[#0F1F40] text-left group"
                  >
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A152B]/80 via-[#0A152B]/18 to-transparent" />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5]/95 text-[#0B7A4B] text-[10px] font-bold shadow-sm">
                        <ShieldCheck className="w-3 h-3 shrink-0" />
                        RAG проверено
                      </span>
                      {story.isNew && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#1E5EFF] text-white text-[10px] font-bold shadow-sm">
                          Новое
                        </span>
                      )}
                    </div>
                    {story.studied && (
                      <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0F1F40]/80 backdrop-blur-sm text-white text-[10px] font-semibold">
                        <CheckCircle2 className="w-3 h-3 text-[#34D399]" />
                        Изучено
                      </span>
                    )}
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10.5px] font-mono text-white/90">
                      <span>{story.archiveCode}</span>
                      <span className="font-semibold text-white">{story.year}</span>
                    </div>
                  </button>
                )}

                <div className="p-3.5 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenStory(story.id)}
                    className="block w-full text-left"
                  >
                    <h3 className="text-[14.5px] font-extrabold leading-[1.3] tracking-[-0.015em] text-[#0F1F40] hover:text-[#1E5EFF] transition-colors">
                      {story.title}
                    </h3>
                  </button>

                  {/* Curriculum connection badge */}
                  <div className="flex items-start gap-2 px-2.5 py-2 rounded-[12px] bg-[#EEF3FF] border border-[#D4E2FF]">
                    <Link2 className="w-3.5 h-3.5 text-[#1E5EFF] shrink-0 mt-0.5 stroke-[2.3]" />
                    <p className="text-[11.5px] font-semibold leading-[1.35] text-[#17398A]">
                      {story.topicBadge}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#647491]">
                    <BookOpen className="w-3.5 h-3.5 text-[#7F8FAB] shrink-0" />
                    <span className="truncate">{story.textbookRef}</span>
                  </div>

                  <div className="flex items-center gap-2 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onOpenStory(story.id)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-[12px] bg-[#0F1F40] hover:bg-[#172E5C] text-white text-[12.5px] font-bold transition-colors active:scale-[0.98]"
                    >
                      <span>Открыть разбор</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onAskAiAboutStory(story)}
                      title="Обсудить с ИИ-Архивариусом"
                      aria-label="Обсудить с ИИ-Архивариусом"
                      className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-[12px] bg-[#EEF3FF] hover:bg-[#DCE7FF] text-[#1E5EFF] transition-colors active:scale-95 shrink-0"
                    >
                      <Sparkles className="w-[17px] h-[17px]" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Compact next-step card linking to Training */}
        <button
          type="button"
          onClick={() => onSwitchTab('training')}
          className="w-full card-elevated rounded-[18px] p-3.5 flex items-center gap-3 text-left hover:border-[#BDD1FF] transition-colors active:scale-[0.985]"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-[13px] bg-[#EEF3FF] text-[#1E5EFF] shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-extrabold text-[#0F1F40] leading-tight">
              Закрепи даты по истории прадеда
            </div>
            <div className="text-[11.5px] font-medium text-[#5E6F8E] mt-0.5">
              Мини-квиз · 3 вопроса · до +9 к индексу
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#7F8FAB] shrink-0" />
        </button>
      </div>
    </div>
  );
};
