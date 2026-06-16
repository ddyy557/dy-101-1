import { useEffect } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { GameBoard } from '@/components/GameBoard';
import { StatusBar } from '@/components/StatusBar';
import { ResultModal } from '@/components/ResultModal';

export default function Home() {
  const initializeGame = useGameStore((state) => state.initializeGame);
  const resetGame = useGameStore((state) => state.resetGame);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-amber-500 animate-float" />
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 bg-clip-text text-transparent">
              记忆翻牌大挑战
            </h1>
            <Sparkles className="w-6 h-6 text-rose-500 animate-float" style={{ animationDelay: '0.5s' }} />
          </div>
          <p className="text-gray-500 text-sm md:text-base">
            翻开卡片，找到配对的表情符号吧！🎴
          </p>
        </div>

        <div className="mb-6">
          <StatusBar />
        </div>

        <div className="mb-6">
          <GameBoard />
        </div>

        <div className="flex justify-center">
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-6 py-3 bg-white text-orange-500 font-semibold rounded-2xl shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-orange-100"
          >
            <RefreshCw className="w-5 h-5" />
            再来一局
          </button>
        </div>

        <div className="mt-8 text-center text-gray-400 text-xs">
          <p>💡 小提示：记住每张卡片的位置，用最少的步数完成配对！</p>
        </div>
      </div>

      <ResultModal />
    </div>
  );
}
