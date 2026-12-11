import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ShieldCheck,
  Link2,
  Quote,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Loader2,
  Bookmark,
  BookmarkCheck,
  MapPin,
  Shield,
  Clock,
  Compass,
  ArrowRight,
  RotateCcw,
  Plus,
  GraduationCap,
} from 'lucide-react';
import {
  ALUMNI_PROFILES,
  DISTRICT_FACTS,
  STORY_PRESETS,
} from '../../data/mockData';
import type {
  ActiveSheet,
  AlumniProfile,
  BadgeItem,
  DecadeCell,
  FamilyStory,
  NotificationItem,
  TabId,
} from '../../types';

interface AppSheetsProps {
  sheet: ActiveSheet;
  stories: FamilyStory[];
  decades: DecadeCell[];
  badges: BadgeItem[];
  notifications: NotificationItem[];
  savedFactIds: string[];
  savedTimelineMessageIds: string[];
  memoryIndex: number;
  correctQuizCount: number;
  onClose: () => void;
  onMarkStoryStudied: (storyId: string) => void;
  onAddNewStory: (payload: {
    person: string;
    year: string;
    location: string;
    era: 'ww2' | 'ussr';
    note: string;
  }) => void;
  onAdoptAlumniProject: (alumni: AlumniProfile) => void;
  onMarkDecadeStudied: (decade: string) => void;
  onToggleSaveFact: (factId: string) => void;
  onSaveTimeline: (messageId: string) => void;
  onAskAi: (prompt: string) => void;
  onSwitchTab: (tab: TabId) => void;
  onOpenStory: (storyId: string) => void;
  onMarkAllRead: () => void;
  onResetDemo: () => void;
}

const BADGE_ICON: Record<BadgeItem['id'], React.ComponentType<{ className?: string }>> = {
  keeper: Shield,
  chronologist: Clock,
  explorer: Compass,
};

export const AppSheets: React.FC<AppSheetsProps> = ({
  sheet,
  stories,
  decades,
  badges,
  notifications,
  savedFactIds,
  savedTimelineMessageIds,
  memoryIndex,
  correctQuizCount,
  onClose,
  onMarkStoryStudied,
  onAddNewStory,
  onAdoptAlumniProject,
  onMarkDecadeStudied,
  onToggleSaveFact,
  onSaveTimeline,
  onAskAi,
  onSwitchTab,
  onOpenStory,
  onMarkAllRead,
  onResetDemo,
}) => {
  return (
    <AnimatePresence>
      {sheet && (
        <div className="absolute inset-0 z-40 flex flex-col justify-end">
          {/* Backdrop confined inside smartphone screen */}
          <motion.button
            type="button"
            aria-label="Закрыть окно"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A152B]/52 backdrop-blur-[2px]"
          />

          {/* Bottom sheet panel */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 36 }}
            className="relative z-10 max-h-[88%] flex flex-col rounded-t-[28px] bg-white shadow-[0_-14px_40px_rgba(10,21,43,0.28)] overflow-hidden"
          >
            {/* Grabber & close */}
            <div className="shrink-0 flex items-center justify-center pt-2.5 pb-1.5 relative bg-white">
              <div className="w-10 h-1 rounded-full bg-[#D2DBE9]" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть"
                className="absolute right-3.5 top-2 flex items-center justify-center w-8 h-8 rounded-full bg-[#F1F5FB] text-[#4E6184] hover:bg-[#E4EBF7] hover:text-[#0F1F40] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pb-6 pt-1">
              {sheet.type === 'story' && (() => {
                const story = stories.find((s) => s.id === sheet.storyId);
                if (!story) return null;
                return (
                  <div className="space-y-3.5">
                    {story.image && (
                      <div className="relative h-[146px] rounded-[18px] overflow-hidden bg-[#0F1F40]">
                        <img
                          src={story.image}
                          alt={story.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A152B]/80 via-transparent to-transparent" />
                        <span className="absolute bottom-2.5 left-3 font-mono text-[10.5px] font-medium text-white/95">
                          {story.archiveCode}
                        </span>
                      </div>
                    )}

                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B] text-[10.5px] font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      Проверено по единому учебнику истории и госархиву | RAG
                    </div>

                    <h2 className="text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-[#0F1F40]">
                      {story.title}
                    </h2>

                    <div className="flex items-start gap-2 p-2.5 rounded-[13px] bg-[#EEF3FF] border border-[#D4E2FF]">
                      <Link2 className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[12px] font-bold text-[#17398A] leading-snug">
                          {story.topicBadge}
                        </p>
                        <p className="text-[10.5px] font-semibold text-[#4B6AB5] mt-0.5">
                          {story.textbookRef}
                        </p>
                      </div>
                    </div>

                    {/* Family testimony */}
                    <div className="rounded-[15px] bg-[#F7F9FD] border border-[#E4EAF4] p-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.05em] text-[#5B6D90]">
                        <Quote className="w-3.5 h-3.5 text-[#1E5EFF]" />
                        Из семейного архива
                      </div>
                      <p className="text-[12.5px] font-medium italic text-[#1E3052] leading-[1.45]">
                        {story.familyQuote}
                      </p>
                    </div>

                    {/* Russian history sync */}
                    <div className="space-y-1">
                      <h3 className="text-[13px] font-extrabold text-[#0F1F40]">
                        Контекст истории России
                      </h3>
                      <p className="text-[12.5px] font-medium text-[#314364] leading-[1.46]">
                        {story.russiaContext}
                      </p>
                    </div>

                    {/* Synced mini timeline */}
                    {story.timeline.length > 0 && (
                      <div className="space-y-2">
                        <h3 className="text-[13px] font-extrabold text-[#0F1F40]">
                          Линия событий
                        </h3>
                        <div className="relative pl-4 space-y-2 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#D1DFFC]">
                          {story.timeline.map((node) => (
                            <div
                              key={node.id}
                              className="relative rounded-[12px] bg-[#F6F8FC] border border-[#E5ECF7] p-2.5"
                            >
                              <span
                                className={`absolute -left-[15px] top-3 w-[10px] h-[10px] rounded-full ring-2 ring-white ${
                                  node.highlight ? 'bg-[#1E5EFF]' : 'bg-[#0F1F40]'
                                }`}
                              />
                              <div className="font-mono text-[10.5px] font-semibold text-[#1E5EFF]">
                                {node.date}
                              </div>
                              <div className="text-[12px] font-bold text-[#0F1F40] leading-snug">
                                {node.familyLabel}
                              </div>
                              <div className="text-[11px] font-medium text-[#566787] mt-0.5">
                                {node.russiaLabel}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Key terms */}
                    {story.keyTerms.length > 0 && (
                      <div className="space-y-1.5">
                        <h3 className="text-[13px] font-extrabold text-[#0F1F40]">
                          Ключевые термины для ОГЭ
                        </h3>
                        <div className="space-y-1.5">
                          {story.keyTerms.map((item) => (
                            <div
                              key={item.term}
                              className="rounded-[12px] bg-white border border-[#E3E9F4] p-2.5"
                            >
                              <span className="text-[12px] font-extrabold text-[#1E5EFF]">
                                {item.term}
                              </span>
                              <p className="text-[11.5px] font-medium text-[#3C4E70] leading-[1.38] mt-0.5">
                                {item.definition}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Verified sources */}
                    <div className="rounded-[12px] bg-[#F5FBF8] border border-[#D1F2E2] p-2.5 space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#0B7A4B]">
                        <BookOpen className="w-3.5 h-3.5" />
                        Источники проверки
                      </div>
                      <ul className="space-y-1 text-[10.5px] text-[#1A5C40] leading-[1.35]">
                        {story.sources.map((src, i) => (
                          <li key={i}>• {src}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Actions */}
                    <div className="space-y-2 pt-1">
                      <button
                        type="button"
                        disabled={story.studied}
                        onClick={() => onMarkStoryStudied(story.id)}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-[14px] text-[13px] font-bold transition-colors ${
                          story.studied
                            ? 'bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B]'
                            : 'bg-[#1E5EFF] hover:bg-[#1649D6] text-white'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {story.studied ? 'Разбор изучен' : 'Отметить разбор изученным (+2)'}
                        </span>
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onAskAi(`Расскажи подробнее: ${story.title}`);
                          }}
                          className="flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-[12px] bg-[#EEF3FF] hover:bg-[#DCE7FF] text-[#17398A] text-[12px] font-bold"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#1E5EFF]" />
                          <span>Спросить ИИ</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onSwitchTab('training');
                          }}
                          className="flex items-center justify-center gap-1.5 py-2.5 px-2.5 rounded-[12px] bg-[#0F1F40] hover:bg-[#172E5C] text-white text-[12px] font-bold"
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>В тренировку</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {sheet.type === 'add-story' && (
                <AddStoryForm
                  onSubmit={(payload) => {
                    onAddNewStory(payload);
                    onClose();
                  }}
                />
              )}

              {sheet.type === 'memory-index' && (() => {
                const studiedDecades = decades.filter((d) => d.status !== 'gap').length;
                const metrics = [
                  {
                    label: 'Семейные и проектные истории',
                    value: `${stories.length} шт.`,
                    pct: Math.min(100, stories.length * 34 + 14),
                  },
                  {
                    label: 'Хронологическая матрица XX века',
                    value: `${studiedDecades}/10 эпох`,
                    pct: studiedDecades * 10,
                  },
                  {
                    label: 'Мини-квиз «Событие — Личность — Дата»',
                    value: `${correctQuizCount}/3 верно`,
                    pct: Math.round((correctQuizCount / 3) * 100),
                  },
                  {
                    label: 'Заметки по Октябрьскому району',
                    value: `${savedFactIds.length} фактов`,
                    pct: Math.min(100, Math.round((savedFactIds.length / 3) * 100)),
                  },
                ];
                return (
                  <div className="space-y-4">
                    <div className="text-center space-y-1 pt-1">
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#1E5EFF]">
                        Максим · 9 класс, МБОУ СОШ № 202
                      </span>
                      <h2 className="text-[17px] font-extrabold text-[#0F1F40]">
                        Индекс исторической памяти
                      </h2>
                      <div className="font-mono text-[42px] font-semibold leading-none text-[#0F1F40] pt-1 tabular-nums">
                        {Math.min(100, memoryIndex)}
                        <span className="text-[20px] text-[#7D8CA8]">/100</span>
                      </div>
                      <p className="text-[12px] font-medium text-[#5A6B8B]">
                        Уровень: <strong className="text-[#0F1F40]">Исследователь архивов</strong>
                      </p>
                    </div>

                    <div className="space-y-3 rounded-[18px] bg-[#F5F8FD] border border-[#E2E9F5] p-3.5">
                      {metrics.map((m) => (
                        <div key={m.label} className="space-y-1">
                          <div className="flex items-center justify-between text-[12px]">
                            <span className="font-bold text-[#1D3054]">{m.label}</span>
                            <span className="font-mono text-[11px] font-semibold text-[#1E5EFF] tabular-nums">
                              {m.value}
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-[#E1E8F5] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#0F1F40] transition-all duration-500"
                              style={{ width: `${m.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={onClose}
                        className="w-full py-3 rounded-[14px] bg-[#0F1F40] text-white text-[13px] font-bold"
                      >
                        Продолжить изучение
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onResetDemo();
                          onClose();
                        }}
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-[12px] bg-[#F2F5FB] hover:bg-[#E5ECF7] text-[#556687] text-[12px] font-bold"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Сбросить прогресс прототипа до 78/100</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {sheet.type === 'timeline' && (() => {
                const isSaved = sheet.messageId
                  ? savedTimelineMessageIds.includes(sheet.messageId)
                  : false;
                return (
                  <div className="space-y-3.5">
                    <div>
                      <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#1E5EFF]">
                        Синхронная лента времени
                      </span>
                      <h2 className="text-[17px] font-extrabold text-[#0F1F40] leading-snug mt-0.5">
                        {sheet.title}
                      </h2>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[10px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B] text-[10.5px] font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Верифицировано по учебнику и ГАНО | RAG
                    </div>

                    <div className="relative pl-5 space-y-3 before:content-[''] before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#C6D8FF]">
                      {sheet.nodes.map((node) => (
                        <div
                          key={node.id}
                          className="relative rounded-[15px] bg-[#F6F8FC] border border-[#DFE7F5] p-3 space-y-1"
                        >
                          <span
                            className={`absolute -left-[19px] top-3.5 w-[12px] h-[12px] rounded-full ring-3 ring-white ${
                              node.highlight ? 'bg-[#1E5EFF]' : 'bg-[#0F1F40]'
                            }`}
                          />
                          <div className="font-mono text-[11px] font-semibold text-[#1E5EFF]">
                            {node.date}
                          </div>
                          <div className="text-[13px] font-extrabold text-[#0F1F40] leading-snug">
                            Семья и завод: {node.familyLabel}
                          </div>
                          <div className="text-[11.5px] font-bold text-[#1D439B]">
                            История РФ: {node.russiaLabel}
                          </div>
                          <p className="text-[12px] font-medium text-[#3A4D6F] leading-[1.42] pt-0.5">
                            {node.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    {sheet.messageId && (
                      <button
                        type="button"
                        disabled={isSaved}
                        onClick={() => onSaveTimeline(sheet.messageId!)}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-[14px] text-[13px] font-bold ${
                          isSaved
                            ? 'bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B]'
                            : 'bg-[#1E5EFF] hover:bg-[#1649D6] text-white'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-4 h-4" />
                            <span>Сохранено в личном архиве</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-4 h-4" />
                            <span>Сохранить таймлайн (+2 к индексу)</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                );
              })()}

              {sheet.type === 'decade' && (() => {
                const cell = decades.find((d) => d.decade === sheet.decade);
                if (!cell) return null;
                return (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between pr-8">
                      <div>
                        <span className="font-mono text-[11px] font-semibold text-[#1E5EFF]">
                          {cell.range} гг.
                        </span>
                        <h2 className="text-[20px] font-extrabold text-[#0F1F40] leading-tight">
                          {cell.decade} · {cell.shortTag}
                        </h2>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="rounded-[14px] bg-[#0F1F40] text-white p-3 space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.06em] text-[#9BB7FF]">
                          <span>В истории России</span>
                          <span className="font-mono">{cell.russiaYear}</span>
                        </div>
                        <p className="text-[12.5px] font-semibold leading-snug">
                          {cell.russiaEvent}
                        </p>
                      </div>

                      <div className="rounded-[14px] bg-[#EEF3FF] border border-[#D4E2FF] p-3 space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#1E5EFF]">
                          В Новосибирске и крае
                        </div>
                        <p className="text-[12.5px] font-semibold text-[#132959] leading-snug">
                          {cell.regionEvent}
                        </p>
                      </div>

                      <div className="rounded-[14px] bg-[#F7F9FD] border border-[#E3E9F4] p-3 space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#5B6D90]">
                          Связь с моей семьёй
                        </div>
                        <p className="text-[12.5px] font-medium text-[#2A3C5E] leading-snug">
                          {cell.familyLink}
                        </p>
                      </div>

                      <div className="rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-2 text-[11.5px] font-semibold text-[#0B7A4B]">
                        Совет для ОГЭ/ЕГЭ: {cell.examHint}
                      </div>
                    </div>

                    <div className="space-y-2 pt-1">
                      {cell.status === 'gap' ? (
                        <button
                          type="button"
                          onClick={() => {
                            onMarkDecadeStudied(cell.decade);
                            onClose();
                          }}
                          className="w-full flex items-center justify-center gap-2 py-3 rounded-[14px] bg-[#1E5EFF] hover:bg-[#1649D6] text-white text-[13px] font-bold"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Отметить десятилетие повторенным (+1)</span>
                        </button>
                      ) : (
                        <div className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-[12px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B] text-[12.5px] font-bold">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>
                            {cell.status === 'family'
                              ? 'Связано с семейным архивом'
                              : 'Десятилетие изучено'}
                          </span>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onAskAi(`Что происходило в Новосибирске в ${cell.decade}?`);
                        }}
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-[12px] bg-[#F2F5FB] hover:bg-[#E5ECF7] text-[#0F1F40] text-[12px] font-bold"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#1E5EFF]" />
                        <span>Узнать больше у ИИ-Архивариуса</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {sheet.type === 'fact' && (() => {
                const fact = DISTRICT_FACTS.find((f) => f.id === sheet.factId);
                if (!fact) return null;
                const isSaved = savedFactIds.includes(fact.id);
                return (
                  <div className="space-y-3.5">
                    {fact.image && (
                      <div className="h-[138px] rounded-[16px] overflow-hidden bg-[#0F1F40]">
                        <img
                          src={fact.image}
                          alt={fact.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EEF3FF] text-[#17398A] text-[10.5px] font-bold">
                        {fact.category}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#1E5EFF]">
                        {fact.year}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B6B8A]">
                        <MapPin className="w-3 h-3" />
                        {fact.street}
                      </span>
                    </div>

                    <h2 className="text-[17px] font-extrabold text-[#0F1F40] leading-snug">
                      {fact.title}
                    </h2>

                    <p className="text-[13px] font-medium text-[#2A3C5E] leading-[1.5]">
                      {fact.fullText}
                    </p>

                    <div className="rounded-[13px] bg-[#F5F8FD] border border-[#E1E8F4] p-3 space-y-1.5 text-[11.5px]">
                      <div className="flex items-start gap-1.5 text-[#17398A] font-semibold">
                        <Link2 className="w-3.5 h-3.5 text-[#1E5EFF] shrink-0 mt-0.5" />
                        <span>{fact.textbookLink}</span>
                      </div>
                      <div className="flex items-start gap-1.5 text-[#0B7A4B] font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{fact.archiveSource}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onToggleSaveFact(fact.id)}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-3 rounded-[13px] text-[12.5px] font-bold ${
                          isSaved
                            ? 'bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B]'
                            : 'bg-[#1E5EFF] hover:bg-[#1649D6] text-white'
                        }`}
                      >
                        {isSaved ? (
                          <>
                            <BookmarkCheck className="w-4 h-4" />
                            <span>Сохранено</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-4 h-4" />
                            <span>В заметки (+1)</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onAskAi(`Расскажи про Октябрьский район: ${fact.title}`);
                        }}
                        className="py-3 px-3.5 rounded-[13px] bg-[#0F1F40] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>К ИИ</span>
                      </button>
                    </div>
                  </div>
                );
              })()}

              {sheet.type === 'alumni' && (() => {
                const person = ALUMNI_PROFILES.find((a) => a.id === sheet.alumniId);
                if (!person) return null;
                const alreadyAdded = stories.some((s) => s.person === person.name);
                return (
                  <div className="space-y-3.5">
                    <div className="flex items-center gap-3 pt-1">
                      <div className="flex items-center justify-center w-14 h-14 rounded-[18px] bg-gradient-to-br from-[#1E5EFF] to-[#0F1F40] text-white text-[17px] font-extrabold shrink-0">
                        {person.initials}
                      </div>
                      <div className="min-w-0 pr-6">
                        <span className="text-[10.5px] font-bold text-[#1E5EFF]">
                          {person.badgeText} · {person.years}
                        </span>
                        <h2 className="text-[16.5px] font-extrabold text-[#0F1F40] leading-tight mt-0.5">
                          {person.name}
                        </h2>
                        <p className="text-[11.5px] font-medium text-[#5B6B8A] mt-0.5">
                          {person.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-[13px] font-medium text-[#2A3C5E] leading-[1.5]">
                      {person.fullBio}
                    </p>

                    <div className="flex items-start gap-2 p-3 rounded-[13px] bg-[#EEF3FF] border border-[#D4E2FF] text-[12px] font-semibold text-[#17398A]">
                      <BookOpen className="w-4 h-4 text-[#1E5EFF] shrink-0 mt-0.5" />
                      <span>{person.connectionToHistory}</span>
                    </div>

                    <button
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => {
                        onAdoptAlumniProject(person);
                        onClose();
                      }}
                      className={`w-full flex items-center justify-center gap-2 py-3 rounded-[14px] text-[13px] font-bold transition-colors ${
                        alreadyAdded
                          ? 'bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B]'
                          : 'bg-[#1E5EFF] hover:bg-[#1649D6] text-white'
                      }`}
                    >
                      {alreadyAdded ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Уже в ленте «Главная»</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Взять для проекта на Главную (+3)</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })()}

              {sheet.type === 'badge' && (() => {
                const badge = badges.find((b) => b.id === sheet.badgeId);
                if (!badge) return null;
                const Icon = BADGE_ICON[badge.id];
                const pct = Math.min(100, Math.round((badge.current / badge.target) * 100));
                return (
                  <div className="space-y-4 text-center pt-2">
                    <div
                      className={`mx-auto flex items-center justify-center w-16 h-16 rounded-[22px] ${
                        badge.unlocked
                          ? 'bg-gradient-to-br from-[#1E5EFF] to-[#0F1F40] text-white shadow-[0_12px_24px_-10px_rgba(30,94,255,0.65)]'
                          : 'bg-[#E9EEF7] text-[#7A8AA8]'
                      }`}
                    >
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          badge.unlocked
                            ? 'bg-[#ECFDF5] text-[#0B7A4B]'
                            : 'bg-[#F1F5FB] text-[#5B6B8A]'
                        }`}
                      >
                        {badge.unlocked
                          ? `Открыт${badge.unlockedAt ? ` · ${badge.unlockedAt}` : ''}`
                          : `Прогресс: ${badge.current} из ${badge.target}`}
                      </span>
                      <h2 className="text-[19px] font-extrabold text-[#0F1F40]">
                        {badge.title}
                      </h2>
                      <p className="text-[12.5px] font-medium text-[#4E6184] leading-[1.45] px-2">
                        {badge.description}
                      </p>
                    </div>

                    <div className="px-4 space-y-1.5">
                      <div className="h-2.5 w-full rounded-full bg-[#E8EDF6] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1E5EFF] transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] font-semibold text-[#667694] tabular-nums">
                        <span>{badge.subtitle}</span>
                        <span>{pct}%</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSwitchTab(badge.actionTab);
                      }}
                      className="w-full flex items-center justify-center gap-1.5 py-3 rounded-[14px] bg-[#0F1F40] hover:bg-[#172E5C] text-white text-[13px] font-bold"
                    >
                      <span>{badge.unlocked ? 'Перейти к разделу' : badge.actionLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                );
              })()}

              {sheet.type === 'notifications' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pr-9">
                    <h2 className="text-[17px] font-extrabold text-[#0F1F40]">
                      Уведомления
                    </h2>
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-[11.5px] font-bold text-[#1E5EFF]"
                    >
                      Прочитать все
                    </button>
                  </div>

                  <div className="space-y-2">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          if (n.storyId) {
                            onOpenStory(n.storyId);
                          } else if (n.actionTab) {
                            onClose();
                            onSwitchTab(n.actionTab);
                          } else {
                            onClose();
                          }
                        }}
                        className={`w-full text-left rounded-[15px] p-3 border transition-colors ${
                          n.unread
                            ? 'bg-[#F2F6FF] border-[#CFE0FF]'
                            : 'bg-white border-[#E4EAF4]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[12.5px] font-extrabold text-[#0F1F40] flex items-center gap-1.5">
                            {n.unread && (
                              <span className="w-2 h-2 rounded-full bg-[#1E5EFF] shrink-0" />
                            )}
                            {n.title}
                          </span>
                          <span className="text-[10px] font-semibold text-[#7A8AA8] shrink-0">
                            {n.time}
                          </span>
                        </div>
                        <p className="text-[11.5px] font-medium text-[#4D5F82] leading-[1.38] mt-1">
                          {n.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface AddStoryFormProps {
  onSubmit: (payload: {
    person: string;
    year: string;
    location: string;
    era: 'ww2' | 'ussr';
    note: string;
  }) => void;
}

const AddStoryForm: React.FC<AddStoryFormProps> = ({ onSubmit }) => {
  const [person, setPerson] = useState('');
  const [year, setYear] = useState('');
  const [location, setLocation] = useState('');
  const [era, setEra] = useState<'ww2' | 'ussr'>('ww2');
  const [note, setNote] = useState('');
  const [syncing, setSyncing] = useState(false);

  const canSubmit = person.trim().length > 1 && year.trim().length >= 4 && note.trim().length > 4;

  const handleApplyPreset = (preset: (typeof STORY_PRESETS)[number]) => {
    setPerson(preset.person);
    setYear(preset.year);
    setLocation(preset.location);
    setEra(preset.era);
    setNote(preset.note);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || syncing) return;
    setSyncing(true);
    window.setTimeout(() => {
      onSubmit({
        person: person.trim(),
        year: year.trim().endsWith('г.') ? year.trim() : `${year.trim()} г.`,
        location: location.trim() || 'Новосибирск',
        era,
        note: note.trim(),
      });
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <span className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#1E5EFF]">
          Новый семейный факт
        </span>
        <h2 className="text-[17px] font-extrabold text-[#0F1F40] leading-tight mt-0.5">
          Добавить семейную историю
        </h2>
        <p className="text-[11.5px] font-medium text-[#5B6B8A] mt-0.5">
          ИИ-Архивариус автоматически найдёт связь с параграфом единого учебника.
        </p>
      </div>

      {/* One-tap presets for quick interactive testing */}
      <div className="space-y-1">
        <div className="text-[10.5px] font-bold text-[#667694]">Быстро заполнить пример:</div>
        <div className="flex flex-wrap gap-1.5">
          {STORY_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleApplyPreset(preset)}
              className="px-2.5 py-1 rounded-full bg-[#EEF3FF] hover:bg-[#DCE7FF] text-[#17398A] text-[11px] font-bold transition-colors"
            >
              + {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <div>
          <label className="block text-[11.5px] font-bold text-[#1E3052] mb-1">
            О ком история?
          </label>
          <input
            type="text"
            value={person}
            onChange={(e) => setPerson(e.target.value)}
            placeholder="Например, Дедушка Алексей Николаевич"
            className="w-full h-10 px-3 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3F0] text-[12.5px] font-medium text-[#0F1F40] focus:outline-none focus:border-[#1E5EFF] focus:bg-white"
          />
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-2">
            <label className="block text-[11.5px] font-bold text-[#1E3052] mb-1">Год</label>
            <input
              type="text"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="1943"
              className="w-full h-10 px-3 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3F0] font-mono text-[12.5px] font-medium text-[#0F1F40] focus:outline-none focus:border-[#1E5EFF] focus:bg-white"
            />
          </div>
          <div className="col-span-3">
            <label className="block text-[11.5px] font-bold text-[#1E3052] mb-1">Эпоха</label>
            <div className="grid grid-cols-2 h-10 p-1 rounded-[12px] bg-[#EEF2F9]">
              <button
                type="button"
                onClick={() => setEra('ww2')}
                className={`rounded-[8px] text-[11px] font-bold transition-colors ${
                  era === 'ww2' ? 'bg-white text-[#0F1F40] shadow-xs' : 'text-[#647491]'
                }`}
              >
                1941–45
              </button>
              <button
                type="button"
                onClick={() => setEra('ussr')}
                className={`rounded-[8px] text-[11px] font-bold transition-colors ${
                  era === 'ussr' ? 'bg-white text-[#0F1F40] shadow-xs' : 'text-[#647491]'
                }`}
              >
                СССР
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[11.5px] font-bold text-[#1E3052] mb-1">
            Город / предприятие / улица
          </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Новосибирск, Академгородок"
            className="w-full h-10 px-3 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3F0] text-[12.5px] font-medium text-[#0F1F40] focus:outline-none focus:border-[#1E5EFF] focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-[11.5px] font-bold text-[#1E3052] mb-1">
            Короткий рассказ семьи
          </label>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Что рассказывали бабушка или родители?"
            className="w-full p-3 rounded-[12px] bg-[#F5F7FB] border border-[#DCE3F0] text-[12.5px] font-medium text-[#0F1F40] resize-none focus:outline-none focus:border-[#1E5EFF] focus:bg-white leading-snug"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={!canSubmit || syncing}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-[14px] bg-[#1E5EFF] hover:bg-[#1649D6] disabled:bg-[#BBD0FB] text-white text-[13px] font-bold transition-colors"
      >
        {syncing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Сверяю с учебником и ГАНО…</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Синхронизировать с историей (+4)</span>
          </>
        )}
      </button>
    </form>
  );
};
