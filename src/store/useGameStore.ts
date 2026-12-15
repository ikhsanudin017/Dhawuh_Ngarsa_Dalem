import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { VehicleType } from '../data/avatars';
import { EssaySubInput } from '../utils/scoring';

export type AppScreen =
  | 'lobby'
  | 'game3d'
  | 'material-single'
  | 'how-to-play'
  | 'quiz-menu'
  | 'quiz-play'
  | 'quiz-result'
  | 'summary'
  | 'glossary'
  | 'biodata';

export type QuizSection = 'all' | 'level1' | 'level2' | 'level3' | 'short' | 'essay';

interface GameState {
  // Navigation
  screen: AppScreen;
  activeMaterialId: number | null;
  activeQuizSection: QuizSection;
  activeQuizIndex: number;

  // Avatar & Vehicle
  selectedAvatarId: string;
  selectedVehicle: VehicleType;

  // 3D Exploration Progress
  visitedPoints: number[]; // pointNumbers 1..7
  playerPosition: [number, number, number];
  active3DModalMaterialId: number | null;

  // Quiz Answers & Scores
  mcqAnswers: Record<string, string>; // questionId -> chosenOptionId
  shortAnswers: Record<string, string>; // questionId -> raw text
  essayAnswers: Record<string, Record<string, EssaySubInput>>; // essayId -> subId -> { steps, result }
  essayScores: Record<string, number>; // essayId -> 0..10
  quizSessionSeed: number;

  // Actions
  setScreen: (screen: AppScreen) => void;
  openMaterialFromLobby: (materialId: number) => void;
  setSelectedAvatarId: (id: string) => void;
  setSelectedVehicle: (vehicle: VehicleType) => void;
  markPointVisited: (pointNumber: number) => void;
  setPlayerPosition: (pos: [number, number, number]) => void;
  setActive3DModalMaterialId: (id: number | null) => void;

  // Quiz Actions
  startQuiz: (section: QuizSection) => void;
  setActiveQuizIndex: (idx: number) => void;
  submitMCQAnswer: (qId: string, optionId: string) => void;
  submitShortAnswer: (qId: string, text: string) => void;
  setEssayInput: (essayId: string, subId: string, field: 'steps' | 'result', value: string) => void;
  finalizeEssayScore: (essayId: string, score: number) => void;
  resetAllQuiz: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      screen: 'lobby',
      activeMaterialId: 1,
      activeQuizSection: 'all',
      activeQuizIndex: 0,

      selectedAvatarId: 'abdi-pasukan',
      selectedVehicle: 'walk',

      visitedPoints: [],
      playerPosition: [0, 0, 34],
      active3DModalMaterialId: null,

      mcqAnswers: {},
      shortAnswers: {},
      essayAnswers: {},
      essayScores: {},
      quizSessionSeed: 1,

      setScreen: (screen) => set({ screen }),
      openMaterialFromLobby: (materialId) =>
        set({ activeMaterialId: materialId, screen: 'material-single' }),
      setSelectedAvatarId: (id) => set({ selectedAvatarId: id }),
      setSelectedVehicle: (vehicle) => set({ selectedVehicle: vehicle }),
      markPointVisited: (pointNumber) =>
        set((state) => ({
          visitedPoints: state.visitedPoints.includes(pointNumber)
            ? state.visitedPoints
            : [...state.visitedPoints, pointNumber].sort((a, b) => a - b),
        })),
      setPlayerPosition: (pos) => set({ playerPosition: pos }),
      setActive3DModalMaterialId: (id) => set({ active3DModalMaterialId: id }),

      startQuiz: (section) =>
        set((state) => ({
          activeQuizSection: section,
          activeQuizIndex: 0,
          screen: 'quiz-play',
          quizSessionSeed: state.quizSessionSeed + 1,
        })),
      setActiveQuizIndex: (idx) => set({ activeQuizIndex: idx }),
      submitMCQAnswer: (qId, optionId) =>
        set((state) => ({
          mcqAnswers: { ...state.mcqAnswers, [qId]: optionId },
        })),
      submitShortAnswer: (qId, text) =>
        set((state) => ({
          shortAnswers: { ...state.shortAnswers, [qId]: text },
        })),
      setEssayInput: (essayId, subId, field, value) =>
        set((state) => {
          const prevEssay = state.essayAnswers[essayId] || {};
          const prevSub = prevEssay[subId] || { steps: '', result: '' };
          return {
            essayAnswers: {
              ...state.essayAnswers,
              [essayId]: {
                ...prevEssay,
                [subId]: {
                  ...prevSub,
                  [field]: value,
                },
              },
            },
          };
        }),
      finalizeEssayScore: (essayId, score) =>
        set((state) => ({
          essayScores: { ...state.essayScores, [essayId]: score },
        })),
      resetAllQuiz: () =>
        set((state) => ({
          mcqAnswers: {},
          shortAnswers: {},
          essayAnswers: {},
          essayScores: {},
          activeQuizIndex: 0,
          quizSessionSeed: state.quizSessionSeed + 1,
        })),
    }),
    {
      name: 'dhawuh-ngarsa-dalem-storage-v1',
      partialize: (state) => ({
        selectedAvatarId: state.selectedAvatarId,
        selectedVehicle: state.selectedVehicle,
        visitedPoints: state.visitedPoints,
        mcqAnswers: state.mcqAnswers,
        shortAnswers: state.shortAnswers,
        essayAnswers: state.essayAnswers,
        essayScores: state.essayScores,
      }),
    }
  )
);
