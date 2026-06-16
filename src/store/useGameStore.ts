import { create } from 'zustand';
import { Card, GameState, GameActions } from '@/types/game';
import { shuffleArray, EMOJIS } from '@/utils/shuffle';

const createCards = (): Card[] => {
  const pairedEmojis = [...EMOJIS, ...EMOJIS];
  const shuffled = shuffleArray(pairedEmojis);
  return shuffled.map((emoji, index) => ({
    id: index,
    emoji,
    isFlipped: false,
    isMatched: false,
  }));
};

type Store = GameState & GameActions;

export const useGameStore = create<Store>((set, get) => ({
  cards: [],
  flippedCards: [],
  moves: 0,
  isGameStarted: false,
  isGameComplete: false,
  startTime: null,
  elapsedTime: 0,

  initializeGame: () => {
    set({
      cards: createCards(),
      flippedCards: [],
      moves: 0,
      isGameStarted: false,
      isGameComplete: false,
      startTime: null,
      elapsedTime: 0,
    });
  },

  flipCard: (id: number) => {
    const state = get();
    
    if (state.flippedCards.length >= 2) return;
    
    const card = state.cards.find((c) => c.id === id);
    if (!card || card.isFlipped || card.isMatched) return;

    const newCards = state.cards.map((c) =>
      c.id === id ? { ...c, isFlipped: true } : c
    );

    const newFlippedCards = [...state.flippedCards, id];
    const isFirstFlip = !state.isGameStarted;

    set({
      cards: newCards,
      flippedCards: newFlippedCards,
      isGameStarted: isFirstFlip ? true : state.isGameStarted,
      startTime: isFirstFlip ? Date.now() : state.startTime,
    });

    if (newFlippedCards.length === 2) {
      set((state) => ({ moves: state.moves + 1 }));
      setTimeout(() => {
        get().checkMatch();
      }, 1000);
    }
  },

  checkMatch: () => {
    const state = get();
    const [firstId, secondId] = state.flippedCards;
    const firstCard = state.cards.find((c) => c.id === firstId);
    const secondCard = state.cards.find((c) => c.id === secondId);

    if (!firstCard || !secondCard) return;

    const isMatch = firstCard.emoji === secondCard.emoji;

    const newCards = state.cards.map((c) => {
      if (c.id === firstId || c.id === secondId) {
        return isMatch
          ? { ...c, isMatched: true }
          : { ...c, isFlipped: false };
      }
      return c;
    });

    const allMatched = newCards.every((c) => c.isMatched);

    set({
      cards: newCards,
      flippedCards: [],
      isGameComplete: allMatched,
    });

    if (allMatched && state.startTime) {
      set({ elapsedTime: Math.floor((Date.now() - state.startTime) / 1000) });
    }
  },

  resetGame: () => {
    get().initializeGame();
  },

  setElapsedTime: (time: number) => {
    set({ elapsedTime: time });
  },
}));
