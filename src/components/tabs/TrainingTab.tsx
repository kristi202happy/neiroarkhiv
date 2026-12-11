import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Calendar,
  User,
  Flag,
  Award,
  Sparkles,
  Grid3X3,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../../data/mockData';
import type { DecadeCell, TabId } from '../../types';

interface TrainingTabProps {
  answers: Record<string, string>;
  decades: DecadeCell[];
  onAnswerQuestion: (questionId: string, optionId: string, isCorrect: boolean) => void;
  onResetQuiz: () => void;
  onSelectDecade: (decade: string) => void;
  onSwitchTab: (tab: TabId) => void;
}

type MatrixFilter = 'all' | 'family' | 'gap';

export const TrainingTab: React.FC<TrainingTabProps> = ({
  answers,
  decades,
  onAnswerQuestion,
  onResetQuiz,
  onSelectDecade,
  onSwitchTab,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const [matrixFilter, setMatrixFilter] = useState<MatrixFilter>('all');

  const question = QUIZ_QUESTIONS[currentIdx];
  const selectedId = answers[question.id];
  const isAnswered = Boolean(selectedId);
  const isCorrect = selectedId === question.correctId;

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctId).length;
  const studiedDecadesCount = decades.filter((d) => d.status !== 'gap').length;
  const gapsCount = decades.filter((d) => d.status === 'gap').length;

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    onResetQuiz();
    setCurrentIdx(0);
    setShowSummary(false);
  };

  const filteredDecades = decades.filter((cell) => {
    if (matrixFilter === 'family') return cell.status === 'family';
    if (matrixFilter === 'gap') return cell.status === 'gap';
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F5F7FB]">
      {/* Header */}
      <header className="sticky top-0 z-10 px-4 pt-2 pb-3 bg-white/95 backdrop-blur-md border-b border-[#E3E9F4]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-[16px] font-extrabold tracking-[-0.02em] text-[#0F1F40]">
              Тренировка фактов
            </h1>
            <p className="text-[11.5px] font-medium text-[#5B6B8A] mt-0.5">
              Закрываем пробелы в датах и связях XX века
            </p>
          </div>
          <div className="px-2.5 py-1 rounded-full bg-[#EEF3FF] border border-[#D4E2FF] text-[#1E5EFF] font-mono text-[11.5px] font-semibold tabular-nums shrink-0">
            {correctCount}/{QUIZ_QUESTIONS.length} верно
          </div>
        </div>
      </header>

      <div className="px-4 pt-3.5 pb-6 space-y-4">
        {/* MODULE 1: Mini-quiz «Событие — Личность — Дата» */}
        <section className="card-elevated rounded-[22px] p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#1E5EFF]">
                Мини-квиз · Соответствие
              </span>
              <h2 className="text-[14.5px] font-extrabold text-[#0F1F40] leading-tight mt-0.5">
                Событие — Личность — Дата
              </h2>
            </div>

            {/* Step indicators */}
            <div className="flex items-center gap-1.5">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const ans = answers[q.id];
                const ok = ans === q.correctId;
                const active = !showSummary && idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setShowSummary(false);
                      setCurrentIdx(idx);
                    }}
                    className={`w-7 h-7 rounded-full text-[11.5px] font-bold tabular-nums transition-all flex items-center justify-center ${
                      active
                        ? 'bg-[#1E5EFF] text-white ring-3 ring-[#1E5EFF]/20'
                        : ans
                          ? ok
                            ? 'bg-[#ECFDF5] text-[#0B7A4B] border border-[#86EFAC]'
                            : 'bg-[#FEF2F2] text-[#DC2626] border border-[#FCA5A5]'
                          : 'bg-[#F0F4FA] text-[#667694] hover:bg-[#E2EAF7]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Progress track */}
          <div className="h-1.5 w-full rounded-full bg-[#E9EEF7] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[#1E5EFF]"
              initial={false}
              animate={{
                width: `${((showSummary ? QUIZ_QUESTIONS.length : currentIdx + (isAnswered ? 1 : 0.35)) / QUIZ_QUESTIONS.length) * 100}%`,
              }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <AnimatePresence mode="wait">
            {showSummary ? (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="py-2 text-center space-y-3"
              >
                <div className="mx-auto flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1E5EFF] to-[#0F1F40] text-white shadow-md">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <div className="font-mono text-[26px] font-semibold text-[#0F1F40] leading-none tabular-nums">
                    {correctCount} из {QUIZ_QUESTIONS.length}
                  </div>
                  <h3 className="text-[14.5px] font-extrabold text-[#0F1F40] mt-1.5">
                    {correctCount === 3
                      ? 'Отличный результат!'
                      : correctCount === 2
                        ? 'Хорошая база, почти идеально!'
                        : 'Есть пробелы — отличный повод закрепить'}
                  </h3>
                  <p className="text-[12px] font-medium text-[#5A6B8B] leading-snug mt-1 px-2">
                    {correctCount === 3
                      ? 'Ты точно сопоставил семейную историю завода им. Чкалова с ключевыми событиями России. Бейдж «Знаток хронологии» разблокирован!'
                      : 'Посмотри пояснения в вопросах выше или открой выделенные ячейки в Хронологической матрице ниже.'}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[12px] bg-[#EEF3FF] hover:bg-[#DCE7FF] text-[#17398A] text-[12.5px] font-bold transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Пройти снова</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchTab('region')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[12px] bg-[#0F1F40] hover:bg-[#172E5C] text-white text-[12.5px] font-bold transition-colors"
                  >
                    <span>К бейджам</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F2F5FC] text-[#354A73] font-semibold">
                    <Sparkles className="w-3 h-3 text-[#1E5EFF]" />
                    {question.contextTag}
                  </span>
                  <span className="font-mono font-semibold text-[#6C7C99] tabular-nums">
                    {question.step}/{QUIZ_QUESTIONS.length}
                  </span>
                </div>

                {/* Triad card: Событие — Личность — Дата */}
                {question.missingField !== 'triple' ? (
                  <div className="rounded-[15px] bg-[#F5F8FE] border border-[#DCE6FA] p-2.5 space-y-2">
                    <div className="flex items-start gap-2">
                      <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-white border border-[#DCE6FA] text-[#1E5EFF] shrink-0 mt-0.5">
                        <Flag className="w-3.5 h-3.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[9.5px] font-bold uppercase tracking-[0.05em] text-[#647699]">
                          Событие
                        </div>
                        <div className="text-[12px] font-bold text-[#0F1F40] leading-snug">
                          {question.slots.event}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div
                        className={`rounded-[11px] p-2 border ${
                          question.missingField === 'person'
                            ? 'bg-[#EEF3FF] border-dashed border-[#1E5EFF] text-[#1E5EFF]'
                            : 'bg-white border-[#E1E8F5] text-[#0F1F40]'
                        }`}
                      >
                        <div className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.04em] opacity-75">
                          <User className="w-3 h-3" />
                          Личность
                        </div>
                        <div className="text-[11.5px] font-extrabold leading-tight mt-0.5">
                          {question.slots.person}
                        </div>
                      </div>

                      <div
                        className={`rounded-[11px] p-2 border ${
                          question.missingField === 'date'
                            ? 'bg-[#EEF3FF] border-dashed border-[#1E5EFF] text-[#1E5EFF]'
                            : 'bg-white border-[#E1E8F5] text-[#0F1F40]'
                        }`}
                      >
                        <div className="flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.04em] opacity-75">
                          <Calendar className="w-3 h-3" />
                          Дата
                        </div>
                        <div className="text-[11.5px] font-extrabold leading-tight mt-0.5">
                          {question.slots.date}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[14px] bg-[#F5F8FE] border border-[#DCE6FA] px-3 py-2.5 flex items-center justify-between text-[11px] font-bold text-[#17398A]">
                    <span className="inline-flex items-center gap-1">
                      <Flag className="w-3.5 h-3.5 text-[#1E5EFF]" />
                      Событие
                    </span>
                    <span className="text-[#94B0EB]">—</span>
                    <span className="inline-flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#1E5EFF]" />
                      Личность
                    </span>
                    <span className="text-[#94B0EB]">—</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#1E5EFF]" />
                      Дата
                    </span>
                  </div>
                )}

                <p className="text-[12.5px] font-bold text-[#0F1F40]">{question.prompt}</p>

                {/* Options */}
                <div className="space-y-2">
                  {question.options.map((opt, optIdx) => {
                    const isThisSelected = selectedId === opt.id;
                    const isThisCorrect = opt.id === question.correctId;
                    const letter = ['А', 'Б', 'В', 'Г'][optIdx];

                    let cardStyle =
                      'bg-white border-[#E1E8F4] hover:border-[#1E5EFF]/60 hover:bg-[#F8FAFF] text-[#0F1F40]';
                    let badgeStyle = 'bg-[#F1F5FB] text-[#4E6184]';

                    if (isAnswered) {
                      if (isThisCorrect) {
                        cardStyle = 'bg-[#ECFDF5] border-[#10B981] text-[#064E3B]';
                        badgeStyle = 'bg-[#10B981] text-white';
                      } else if (isThisSelected && !isThisCorrect) {
                        cardStyle = 'bg-[#FEF2F2] border-[#EF4444] text-[#7F1D1D]';
                        badgeStyle = 'bg-[#EF4444] text-white';
                      } else {
                        cardStyle = 'bg-[#F8FAFD] border-[#E8EDF6] text-[#7F8FAB] opacity-75';
                        badgeStyle = 'bg-[#EDF1F8] text-[#8E9DB8]';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          onAnswerQuestion(question.id, opt.id, opt.id === question.correctId)
                        }
                        className={`w-full flex items-start gap-2.5 p-2.5 rounded-[13px] border text-left transition-all active:scale-[0.99] disabled:active:scale-100 ${cardStyle}`}
                      >
                        <span
                          className={`flex items-center justify-center w-6 h-6 rounded-lg text-[11px] font-extrabold shrink-0 mt-0.5 ${badgeStyle}`}
                        >
                          {letter}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-[12.5px] font-bold leading-snug">{opt.label}</div>
                          {opt.sublabel && (
                            <div className="text-[11px] font-medium opacity-75 leading-snug mt-0.5">
                              {opt.sublabel}
                            </div>
                          )}
                        </div>
                        {isAnswered && isThisCorrect && (
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#0B7A4B] shrink-0 mt-0.5" />
                        )}
                        {isAnswered && isThisSelected && !isThisCorrect && (
                          <XCircle className="w-4.5 h-4.5 text-[#DC2626] shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant verification explanation */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`rounded-[14px] p-3 border space-y-2 ${
                        isCorrect
                          ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                          : 'bg-[#FFF7ED] border-[#FED7AA]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[12px] font-extrabold ${
                            isCorrect ? 'text-[#0B7A4B]' : 'text-[#B45309]'
                          }`}
                        >
                          {isCorrect ? 'Верно! Связь закреплена' : 'Не совсем — разберём факт'}
                        </span>
                        <span className="text-[10px] font-semibold text-[#586A89]">
                          {question.textbookRef}
                        </span>
                      </div>
                      <p className="text-[11.5px] font-medium text-[#1F2F4D] leading-[1.4]">
                        {question.explanation}
                      </p>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-[11px] bg-[#0F1F40] hover:bg-[#172E5C] text-white text-[12.5px] font-bold transition-colors"
                      >
                        <span>
                          {currentIdx < QUIZ_QUESTIONS.length - 1
                            ? 'Следующий вопрос'
                            : answeredCount === QUIZ_QUESTIONS.length
                              ? 'Посмотреть результат'
                              : 'Перейти к итогам'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* MODULE 2: Visual «Хронологическая матрица XX века» */}
        <section className="card-elevated rounded-[22px] p-3.5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.06em] text-[#1E5EFF]">
                <Grid3X3 className="w-3 h-3" />
                Интерактивная карта знаний
              </span>
              <h2 className="text-[14.5px] font-extrabold text-[#0F1F40] leading-tight mt-0.5">
                Хронологическая матрица XX века
              </h2>
            </div>
            <span className="font-mono text-[11.5px] font-semibold text-[#0F1F40] bg-[#F1F5FB] px-2 py-0.5 rounded-lg tabular-nums shrink-0">
              {studiedDecadesCount}/10
            </span>
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'Все (10)' },
                { id: 'family', label: 'Семья (2)' },
                { id: 'gap', label: `Пробелы (${gapsCount})` },
              ] as { id: MatrixFilter; label: string }[]
            ).map((f) => {
              const active = matrixFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setMatrixFilter(f.id)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                    active
                      ? 'bg-[#0F1F40] text-white'
                      : 'bg-[#F3F6FC] text-[#5B6B8A] hover:bg-[#E6ECF8]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* 2-column / 5-row decade visual matrix */}
          <div className="grid grid-cols-2 gap-2">
            {filteredDecades.map((cell) => {
              const isFamily = cell.status === 'family';
              const isGap = cell.status === 'gap';

              return (
                <motion.button
                  key={cell.decade}
                  type="button"
                  layout
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onSelectDecade(cell.decade)}
                  className={`rounded-[14px] p-2.5 text-left border transition-all flex flex-col justify-between min-h-[76px] ${
                    isFamily
                      ? 'bg-gradient-to-br from-[#1E5EFF] to-[#1342BE] border-[#1E5EFF] text-white shadow-[0_6px_14px_-8px_rgba(30,94,255,0.75)]'
                      : isGap
                        ? 'bg-[#FFFBF2] border-dashed border-[#EAB308] text-[#0F1F40] hover:bg-[#FEF5DC]'
                        : 'bg-[#F4F7FC] border-[#D8E2F3] text-[#0F1F40] hover:border-[#9DB8F2]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-mono text-[13.5px] font-semibold tracking-tight tabular-nums ${
                        isFamily ? 'text-white' : 'text-[#0F1F40]'
                      }`}
                    >
                      {cell.decade}
                    </span>
                    <span
                      className={`text-[9.5px] font-bold px-1.5 py-0.5 rounded-md ${
                        isFamily
                          ? 'bg-white/20 text-white'
                          : isGap
                            ? 'bg-[#FEF3C7] text-[#B45309]'
                            : 'bg-[#E2EBFB] text-[#1D439B]'
                      }`}
                    >
                      {isFamily ? 'Семья' : isGap ? 'Пробел' : 'Ок'}
                    </span>
                  </div>

                  <div
                    className={`text-[11px] font-semibold leading-tight mt-1 ${
                      isFamily ? 'text-white/90' : 'text-[#4B5E82]'
                    }`}
                  >
                    {cell.shortTag}
                  </div>

                  {/* 3-layer synchronization dots: Семья / Край / РФ */}
                  <div className="flex items-center gap-1 mt-2">
                    <span
                      title="Семья"
                      className={`h-1.5 flex-1 rounded-full ${
                        cell.hasFamily
                          ? isFamily
                            ? 'bg-white'
                            : 'bg-[#1E5EFF]'
                          : isFamily
                            ? 'bg-white/25'
                            : 'bg-[#DCE3F0]'
                      }`}
                    />
                    <span
                      title="Новосибирск"
                      className={`h-1.5 flex-1 rounded-full ${
                        cell.hasRegion
                          ? isFamily
                            ? 'bg-[#93C5FD]'
                            : 'bg-[#3B82F6]'
                          : isFamily
                            ? 'bg-white/25'
                            : 'bg-[#DCE3F0]'
                      }`}
                    />
                    <span
                      title="История России"
                      className={`h-1.5 flex-1 rounded-full ${
                        cell.hasRussia
                          ? isFamily
                            ? 'bg-[#6EE7B7]'
                            : 'bg-[#0F1F40]'
                          : isFamily
                            ? 'bg-white/25'
                            : 'bg-[#DCE3F0]'
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {filteredDecades.length === 0 && (
            <div className="py-5 text-center rounded-[14px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B] text-[12px] font-bold">
              Все пробелы XX века успешно закрыты!
            </div>
          )}

          {/* Legend */}
          <div className="pt-2 border-t border-[#E8EDF6] flex flex-wrap items-center justify-between gap-y-1.5 text-[10.5px] font-semibold text-[#5E6F8E]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#1E5EFF]" />
              Есть семейная связь
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#D8E2F3] border border-[#B9CAE9]" />
              Изучено
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#FEF3C7] border border-dashed border-[#D97706]" />
              Пробел
            </span>
          </div>
          <p className="text-[10.5px] text-[#7A8AA8] font-medium">
            Нажми на любое десятилетие, чтобы сравнить события России, Новосибирска и семьи и закрыть пробел.
          </p>
        </section>
      </div>
    </div>
  );
};
