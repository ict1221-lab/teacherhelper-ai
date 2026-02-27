
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  groundingUrls?: { title: string; uri: string }[];
}

export interface EducationOffice {
  id: string;
  name: string;
  region: string;
  website: string;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  createdAt: number;
  deadline?: string;
}

export interface MyFile {
  id: string;
  name: string;
  size: number;
  type: string;
  data: string; // Base64 representation
  createdAt: number;
}

export type ViewType = 'dashboard' | 'search' | 'chat' | 'tasks' | 'cloud' | 'settings' | 'transform';
