export type Screen = 'splash' | 'welcome' | 'home' | 'chat' | 'search' | 'guide' | 'dashboard' | 'call' | 'architecture';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export type Character = 'expert' | 'consultant';

export interface HRCategory {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  procedures: string[];
  forms: string[];
  status?: 'new' | 'updated' | 'none';
}
