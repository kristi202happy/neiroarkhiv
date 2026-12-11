import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MapPin,
  School,
  ChevronRight,
  Shield,
  Clock,
  Compass,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Users,
  Lock,
  Sparkles,
} from 'lucide-react';
import { ALUMNI_PROFILES, DISTRICT_FACTS, MEDIA, STREET_FILTERS } from '../../data/mockData';
import type { BadgeItem } from '../../types';

interface RegionSchoolTabProps {
  badges: BadgeItem[];
  savedFactIds: string[];
  joinedMuseum: boolean;
  onToggleJoinMuseum: () => void;
  onToggleSaveFact: (factId: string) => void;
  onOpenFact: (factId: string) => void;
  onOpenAlumni: (alumniId: string) => void;
  onOpenBadge: (badgeId: BadgeItem['id']) => void;
  onAskAiAboutDistrict: () => void;
}

type SubTab = 'school' | 'street';

const BADGE_ICON: Record<BadgeItem['id'], React.ComponentType<{ className?: string }>> = {
  keeper: Shield,
  chronologist: Clock,
  explorer: Compass,
};

export const RegionSchoolTab: React.FC<RegionSchoolTabProps> = ({
  badges,
  savedFactIds,
  joinedMuseum,
  onToggleJoinMuseum,
  onToggleSaveFact,
  onOpenFact,
  onOpenAlumni,
  onOpenBadge,
  onAskAiAboutDistrict,
}) => {
  const [subTab, setSubTab] = useState<SubTab>('school');
  const [selectedStreet, setSelectedStreet] = useState('Все улицы');

  const visibleFacts =
    selectedStreet === 'Все улицы'
      ? DISTRICT_FACTS
      : DISTRICT_FACTS.filter((fact) => fact.street === selectedStreet);

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar bg-[#F5F7FB]">
      {/* Header + Segmented toggle */}
      <header className="sticky top-0 z-10 px-4 pt-2 pb-3 bg-white/95 backdrop-blur-md border-b border-[#E3E9F4] space-y-2.5">
        <div>
          <h1 className="text-[16px] font-extrabold tracking-[-0.02em] text-[#0F1F40]">
            Край и Школа
          </h1>
          <p className="text-[11.5px] font-medium text-[#5B6B8A] mt-0.5">
            История рядом — даже без семейного архива
          </p>
        </div>

        {/* Segmented control: Моя школа / Мой дом/улица */}
        <div className="grid grid-cols-2 p-1 rounded-[14px] bg-[#EEF2F9]">
          {(
            [
              { id: 'school', label: 'Моя школа', icon: School },
              { id: 'street', label: 'Мой дом/улица', icon: MapPin },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = subTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubTab(item.id)}
                className="relative flex items-center justify-center gap-1.5 py-2 rounded-[10px] text-[12px] font-bold transition-colors"
              >
                {active && (
                  <motion.span
                    layoutId="region-subtab-pill"
                    transition={{ type: 'spring', stiffness: 480, damping: 36 }}
                    className="absolute inset-0 rounded-[10px] bg-white shadow-[0_2px_8px_-2px_rgba(15,31,64,0.14)]"
                  />
                )}
                <Icon
                  className={`relative z-10 w-3.5 h-3.5 ${
                    active ? 'text-[#1E5EFF]' : 'text-[#647491]'
                  }`}
                />
                <span
                  className={`relative z-10 ${active ? 'text-[#0F1F40]' : 'text-[#647491]'}`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="px-4 pt-3.5 pb-6 space-y-4">
        <AnimatePresence mode="wait">
          {subTab === 'school' ? (
            <motion.div
              key="school-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              {/* School hero card */}
              <div className="card-elevated rounded-[20px] overflow-hidden">
                <div className="relative h-[126px] bg-[#0F1F40]">
                  <img
                    src={MEDIA.schoolMuseum}
                    alt="Школьный архив МБОУ СОШ № 202"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A152B]/85 via-[#0A152B]/25 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 text-[#0F1F40] text-[10px] font-bold shadow-sm">
                    <MapPin className="w-3 h-3 text-[#1E5EFF]" />
                    Октябрьский район
                  </span>
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
                    <h2 className="text-[16px] font-extrabold leading-tight">
                      МБОУ СОШ № 202
                    </h2>
                    <p className="text-[11px] font-medium text-white/85 mt-0.5">
                      ул. Белинского, 1 · Школьный центр краеведения
                    </p>
                  </div>
                </div>

                <div className="p-3.5 space-y-2.5">
                  <p className="text-[12px] font-medium text-[#3A4C6E] leading-[1.42]">
                    Если домашние фото не сохранились, выбери героя школьной экспозиции или
                    историю здания в Октябрьском районе для своего проекта по истории России.
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onToggleJoinMuseum}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[12px] text-[12px] font-bold transition-colors active:scale-[0.98] ${
                        joinedMuseum
                          ? 'bg-[#ECFDF5] border border-[#A7F3D0] text-[#0B7A4B]'
                          : 'bg-[#1E5EFF] hover:bg-[#1649D6] text-white'
                      }`}
                    >
                      {joinedMuseum ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Участник кружка</span>
                        </>
                      ) : (
                        <>
                          <Users className="w-3.5 h-3.5" />
                          <span>Вступить в музей</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubTab('street')}
                      className="py-2.5 px-3 rounded-[12px] bg-[#EEF3FF] hover:bg-[#DCE7FF] text-[#17398A] text-[12px] font-bold transition-colors"
                    >
                      Карта улиц
                    </button>
                  </div>
                </div>
              </div>

              {/* Notable alumni & district heroes */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[14.5px] font-extrabold tracking-[-0.015em] text-[#0F1F40]">
                    Известные выпускники и герои
                  </h3>
                  <span className="text-[11px] font-semibold text-[#6C7C99] tabular-nums">
                    {ALUMNI_PROFILES.length} профиля
                  </span>
                </div>

                <div className="space-y-2.5">
                  {ALUMNI_PROFILES.map((person) => {
                    const avatarTone =
                      person.accentColor === 'navy'
                        ? 'from-[#0F1F40] to-[#233F78]'
                        : person.accentColor === 'cobalt'
                          ? 'from-[#1E5EFF] to-[#1342BE]'
                          : 'from-[#0B7A4B] to-[#0E9F6E]';
                    return (
                      <button
                        key={person.id}
                        type="button"
                        onClick={() => onOpenAlumni(person.id)}
                        className="w-full card-elevated rounded-[18px] p-3 text-left flex items-start gap-3 hover:border-[#BFD2FA] transition-colors active:scale-[0.985]"
                      >
                        <div
                          className={`flex items-center justify-center w-11 h-11 rounded-[14px] bg-gradient-to-br ${avatarTone} text-white text-[13px] font-extrabold shrink-0 shadow-xs`}
                        >
                          {person.initials}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EEF3FF] text-[#17398A]">
                              {person.badgeText}
                            </span>
                            <span className="font-mono text-[10px] font-medium text-[#6C7C99]">
                              {person.years}
                            </span>
                          </div>
                          <div className="text-[13.5px] font-extrabold text-[#0F1F40] leading-snug mt-1">
                            {person.name}
                          </div>
                          <p className="text-[11.5px] font-medium text-[#566787] leading-[1.35] mt-0.5 line-clamp-2">
                            {person.shortBio}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#8595B2] shrink-0 mt-1" />
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Highlighted Октябрьский район preview inside School tab */}
              <section className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-[14.5px] font-extrabold tracking-[-0.015em] text-[#0F1F40]">
                    Октябрьский район рядом
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSubTab('street')}
                    className="text-[11.5px] font-bold text-[#1E5EFF] hover:underline"
                  >
                    Все факты
                  </button>
                </div>

                {DISTRICT_FACTS.slice(0, 2).map((fact) => {
                  const isSaved = savedFactIds.includes(fact.id);
                  return (
                    <div
                      key={fact.id}
                      className="card-elevated rounded-[16px] p-3 flex items-start gap-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenFact(fact.id)}
                        className="flex-1 min-w-0 text-left"
                      >
                        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-[#1E5EFF]">
                          <span className="font-mono">{fact.year}</span>
                          <span className="text-[#CBD5E7]">•</span>
                          <span className="text-[#5C6E8F] truncate">{fact.street}</span>
                        </div>
                        <div className="text-[13px] font-extrabold text-[#0F1F40] leading-snug mt-0.5">
                          {fact.title}
                        </div>
                        <p className="text-[11.5px] font-medium text-[#5A6B8B] leading-[1.35] mt-0.5 line-clamp-2">
                          {fact.shortText}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSaveFact(fact.id)}
                        aria-label={isSaved ? 'Убрать из заметок' : 'Сохранить факт'}
                        className={`flex items-center justify-center w-8 h-8 rounded-xl shrink-0 transition-colors ${
                          isSaved
                            ? 'bg-[#EEF3FF] text-[#1E5EFF]'
                            : 'bg-[#F3F6FB] text-[#7D8CA8] hover:text-[#0F1F40]'
                        }`}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="street-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-3.5"
            >
              {/* Oktyabrsky district editorial photo banner */}
              <div className="card-elevated rounded-[20px] overflow-hidden">
                <div className="relative h-[132px] bg-[#0F1F40]">
                  <img
                    src={MEDIA.oktyabrsky}
                    alt="Октябрьский район Новосибирска"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A152B]/85 via-[#0A152B]/20 to-transparent" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#1E5EFF] text-white font-mono text-[10px] font-semibold">
                    с 1893 года · Закаменка
                  </span>
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
                    <h2 className="text-[15.5px] font-extrabold leading-tight">
                      Октябрьский район Новосибирска
                    </h2>
                    <p className="text-[11px] text-white/85 font-medium mt-0.5">
                      Выбери улицу, чтобы узнать её историческую роль
                    </p>
                  </div>
                </div>
              </div>

              {/* Street chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {STREET_FILTERS.map((street) => {
                  const active = selectedStreet === street;
                  return (
                    <button
                      key={street}
                      type="button"
                      onClick={() => setSelectedStreet(street)}
                      className={`shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-bold transition-colors ${
                        active
                          ? 'bg-[#0F1F40] text-white'
                          : 'bg-white border border-[#E3E9F4] text-[#5B6B8A] hover:border-[#BFD2FA]'
                      }`}
                    >
                      {street}
                    </button>
                  );
                })}
              </div>

              {/* District fact cards */}
              <div className="space-y-2.5">
                {visibleFacts.map((fact) => {
                  const isSaved = savedFactIds.includes(fact.id);
                  return (
                    <article
                      key={fact.id}
                      className="card-elevated rounded-[18px] p-3.5 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-md bg-[#EEF3FF] text-[#17398A] text-[10px] font-bold">
                            {fact.category}
                          </span>
                          <span className="font-mono text-[10.5px] font-semibold text-[#1E5EFF]">
                            {fact.year}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleSaveFact(fact.id)}
                          aria-label={isSaved ? 'Убрать из заметок' : 'Сохранить факт'}
                          className={`flex items-center justify-center w-8 h-8 rounded-xl shrink-0 transition-colors ${
                            isSaved
                              ? 'bg-[#EEF3FF] text-[#1E5EFF]'
                              : 'bg-[#F3F6FB] text-[#7D8CA8] hover:text-[#0F1F40]'
                          }`}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-4 h-4" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenFact(fact.id)}
                        className="block w-full text-left"
                      >
                        <h3 className="text-[14px] font-extrabold text-[#0F1F40] leading-snug hover:text-[#1E5EFF] transition-colors">
                          {fact.title}
                        </h3>
                        <p className="text-[12px] font-medium text-[#4D5F82] leading-[1.42] mt-1">
                          {fact.shortText}
                        </p>
                      </button>

                      <div className="pt-2 border-t border-[#EBF0F7] flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1 font-semibold text-[#607190]">
                          <MapPin className="w-3 h-3 text-[#1E5EFF]" />
                          {fact.street}
                        </span>
                        <button
                          type="button"
                          onClick={() => onOpenFact(fact.id)}
                          className="inline-flex items-center gap-0.5 font-bold text-[#1E5EFF]"
                        >
                          Читать
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onAskAiAboutDistrict}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-3.5 rounded-[14px] bg-[#EEF3FF] hover:bg-[#DCE7FF] border border-[#D4E2FF] text-[#17398A] text-[12.5px] font-bold transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#1E5EFF]" />
                <span>Спросить ИИ о своём доме или улице</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Achievements System: 3 requested badges */}
        <section className="card-elevated rounded-[22px] p-3.5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-[#1E5EFF]">
                Достижения
              </span>
              <h3 className="text-[14.5px] font-extrabold text-[#0F1F40] leading-tight mt-0.5">
                Твои исторические бейджи
              </h3>
            </div>
            <span className="font-mono text-[11.5px] font-semibold px-2 py-0.5 rounded-lg bg-[#F1F5FB] text-[#0F1F40] tabular-nums">
              {unlockedCount}/{badges.length}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {badges.map((badge) => {
              const Icon = BADGE_ICON[badge.id];
              const pct = Math.min(100, Math.round((badge.current / badge.target) * 100));
              return (
                <motion.button
                  key={badge.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBadge(badge.id)}
                  className={`rounded-[16px] p-2.5 border text-center flex flex-col items-center justify-between min-h-[122px] transition-all ${
                    badge.unlocked
                      ? 'bg-gradient-to-b from-[#EEF3FF] to-white border-[#BDD1FF] shadow-[0_6px_16px_-10px_rgba(30,94,255,0.45)]'
                      : 'bg-[#F8FAFD] border-[#E4EAF4] hover:border-[#CCD7EC]'
                  }`}
                >
                  <div
                    className={`relative flex items-center justify-center w-10 h-10 rounded-[13px] ${
                      badge.unlocked
                        ? 'bg-gradient-to-br from-[#1E5EFF] to-[#0F1F40] text-white shadow-sm'
                        : 'bg-[#E8EEF8] text-[#7D8CA8]'
                    }`}
                  >
                    <Icon className="w-[19px] h-[19px]" />
                    {!badge.unlocked && (
                      <span className="absolute -bottom-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-white border border-[#D8E1F0] text-[#7D8CA8]">
                        <Lock className="w-2.5 h-2.5" />
                      </span>
                    )}
                  </div>

                  <div className="mt-2">
                    <div
                      className={`text-[11px] font-extrabold leading-[1.2] ${
                        badge.unlocked ? 'text-[#0F1F40]' : 'text-[#556687]'
                      }`}
                    >
                      {badge.title}
                    </div>
                  </div>

                  {badge.unlocked ? (
                    <span className="mt-1.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#0B7A4B] text-[9.5px] font-bold">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      Открыт
                    </span>
                  ) : (
                    <div className="w-full mt-1.5 space-y-1">
                      <div className="h-1 w-full rounded-full bg-[#E1E8F4] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1E5EFF]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="font-mono text-[9.5px] font-semibold text-[#68799A] tabular-nums">
                        {badge.current}/{badge.target}
                      </div>
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
