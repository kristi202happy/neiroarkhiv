export type TabId = 'home' | 'ai' | 'training' | 'region';

export type EraFilter = 'all' | 'ww2' | 'ussr';

export interface TimelineNode {
  id: string;
  date: string;
  familyLabel: string;
  russiaLabel: string;
  detail: string;
  highlight?: boolean;
}

export interface FamilyStory {
  id: string;
  title: string;
  person: string;
  year: string;
  location: string;
  era: 'ww2' | 'ussr';
  topicBadge: string;
  textbookRef: string;
  archiveCode: string;
  image?: string;
  summary: string;
  familyQuote: string;
  russiaContext: string;
  keyTerms: { term: string; definition: string }[];
  timeline: TimelineNode[];
  sources: string[];
  studied: boolean;
  isNew?: boolean;
}

export interface ChatSection {
  label: string;
  text: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  time: string;
  text?: string;
  ragVerified?: boolean;
  ragSources?: string[];
  sections?: ChatSection[];
  canGenerateTimeline?: boolean;
  timelineId?: string;
  timelineTitle?: string;
  timelineNodes?: TimelineNode[];
  timelineGenerated?: boolean;
  timelineSaved?: boolean;
  quickFollowUp?: string;
  linkToTab?: { tab: TabId; label: string };
}

export interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
}

export interface QuizQuestion {
  id: string;
  step: number;
  missingField: 'person' | 'date' | 'triple';
  contextTag: string;
  prompt: string;
  slots: {
    event: string;
    person: string;
    date: string;
  };
  options: QuizOption[];
  correctId: string;
  explanation: string;
  textbookRef: string;
}

export type DecadeStatus = 'family' | 'studied' | 'gap';

export interface DecadeCell {
  decade: string;
  range: string;
  status: DecadeStatus;
  shortTag: string;
  russiaEvent: string;
  russiaYear: string;
  regionEvent: string;
  familyLink: string;
  hasFamily: boolean;
  hasRegion: boolean;
  hasRussia: boolean;
  examHint: string;
}

export interface DistrictFact {
  id: string;
  title: string;
  year: string;
  street: string;
  category: string;
  shortText: string;
  fullText: string;
  textbookLink: string;
  archiveSource: string;
  image?: string;
}

export interface AlumniProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  years: string;
  badgeText: string;
  shortBio: string;
  fullBio: string;
  connectionToHistory: string;
  accentColor: 'navy' | 'cobalt' | 'emerald';
}

export interface BadgeItem {
  id: 'keeper' | 'chronologist' | 'explorer';
  title: string;
  subtitle: string;
  description: string;
  current: number;
  target: number;
  unlocked: boolean;
  unlockedAt?: string;
  actionTab: TabId;
  actionLabel: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
  actionTab?: TabId;
  storyId?: string;
}

export type ActiveSheet =
  | { type: 'story'; storyId: string }
  | { type: 'add-story' }
  | { type: 'memory-index' }
  | { type: 'timeline'; title: string; nodes: TimelineNode[]; messageId?: string }
  | { type: 'decade'; decade: string }
  | { type: 'fact'; factId: string }
  | { type: 'alumni'; alumniId: string }
  | { type: 'badge'; badgeId: BadgeItem['id'] }
  | { type: 'notifications' }
  | null;

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'cobalt' | 'emerald' | 'navy';
}
