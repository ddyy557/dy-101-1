import { useGameStore } from '@/store/useGameStore';
import { Card } from './Card';

export function GameBoard() {
  const cards = useGameStore((state) => state.cards);
  const flipCard = useGameStore((state) => state.flipCard);

  return (
    <div className="grid grid-cols-4 gap-3 md:gap-4 p-4 md:p-6 bg-white/50 backdrop-blur-sm rounded-3xl shadow-inner">
      {cards.map((card) => (
        <Card key={card.id} card={card} onClick={() => flipCard(card.id)} />
      ))}
    </div>
  );
}
