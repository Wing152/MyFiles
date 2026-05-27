import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface WisdomScores {
  philosophy: number;
  science: number;
  art: number;
  strategy: number;
  finance: number;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatHistory {
  [mentorId: string]: Message[];
}

interface UserState {
  user: {
    name: string | null;
    email: string | null;
    image: string | null;
  } | null;
  onboarding: {
    goals: string[];
    interests: string[];
    ambitions: string;
    completed: boolean;
  };
  wisdomScores: WisdomScores;
  chatHistory: ChatHistory;
  recommendedMentors: string[];

  // Actions
  setUser: (user: UserState['user']) => void;
  setOnboarding: (data: Partial<UserState['onboarding']>) => void;
  setRecommendedMentors: (mentorIds: string[]) => void;
  addMessage: (mentorId: string, message: Message) => void;
  updateWisdomScore: (category: keyof WisdomScores, increment: number) => void;
  resetProgress: () => void;
}

export const useStore = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      onboarding: {
        goals: [],
        interests: [],
        ambitions: '',
        completed: false,
      },
      wisdomScores: {
        philosophy: 0,
        science: 0,
        art: 0,
        strategy: 0,
        finance: 0,
      },
      chatHistory: {},
      recommendedMentors: [],

      setUser: (user) => set({ user }),
      setOnboarding: (data) => set((state) => ({
        onboarding: { ...state.onboarding, ...data }
      })),
      setRecommendedMentors: (recommendedMentors) => set({ recommendedMentors }),
      addMessage: (mentorId, message) => set((state) => ({
        chatHistory: {
          ...state.chatHistory,
          [mentorId]: [...(state.chatHistory[mentorId] || []), message]
        }
      })),
      updateWisdomScore: (category, increment) => set((state) => ({
        wisdomScores: {
          ...state.wisdomScores,
          [category]: Math.min(10, state.wisdomScores[category] + increment)
        }
      })),
      resetProgress: () => set({
        onboarding: { goals: [], interests: [], ambitions: '', completed: false },
        wisdomScores: { philosophy: 0, science: 0, art: 0, strategy: 0, finance: 0 },
        chatHistory: {},
        recommendedMentors: [],
      }),
    }),
    {
      name: 'valen-storage',
    }
  )
);
