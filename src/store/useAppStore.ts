import { create } from 'zustand';
import { FilterState, Session, SignupForm, ScriptType } from '@/types';
import { mockSessions } from '@/data/mockData';

interface AppStore {
  filter: FilterState;
  setFilter: (partial: Partial<FilterState>) => void;
  toggleScriptType: (type: ScriptType) => void;
  sessions: Session[];
  filteredSessions: Session[];
  selectedSession: Session | null;
  setSelectedSession: (session: Session | null) => void;
  signupForm: SignupForm;
  setSignupForm: (partial: Partial<SignupForm>) => void;
  getGeneratedMessage: () => string;
  mobileFilterOpen: boolean;
  setMobileFilterOpen: (open: boolean) => void;
}

function filterSessions(sessions: Session[], filter: FilterState): Session[] {
  return sessions.filter((s) => {
    if (filter.city && s.city !== filter.city) return false;
    if (filter.date && s.date !== filter.date) return false;
    if (filter.radius < 999 && s.distance > filter.radius) return false;
    if (filter.budgetMax > 0 && s.budget > filter.budgetMax) return false;
    if (filter.scriptTypes.length > 0) {
      const hasMatch = filter.scriptTypes.some((t) => s.scriptType.includes(t));
      if (!hasMatch) return false;
    }
    return true;
  });
}

export const useAppStore = create<AppStore>((set, get) => ({
  filter: {
    city: '',
    date: '',
    radius: 999,
    budgetMax: 0,
    scriptTypes: [],
  },
  setFilter: (partial) => {
    const newFilter = { ...get().filter, ...partial };
    set({
      filter: newFilter,
      filteredSessions: filterSessions(get().sessions, newFilter),
    });
  },
  toggleScriptType: (type) => {
    const current = get().filter.scriptTypes;
    const next = current.includes(type)
      ? current.filter((t) => t !== type)
      : [...current, type];
    const newFilter = { ...get().filter, scriptTypes: next };
    set({
      filter: newFilter,
      filteredSessions: filterSessions(get().sessions, newFilter),
    });
  },
  sessions: mockSessions,
  filteredSessions: mockSessions,
  selectedSession: null,
  setSelectedSession: (session) => set({ selectedSession: session }),
  signupForm: {
    nickname: '',
    playerCount: 1,
    arrivalTime: '',
    rolePreference: '',
  },
  setSignupForm: (partial) =>
    set({ signupForm: { ...get().signupForm, ...partial } }),
  getGeneratedMessage: () => {
    const { selectedSession, signupForm } = get();
    if (!selectedSession) return '';
    const { dm } = selectedSession;
    return [
      `【报名】${selectedSession.scriptName}`,
      `昵称：${signupForm.nickname || '未填写'}`,
      `人数：${signupForm.playerCount}人`,
      `到达时间：${signupForm.arrivalTime || '未填写'}`,
      `角色偏好：${signupForm.rolePreference || '无'}`,
      `DM：${dm.name}（${dm.style}）`,
      `时间：${selectedSession.date} ${selectedSession.startTime}`,
      `地点：${selectedSession.meetingMethod}`,
    ].join('\n');
  },
  mobileFilterOpen: false,
  setMobileFilterOpen: (open) => set({ mobileFilterOpen: open }),
}));
