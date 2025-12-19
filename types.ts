
export enum EvaluationType {
  SUCCESS = 'success',
  NEUTRAL = 'neutral',
  WARNING = 'warning'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface UserProfile {
  name: string;
  balance: number;
  avatar: string;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
}

export interface Emotion {
  id: string;
  label: string;
  icon: string;
  color: string;
}
