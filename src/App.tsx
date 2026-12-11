import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Home,
  Sparkles,
  GraduationCap,
  Landmark,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomNav } from './components/BottomNav';
import { HomeTab } from './components/tabs/HomeTab';
import { AiArchivistTab } from './components/tabs/AiArchivistTab';
import { TrainingTab } from './components/tabs/TrainingTab';
import { RegionSchoolTab } from './components/tabs/RegionSchoolTab';
import { AppSheets } from './components/sheets/AppSheets';
import {
  INITIAL_CHAT_MESSAGES,
  INITIAL_DECADES,
  INITIAL_NOTIFICATIONS,
  INITIAL_STORIES,
  MEDIA,
  QUIZ_QUESTIONS,
  buildAiReply,
  matchTopicForNewStory,
} from './data/mockData';
import type {
  ActiveSheet,
  AlumniProfile,
  BadgeItem,
  ChatMessage,
  DecadeCell,
  FamilyStory,
  NotificationItem,
  TabId,
  ToastMessage,
} from './types';

function getTimeString() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

const DESKTOP_NAV: { id: TabId; title: string; hint: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', title: 'Главная', hint: 'Индекс памяти и синхронизация историй', icon: Home },
  { id: 'ai', title: 'ИИ-Архивариус', hint: 'RAG-чат с генерацией таймлайна', icon: Sparkles },
  { id: 'training', title: 'Тренировка', hint: 'Мини-квиз (3 вопроса) и матрица XX в.', icon: GraduationCap },
  { id: 'region', title: 'Край и Школа', hint: 'МБОУ СОШ № 202, Октябрьский район и бейджи', icon: Landmark },
];

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [memoryIndex, setMemoryIndex] = useState<number>(78);
  const [stories, setStories] = useState<FamilyStory[]>(INITIAL_STORIES);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [generatingTimelineForId, setGeneratingTimelineForId] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [rewardedQuizIds, setRewardedQuizIds] = useState<string[]>([]);
  const [decades, setDecades] = useState<DecadeCell[]>(INITIAL_DECADES);
  const [savedFactIds, setSavedFactIds] = useState<string[]>(['fact-zakamenka']);
  const [joinedMuseum, setJoinedMuseum] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const aiTimerRef = useRef<number | null>(null);
  const timelineTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
      if (timelineTimerRef.current) window.clearTimeout(timelineTimerRef.current);
    };
  }, []);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'cobalt') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  };

  const bumpIndex = (delta: number) => {
    setMemoryIndex((prev) => Math.min(100, prev + delta));
  };

  const correctQuizCount = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => quizAnswers[q.id] === q.correctId).length,
    [quizAnswers],
  );

  const studiedDecadesCount = useMemo(
    () => decades.filter((d) => d.status !== 'gap').length,
    [decades],
  );

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications],
  );

  const savedTimelineMessageIds = useMemo(
    () => messages.filter((m) => m.timelineSaved).map((m) => m.id),
    [messages],
  );

  const badges: BadgeItem[] = useMemo(() => {
    const chronoUnlocked = correctQuizCount >= 3 || studiedDecadesCount >= 9;
    const chronoCurrent = chronoUnlocked ? 3 : Math.max(correctQuizCount, studiedDecadesCount >= 8 ? 2 : 0);
    const explorerCount = savedFactIds.length + (joinedMuseum ? 1 : 0);
    const explorerUnlocked = explorerCount >= 3;

    return [
      {
        id: 'keeper',
        title: 'Хранитель рода',
        subtitle: 'Добавлены и проверены семейные истории',
        description:
          'Присуждается за сохранение и синхронизацию с единым учебником первой семейной истории («Прадед Иван Петрович, 1942 г., завод им. Чкалова»).',
        current: stories.length,
        target: 1,
        unlocked: true,
        unlockedAt: 'Получен',
        actionTab: 'home',
        actionLabel: 'Добавить ещё историю',
      },
      {
        id: 'chronologist',
        title: 'Знаток хронологии',
        subtitle: 'Точные связки «Событие — Личность — Дата»',
        description:
          'Ответь верно на все 3 вопроса мини-квиза на вкладке «Тренировка» или закрой пробелы в 9 из 10 десятилетий Хронологической матрицы XX века.',
        current: Math.min(3, chronoCurrent),
        target: 3,
        unlocked: chronoUnlocked,
        unlockedAt: chronoUnlocked ? 'Сегодня' : undefined,
        actionTab: 'training',
        actionLabel: 'Пройти мини-квиз',
      },
      {
        id: 'explorer',
        title: 'Краевед',
        subtitle: 'Октябрьский район и МБОУ СОШ № 202',
        description:
          'Изучай историю своего района: сохрани в заметки 3 исторических факта об Октябрьском районе Новосибирска или вступи в школьный музей.',
        current: Math.min(3, explorerCount),
        target: 3,
        unlocked: explorerUnlocked,
        unlockedAt: explorerUnlocked ? 'Сегодня' : undefined,
        actionTab: 'region',
        actionLabel: 'Сохранить факты района',
      },
    ];
  }, [stories.length, correctQuizCount, studiedDecadesCount, savedFactIds.length, joinedMuseum]);

  const handleMarkStoryStudied = (storyId: string) => {
    setStories((prev) =>
      prev.map((story) => (story.id === storyId ? { ...story, studied: true } : story)),
    );
    bumpIndex(2);
    showToast('Разбор изучен · +2 к индексу памяти', 'emerald');
  };

  const handleAddNewStory = (payload: {
    person: string;
    year: string;
    location: string;
    era: 'ww2' | 'ussr';
    note: string;
  }) => {
    const matched = matchTopicForNewStory(payload.year, payload.location, payload.note, payload.era);
    const newStory: FamilyStory = {
      id: `story-${Date.now()}`,
      title: `${payload.person}, ${payload.year}, ${payload.location}`,
      person: payload.person,
      year: payload.year,
      location: payload.location,
      era: payload.era,
      topicBadge: matched.topicBadge,
      textbookRef: matched.textbookRef,
      archiveCode: matched.archiveCode,
      image: matched.image,
      summary: payload.note,
      familyQuote: `«${payload.note}»`,
      russiaContext: matched.russiaContext,
      keyTerms: [
        {
          term: 'Историческая память',
          definition:
            'Передача семейных свидетельств, архивных документов и регионального опыта из поколения в поколение.',
        },
      ],
      timeline: [
        {
          id: `nt-${Date.now()}`,
          date: payload.year,
          familyLabel: `${payload.person} — ${payload.location}`,
          russiaLabel: matched.topicBadge.replace('Связано с темой: ', ''),
          detail: payload.note,
          highlight: true,
        },
      ],
      sources: [
        `${matched.textbookRef} (автоматическая привязка RAG)`,
        'Семейный рассказ ученика МБОУ СОШ № 202',
      ],
      studied: false,
      isNew: true,
    };

    setStories((prev) => [newStory, ...prev]);
    bumpIndex(4);
    showToast('История синхронизирована · +4 к индексу', 'emerald');
  };

  const handleAdoptAlumniProject = (alumni: AlumniProfile) => {
    const exists = stories.some((s) => s.person === alumni.name);
    if (exists) return;

    const projectStory: FamilyStory = {
      id: `story-proj-${alumni.id}`,
      title: `Проект: ${alumni.name} (${alumni.years})`,
      person: alumni.name,
      year: alumni.years,
      location: 'Октябрьский район, Новосибирск',
      era: alumni.id === 'alum-pokryshkin' ? 'ww2' : 'ussr',
      topicBadge: `Связано с темой: ${alumni.connectionToHistory}`,
      textbookRef: 'Модуль «Край и Школа» · МБОУ СОШ № 202',
      archiveCode: 'Музей СОШ № 202 · Проект',
      image: alumni.id === 'alum-pokryshkin' ? MEDIA.chkalov : MEDIA.schoolMuseum,
      summary: alumni.shortBio,
      familyQuote: `Исследовательский выбор из архива МБОУ СОШ № 202: «${alumni.role}».`,
      russiaContext: alumni.fullBio,
      keyTerms: [],
      timeline: [],
      sources: [alumni.connectionToHistory, 'Экспозиция школьного музея МБОУ СОШ № 202'],
      studied: false,
      isNew: true,
    };

    setStories((prev) => [projectStory, ...prev]);
    bumpIndex(3);
    setActiveTab('home');
    showToast('Герой добавлен на Главную · +3 к индексу', 'emerald');
  };

  const handleSendChatMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const time = getTimeString();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      time,
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsAiTyping(true);

    if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
    aiTimerRef.current = window.setTimeout(() => {
      const reply = buildAiReply(trimmed, getTimeString());
      setMessages((prev) => [...prev, reply]);
      setIsAiTyping(false);
    }, 680);
  };

  const handleAskAiAndNavigate = (prompt: string) => {
    setActiveTab('ai');
    window.setTimeout(() => {
      handleSendChatMessage(prompt);
    }, 140);
  };

  const handleGenerateTimeline = (messageId: string) => {
    if (generatingTimelineForId) return;
    setGeneratingTimelineForId(messageId);
    if (timelineTimerRef.current) window.clearTimeout(timelineTimerRef.current);
    timelineTimerRef.current = window.setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === messageId ? { ...m, timelineGenerated: true } : m)),
      );
      setGeneratingTimelineForId(null);
      showToast('Таймлайн 1941–1943 сгенерирован', 'cobalt');
    }, 720);
  };

  const handleSaveTimeline = (messageId: string) => {
    const target = messages.find((m) => m.id === messageId);
    if (!target || target.timelineSaved) return;
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, timelineSaved: true } : m)),
    );
    bumpIndex(2);
    showToast('Таймлайн сохранён · +2 к индексу', 'emerald');
  };

  const handleResetChat = () => {
    if (aiTimerRef.current) window.clearTimeout(aiTimerRef.current);
    if (timelineTimerRef.current) window.clearTimeout(timelineTimerRef.current);
    setIsAiTyping(false);
    setGeneratingTimelineForId(null);
    setMessages(INITIAL_CHAT_MESSAGES);
    showToast('Диалог сброшен к примеру 1942 года', 'navy');
  };

  const handleAnswerQuestion = (questionId: string, optionId: string, isCorrect: boolean) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    if (isCorrect && !rewardedQuizIds.includes(questionId)) {
      const nextCorrect = QUIZ_QUESTIONS.filter(
        (q) => (q.id === questionId ? true : quizAnswers[q.id] === q.correctId),
      ).length;
      setRewardedQuizIds((prev) => [...prev, questionId]);
      bumpIndex(3);
      if (nextCorrect === 3) {
        showToast('Бейдж «Знаток хронологии» открыт! +3', 'emerald');
      } else {
        showToast('Верный ответ · +3 к индексу памяти', 'emerald');
      }
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    showToast('Мини-квиз запущен заново', 'navy');
  };

  const handleMarkDecadeStudied = (decade: string) => {
    const target = decades.find((d) => d.decade === decade);
    if (!target || target.status !== 'gap') return;
    setDecades((prev) =>
      prev.map((d) =>
        d.decade === decade
          ? { ...d, status: 'studied', hasRussia: true, hasRegion: true }
          : d,
      ),
    );
    bumpIndex(1);
    showToast(`${decade} изучены · +1 к индексу памяти`, 'emerald');
  };

  const handleToggleSaveFact = (factId: string) => {
    const exists = savedFactIds.includes(factId);
    if (exists) {
      setSavedFactIds((prev) => prev.filter((id) => id !== factId));
      showToast('Факт убран из заметок', 'navy');
    } else {
      const nextTotal = savedFactIds.length + 1 + (joinedMuseum ? 1 : 0);
      setSavedFactIds((prev) => [...prev, factId]);
      bumpIndex(1);
      if (nextTotal === 3) {
        showToast('Бейдж «Краевед» разблокирован! +1', 'emerald');
      } else {
        showToast('Сохранено в заметки · +1 к индексу', 'emerald');
      }
    }
  };

  const handleToggleJoinMuseum = () => {
    if (joinedMuseum) {
      setJoinedMuseum(false);
      showToast('Вы вышли из кружка музея', 'navy');
    } else {
      const nextTotal = savedFactIds.length + 1;
      setJoinedMuseum(true);
      bumpIndex(1);
      if (nextTotal === 3) {
        showToast('Бейдж «Краевед» разблокирован! +1', 'emerald');
      } else {
        showToast('Добро пожаловать в музей СОШ № 202! +1', 'emerald');
      }
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleResetDemo = () => {
    setMemoryIndex(78);
    setStories(INITIAL_STORIES);
    setMessages(INITIAL_CHAT_MESSAGES);
    setIsAiTyping(false);
    setGeneratingTimelineForId(null);
    setQuizAnswers({});
    setRewardedQuizIds([]);
    setDecades(INITIAL_DECADES);
    setSavedFactIds(['fact-zakamenka']);
    setJoinedMuseum(false);
    setNotifications(INITIAL_NOTIFICATIONS);
    setActiveTab('home');
    showToast('Прототип сброшен до 78/100', 'navy');
  };

  return (
    <main className="min-h-[100dvh] w-full studio-bg flex items-center justify-center sm:p-4 lg:p-6">
      <div className="w-full max-w-[980px] flex items-center justify-center lg:gap-14">
        {/* Clean minimal desktop prototype sidebar */}
        <aside className="hidden lg:flex flex-col w-[320px] shrink-0 space-y-6 select-none">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2.5">
              <div className="flex items-center justify-center w-10 h-10 rounded-[13px] bg-gradient-to-br from-[#1E5EFF] to-[#0F1F40] text-white font-extrabold text-[15px] tracking-tight shadow-[0_8px_20px_-8px_rgba(30,94,255,0.65)]">
                НА
              </div>
              <div>
                <div className="text-[20px] font-extrabold tracking-[-0.03em] text-[#0F1F40] leading-none">
                  НейроАрхив
                </div>
                <div className="text-[11px] font-semibold text-[#5E6F8E] mt-1">
                  Интерактивный прототип · EdTech
                </div>
              </div>
            </div>

            <p className="text-[13.5px] font-medium text-[#3F5174] leading-[1.5] pt-1">
              Образовательный ИИ-навигатор для школьников по изучению истории России через историю
              своей семьи, школы и родного региона.
            </p>
          </div>

          {/* Synchronized screen switcher */}
          <div className="space-y-1.5">
            <div className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#6B7B99] px-1">
              Экраны приложения
            </div>
            {DESKTOP_NAV.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSheet(null);
                    setActiveTab(item.id);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[16px] text-left transition-all ${
                    active
                      ? 'bg-white border border-[#CEDDFF] shadow-[0_6px_18px_-10px_rgba(30,94,255,0.38)]'
                      : 'bg-white/50 border border-transparent hover:bg-white/85'
                  }`}
                >
                  <span
                    className={`flex items-center justify-center w-9 h-9 rounded-[11px] shrink-0 transition-colors ${
                      active
                        ? 'bg-[#1E5EFF] text-white'
                        : 'bg-[#E8EEF8] text-[#566787]'
                    }`}
                  >
                    <Icon className="w-[17px] h-[17px]" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-[13.5px] font-extrabold leading-tight ${
                        active ? 'text-[#0F1F40]' : 'text-[#3B4D70]'
                      }`}
                    >
                      {item.title}
                    </div>
                    <div className="text-[11.5px] font-medium text-[#647595] truncate mt-0.5">
                      {item.hint}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compact live state footer */}
          <div className="rounded-[18px] bg-white/80 backdrop-blur-sm border border-[#DDE5F2] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0B7A4B]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Верификация RAG активна
              </span>
              <span className="font-mono text-[12px] font-semibold text-[#0F1F40] tabular-nums">
                {memoryIndex}/100
              </span>
            </div>
            <p className="text-[11.5px] font-medium text-[#5A6B8B] leading-[1.4]">
              Все карточки, кнопки, формы, чат, квиз и шторки работают внутри экрана смартфона.
            </p>
            {memoryIndex !== 78 && (
              <button
                type="button"
                onClick={handleResetDemo}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#1E5EFF] hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                Сбросить прогресс до 78/100
              </button>
            )}
          </div>
        </aside>

        {/* Central clickable smartphone prototype */}
        <PhoneFrame
          toast={toast}
          bottomNav={
            <BottomNav
              activeTab={activeTab}
              onChange={(tab) => {
                setActiveSheet(null);
                setActiveTab(tab);
              }}
              hasQuizPending={Object.keys(quizAnswers).length < QUIZ_QUESTIONS.length}
            />
          }
          overlay={
            <AppSheets
              sheet={activeSheet}
              stories={stories}
              decades={decades}
              badges={badges}
              notifications={notifications}
              savedFactIds={savedFactIds}
              savedTimelineMessageIds={savedTimelineMessageIds}
              memoryIndex={memoryIndex}
              correctQuizCount={correctQuizCount}
              onClose={() => setActiveSheet(null)}
              onMarkStoryStudied={handleMarkStoryStudied}
              onAddNewStory={handleAddNewStory}
              onAdoptAlumniProject={handleAdoptAlumniProject}
              onMarkDecadeStudied={handleMarkDecadeStudied}
              onToggleSaveFact={handleToggleSaveFact}
              onSaveTimeline={handleSaveTimeline}
              onAskAi={handleAskAiAndNavigate}
              onSwitchTab={setActiveTab}
              onOpenStory={(storyId) => {
                setActiveTab('home');
                setActiveSheet({ type: 'story', storyId });
              }}
              onMarkAllRead={handleMarkAllRead}
              onResetDemo={handleResetDemo}
            />
          }
        >
          <AnimatePresence mode="wait" initial={false}>
            {activeTab === 'home' && (
              <motion.div
                key="tab-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex-1 min-h-0 flex flex-col"
              >
                <HomeTab
                  stories={stories}
                  memoryIndex={memoryIndex}
                  unreadNotifications={unreadNotifications}
                  studiedDecadesCount={studiedDecadesCount}
                  onAddStory={() => setActiveSheet({ type: 'add-story' })}
                  onOpenStory={(storyId) => setActiveSheet({ type: 'story', storyId })}
                  onOpenMemoryIndex={() => setActiveSheet({ type: 'memory-index' })}
                  onOpenNotifications={() => setActiveSheet({ type: 'notifications' })}
                  onAskAiAboutStory={(story) =>
                    handleAskAiAndNavigate(
                      `Как история «${story.person} (${story.year})» связана с заданиями ОГЭ?`,
                    )
                  }
                  onSwitchTab={setActiveTab}
                />
              </motion.div>
            )}

            {activeTab === 'ai' && (
              <motion.div
                key="tab-ai"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex-1 min-h-0 flex flex-col"
              >
                <AiArchivistTab
                  messages={messages}
                  isTyping={isAiTyping}
                  generatingTimelineForId={generatingTimelineForId}
                  onSendMessage={handleSendChatMessage}
                  onGenerateTimeline={handleGenerateTimeline}
                  onSaveTimeline={handleSaveTimeline}
                  onExpandTimeline={(title, nodes, messageId) =>
                    setActiveSheet({ type: 'timeline', title, nodes, messageId })
                  }
                  onResetChat={handleResetChat}
                  onSwitchTab={setActiveTab}
                />
              </motion.div>
            )}

            {activeTab === 'training' && (
              <motion.div
                key="tab-training"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex-1 min-h-0 flex flex-col"
              >
                <TrainingTab
                  answers={quizAnswers}
                  decades={decades}
                  onAnswerQuestion={handleAnswerQuestion}
                  onResetQuiz={handleResetQuiz}
                  onSelectDecade={(decade) => setActiveSheet({ type: 'decade', decade })}
                  onSwitchTab={setActiveTab}
                />
              </motion.div>
            )}

            {activeTab === 'region' && (
              <motion.div
                key="tab-region"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex-1 min-h-0 flex flex-col"
              >
                <RegionSchoolTab
                  badges={badges}
                  savedFactIds={savedFactIds}
                  joinedMuseum={joinedMuseum}
                  onToggleJoinMuseum={handleToggleJoinMuseum}
                  onToggleSaveFact={handleToggleSaveFact}
                  onOpenFact={(factId) => setActiveSheet({ type: 'fact', factId })}
                  onOpenAlumni={(alumniId) => setActiveSheet({ type: 'alumni', alumniId })}
                  onOpenBadge={(badgeId) => setActiveSheet({ type: 'badge', badgeId })}
                  onAskAiAboutDistrict={() =>
                    handleAskAiAndNavigate('Что было в Октябрьском районе в 1941–1945?')
                  }
                />
              </motion.div>
            )}
          </AnimatePresence>
        </PhoneFrame>
      </div>
    </main>
  );
}

export default App;
