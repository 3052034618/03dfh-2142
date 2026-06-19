export type ScriptType = '硬核推理' | '欢乐机制' | '情感沉浸' | '微恐还原';

export interface DM {
  id: string;
  name: string;
  avatar: string;
  style: string;
  city: string;
  district: string;
}

export interface Session {
  id: string;
  dmId: string;
  dm: DM;
  scriptName: string;
  scriptType: ScriptType[];
  scriptIntro: string;
  scriptWarnings: string;
  city: string;
  district: string;
  date: string;
  startTime: string;
  estimatedEndTime: string;
  meetingMethod: string;
  playerRequirement: string;
  totalSeats: number;
  currentPlayers: number;
  budget: number;
  deadline: string;
  distance: number;
}

export interface FilterState {
  city: string;
  date: string;
  radius: number;
  budgetMax: number;
  scriptTypes: ScriptType[];
}

export interface SignupForm {
  nickname: string;
  playerCount: number;
  arrivalTime: string;
  rolePreference: string;
}

export const SCRIPT_TYPES: ScriptType[] = ['硬核推理', '欢乐机制', '情感沉浸', '微恐还原'];

export const RADIUS_OPTIONS = [
  { label: '3km', value: 3 },
  { label: '5km', value: 5 },
  { label: '10km', value: 10 },
  { label: '20km', value: 20 },
  { label: '不限', value: 999 },
];

export const BUDGET_OPTIONS = [
  { label: '50以内', value: 50 },
  { label: '50-100', value: 100 },
  { label: '100-150', value: 150 },
  { label: '150+', value: 999 },
  { label: '不限', value: 0 },
];

export const HOT_CITIES = ['北京', '上海', '广州', '深圳', '成都', '杭州', '南京', '武汉', '重庆', '西安'];
