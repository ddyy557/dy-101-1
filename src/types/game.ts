export interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedCards: number[];
  moves: number;
  isGameStarted: boolean;
  isGameComplete: boolean;
  startTime: number | null;
  elapsedTime: number;
}

export interface GameActions {
  initializeGame: () => void;
  flipCard: (id: number) => void;
  checkMatch: () => void;
  resetGame: () => void;
  setElapsedTime: (time: number) => void;
}
