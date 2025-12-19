
import React from 'react';
import { Emotion } from './types';

export const USER_DEFAULT: { name: string; balance: number; avatar: string } = {
  name: "Alex",
  balance: 1250.00,
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAbmWny4Ys75vX2RrJrTq1CD0U9oXipcXNPUWGPAc7YDsDxeHxB4dJynQV-4LehovgiXP-iWVg4VL4kqyvQxt1OQAsAT08iGlnrB5X8bsnuioUuCD1wrTMShwEKDlGzfw6_KzhC-iX2HtbZVljS0sTcsbxVu0Nksjg0CzRWCO14KCQfzq3xZpAHC1Bl96-qWuPTs_ExHmnJsByMqj6hH-ZUUe-haXBBDvg8R2Od3xRKf6vQTGFpmA6Ofhquv12PcE_2z35E8Xtpp4r"
};

export const EMOTIONS: Emotion[] = [
  { id: 'happy', label: 'Feliz', icon: 'sentiment_satisfied', color: 'emerald' },
  { id: 'stressed', label: 'Estresado', icon: 'sentiment_worried', color: 'orange' },
  { id: 'bored', label: 'Aburrido', icon: 'sentiment_neutral', color: 'slate' },
  { id: 'guilty', label: 'Culpable', icon: 'sentiment_dissatisfied', color: 'purple' },
];
