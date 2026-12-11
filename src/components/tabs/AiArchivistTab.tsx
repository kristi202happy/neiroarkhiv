import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  CalendarRange,
  Send,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Maximize2,
  BookmarkCheck,
  Bookmark,
  Mic,
  ArrowUpRight,
  Loader2,
  Check,
} from 'lucide-react';
import { CHAT_SUGGESTIONS } from '../../data/mockData';
import type { ChatMessage, TabId, TimelineNode } from '../../types';

interface AiArchivistTabProps {
  messages: ChatMessage[];
  isTyping: boolean;
  generatingTimelineForId: string | null;
  onSendMessage: (text: string) => void;
  onGenerateTimeline: (messageId: string) => void;
  onSaveTimeline: (messageId: string) => void;
  onExpandTimeline: (title: string, nodes: TimelineNode[], messageId: string) => void;
  onResetChat: () => void;
  onSwitchTab: (tab: TabId) => void;
}

export const AiArchivistTab: React.FC<AiArchivistTabProps> = ({
  messages,
  isTyping,
  generatingTimelineForId,
  onSendMessage,
  onGenerateTimeline,
  onSaveTimeline,
  onExpandTimeline,
  onResetChat,
  onSwitchTab,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});
  const [activeNodeByMsg, setActiveNodeByMsg] = useState<Record<string, string>>({});
  const [isListening, setIsListening] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isTyping, generatingTimelineForId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;
    onSendMessage(trimmed);
    setInputValue('');
  };

  const handleVoiceMock = () => {
    if (isListening || isTyping) return;
    setIsListening(true);
    window.setTimeout(() => {
      setIsListening(false);
      setInputValue('Прабабушка помогала в эвакогоспитале на улице Кирова');
      inputRef.current?.focus();
    }, 850);
  };

  const toggleSources = (msgId: string) => {
    setExpandedSources((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#F5F7FB]">
      {/* Header */}
      <header className="shrink-0 flex items-center justify-between px-4 pt-2 pb-2.5 bg-white border-b border-[#E3E9F4]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-[12px] bg-gradient-to-br from-[#1E5EFF] to-[#0F1F40] text-white shrink-0 shadow-sm">
            <Sparkles className="w-[17px] h-[17px]" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#10B981] ring-2 ring-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-[15px] font-extrabold leading-tight tracking-[-0.02em] text-[#0F1F40]">
              ИИ-Архивариус
            </h1>
            <p className="text-[11px] font-semibold text-[#0B7A4B] truncate mt-0.5">
              Онлайн · Учебник истории и ГАНО
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onResetChat}
          title="Сбросить диалог"
          aria-label="Сбросить диалог"
          className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F2F5FB] text-[#5B6B8A] hover:text-[#0F1F40] hover:bg-[#E6ECF8] transition-colors active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </header>

      {/* Scrollable conversation */}
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3.5 pt-3 pb-3 space-y-3">
        <div className="flex justify-center">
          <span className="px-2.5 py-0.5 rounded-full bg-[#E8EEF8] text-[#566787] text-[10.5px] font-semibold">
            Сегодня · Архивная сессия
          </span>
        </div>

        {messages.map((msg) => {
          if (msg.sender === 'user') {
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end"
              >
                <div className="max-w-[85%] rounded-[18px] rounded-br-[6px] bg-[#1E5EFF] text-white px-3.5 py-2.5 shadow-[0_6px_16px_-8px_rgba(30,94,255,0.65)]">
                  <p className="text-[13px] font-medium leading-[1.42]">{msg.text}</p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/75 tabular-nums">
                    <span>{msg.time}</span>
                    <Check className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>
            );
          }

          const sourcesOpen = Boolean(expandedSources[msg.id]);
          const isGenerating = generatingTimelineForId === msg.id;
          const activeNodeId = activeNodeByMsg[msg.id] ?? msg.timelineNodes?.[1]?.id ?? msg.timelineNodes?.[0]?.id;

          return (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="w-full max-w-[96%] rounded-[20px] rounded-bl-[6px] bg-white border border-[#E1E8F4] shadow-[0_3px_12px_-5px_rgba(15,31,64,0.08)] p-3 space-y-2.5">
                {/* Green RAG Verified pill */}
                {msg.ragVerified && (
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleSources(msg.id)}
                      className="w-full flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-[11px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B] text-left hover:bg-[#E1FAEE] transition-colors"
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0 stroke-[2.4]" />
                        <span className="text-[10.5px] font-bold leading-[1.25]">
                          Проверено по единому учебнику истории и госархиву | RAG
                        </span>
                      </span>
                      {msg.ragSources && msg.ragSources.length > 0 && (
                        sourcesOpen ? (
                          <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                        )
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {sourcesOpen && msg.ragSources && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-1.5 px-2.5 py-2 rounded-[10px] bg-[#F5FBF8] border border-[#D3F4E4] space-y-1 text-[10.5px] text-[#175B3E] leading-[1.35]">
                            {msg.ragSources.map((src, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="font-mono font-semibold text-[#0B7A4B]">
                                  [{i + 1}]
                                </span>
                                <span>{src}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* Structured historical sections */}
                {msg.sections && (
                  <div className="space-y-2">
                    {msg.sections.map((section, idx) => (
                      <div
                        key={idx}
                        className="pl-2.5 border-l-[2.5px] border-[#1E5EFF]/70"
                      >
                        <div className="text-[11.5px] font-extrabold text-[#0F1F40] leading-tight">
                          {section.label}
                        </div>
                        <p className="text-[12.5px] font-medium text-[#2A3B5C] leading-[1.42] mt-0.5">
                          {section.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {msg.quickFollowUp && (
                  <p className="text-[11.5px] font-medium text-[#5A6B8B] bg-[#F6F8FC] rounded-[10px] px-2.5 py-2 leading-[1.35]">
                    {msg.quickFollowUp}
                  </p>
                )}

                {/* Timeline generator CTA or embedded interactive timeline */}
                {msg.canGenerateTimeline && !msg.timelineGenerated && (
                  <button
                    type="button"
                    disabled={isGenerating}
                    onClick={() => onGenerateTimeline(msg.id)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-[12px] bg-[#1E5EFF] hover:bg-[#1649D6] disabled:bg-[#5E8BFF] text-white text-[12.5px] font-bold transition-colors shadow-[0_6px_14px_-6px_rgba(30,94,255,0.65)] active:scale-[0.98]"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Сопоставляю даты 1941–1943…</span>
                      </>
                    ) : (
                      <>
                        <CalendarRange className="w-4 h-4" />
                        <span>Сгенерировать таймлайн</span>
                      </>
                    )}
                  </button>
                )}

                {msg.timelineGenerated && msg.timelineNodes && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[14px] bg-[#F4F7FD] border border-[#D4E2FF] p-2.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#1E5EFF]">
                          Синхронный таймлайн
                        </span>
                        <div className="text-[12px] font-extrabold text-[#0F1F40] truncate">
                          {msg.timelineTitle}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onExpandTimeline(
                            msg.timelineTitle ?? 'Исторический таймлайн',
                            msg.timelineNodes!,
                            msg.id,
                          )
                        }
                        title="Открыть на весь экран"
                        className="flex items-center justify-center w-7 h-7 rounded-lg bg-white border border-[#D4E2FF] text-[#1E5EFF] hover:bg-[#EEF3FF] shrink-0"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="relative pl-4 space-y-2 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#C6D8FF]">
                      {msg.timelineNodes.map((node) => {
                        const isSelected = activeNodeId === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() =>
                              setActiveNodeByMsg((prev) => ({ ...prev, [msg.id]: node.id }))
                            }
                            className={`relative w-full text-left rounded-[10px] p-2 transition-colors border ${
                              isSelected
                                ? 'bg-white border-[#1E5EFF]/50 shadow-xs'
                                : 'bg-white/60 border-transparent hover:bg-white'
                            }`}
                          >
                            <span
                              className={`absolute -left-[15px] top-2.5 w-[10px] h-[10px] rounded-full ring-2 ring-[#F4F7FD] ${
                                node.highlight
                                  ? 'bg-[#1E5EFF]'
                                  : isSelected
                                    ? 'bg-[#0F1F40]'
                                    : 'bg-[#94B3FA]'
                              }`}
                            />
                            <div className="font-mono text-[10.5px] font-semibold text-[#1E5EFF]">
                              {node.date}
                            </div>
                            <div className="text-[11.5px] font-bold text-[#0F1F40] leading-snug">
                              {node.familyLabel}
                            </div>
                            <div className="text-[10.5px] font-medium text-[#526588] leading-snug mt-0.5">
                              РФ: {node.russiaLabel}
                            </div>
                            {isSelected && (
                              <p className="mt-1.5 pt-1.5 border-t border-[#E6ECF6] text-[11px] text-[#2F4164] leading-[1.38]">
                                {node.detail}
                              </p>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => onSaveTimeline(msg.id)}
                        disabled={msg.timelineSaved}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-[10px] text-[11.5px] font-bold transition-colors ${
                          msg.timelineSaved
                            ? 'bg-[#ECFDF5] text-[#0B7A4B] border border-[#A7F3D0]'
                            : 'bg-[#0F1F40] hover:bg-[#172E5C] text-white'
                        }`}
                      >
                        {msg.timelineSaved ? (
                          <>
                            <BookmarkCheck className="w-3.5 h-3.5" />
                            <span>Сохранено в архив</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" />
                            <span>Сохранить (+2 к индексу)</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onExpandTimeline(
                            msg.timelineTitle ?? 'Исторический таймлайн',
                            msg.timelineNodes!,
                            msg.id,
                          )
                        }
                        className="py-2 px-3 rounded-[10px] bg-white border border-[#D4E2FF] text-[#0F1F40] text-[11.5px] font-bold hover:bg-[#EEF3FF]"
                      >
                        Обзор
                      </button>
                    </div>
                  </motion.div>
                )}

                {msg.linkToTab && (
                  <button
                    type="button"
                    onClick={() => onSwitchTab(msg.linkToTab!.tab)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-[11px] bg-[#EEF3FF] hover:bg-[#DCE7FF] text-[#17398A] text-[12px] font-bold transition-colors"
                  >
                    <span>{msg.linkToTab.label}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#1E5EFF]" />
                  </button>
                )}

                <div className="flex items-center justify-between text-[10px] text-[#8392AE] pt-0.5">
                  <span>НейроАрхив · RAG v2.4</span>
                  <span className="tabular-nums">{msg.time}</span>
                </div>
              </div>
            </motion.div>
          );
        })}

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-[16px] rounded-bl-[6px] bg-white border border-[#E1E8F4] text-[12px] font-semibold text-[#526588] shadow-xs">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF] animate-bounce [animation-delay:-0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF] animate-bounce [animation-delay:-0.1s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E5EFF] animate-bounce" />
              </span>
              <span>Сверяю с учебником и ГАНО…</span>
            </div>
          </motion.div>
        )}

        <div ref={bottomRef} className="h-1" />
      </div>

      {/* Prompt suggestions & input composer */}
      <div className="shrink-0 bg-white border-t border-[#E3E9F4] pt-2 pb-2.5 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-3.5">
          {CHAT_SUGGESTIONS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => onSendMessage(chip)}
              disabled={isTyping}
              className="shrink-0 px-2.5 py-1.5 rounded-full bg-[#F2F5FC] hover:bg-[#E4ECFF] border border-[#DDE6F7] text-[#183576] text-[11px] font-semibold transition-colors active:scale-95 disabled:opacity-50"
            >
              {chip}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-1.5 px-3">
          <button
            type="button"
            onClick={handleVoiceMock}
            aria-label="Голосовой ввод"
            title="Голосовой ввод (демо)"
            className={`flex items-center justify-center w-9 h-9 rounded-full shrink-0 transition-colors ${
              isListening
                ? 'bg-[#FEE2E2] text-[#DC2626] animate-pulse'
                : 'bg-[#F2F5FB] text-[#5B6B8A] hover:text-[#0F1F40]'
            }`}
          >
            <Mic className="w-4 h-4" />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={isListening ? 'Слушаю вопрос…' : 'Расскажи о семье или задай вопрос…'}
            className="flex-1 min-w-0 h-10 px-3.5 rounded-full bg-[#F4F6FB] border border-[#DFE6F3] text-[12.5px] font-medium text-[#0F1F40] placeholder:text-[#8291AD] focus:outline-none focus:border-[#1E5EFF] focus:bg-white transition-colors"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            aria-label="Отправить сообщение"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-[#1E5EFF] hover:bg-[#1649D6] disabled:bg-[#C6D5F6] text-white shrink-0 transition-colors active:scale-95"
          >
            <Send className="w-4 h-4 -translate-x-[0.5px]" />
          </button>
        </form>
      </div>
    </div>
  );
};
