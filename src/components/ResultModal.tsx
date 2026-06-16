import { Trophy, RefreshCw, Clock, Footprints } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { useGameTimer } from '@/hooks/useGameTimer';

export function ResultModal() {
  const isGameComplete = useGameStore((state) => state.isGameComplete);
  const moves = useGameStore((state) => state.moves);
  const resetGame = useGameStore((state) => state.resetGame);
  const { formattedTime } = useGameTimer();

  if (!isGameComplete) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl animate-bounceIn">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <Trophy className="w-10 h-10 text-white" />
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            恭喜通关！🎉
          </h2>
          <p className="text-gray-500 mb-6">你成功配对了所有卡片</p>

          <div className="flex gap-4 justify-center mb-8">
            <div className="flex flex-col items-center px-6 py-4 bg-orange-50 rounded-2xl">
              <Footprints className="w-6 h-6 text-orange-500 mb-2" />
              <span className="text-2xl font-bold text-gray-800">{moves}</span>
              <span className="text-sm text-gray-500">步数</span>
            </div>
            <div className="flex flex-col items-center px-6 py-4 bg-orange-50 rounded-2xl">
              <Clock className="w-6 h-6 text-orange-500 mb-2" />
              <span className="text-2xl font-bold text-gray-800">{formattedTime}</span>
              <span className="text-sm text-gray-500">用时</span>
            </div>
          </div>

          <button
            onClick={resetGame}
            className="w-full py-4 px-6 bg-gradient-to-r from-orange-400 to-amber-500 text-white font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            再来一局
          </button>
        </div>
      </div>
    </div>
  );
}
