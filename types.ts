
export interface BriefingData {
  summary: string;
  headlines: { title: string; url: string; source: string }[];
  weather: { temp: string; condition: string };
  recommendation: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  image?: string;
}

export enum Tab {
  HOME = 'home',
  SCAN = 'scan',
  CHAT = 'chat',
  STATS = 'stats'
}
