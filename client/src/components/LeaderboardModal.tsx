import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Trophy, X } from 'lucide-react';
import { generateDailyLeaderboard, isNewDay } from '@/lib/leaderboardUtils';

interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
}

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Convert full leaderboard data to simplified format for modal
const convertToModalFormat = (data: any[]): LeaderboardEntry[] => {
  return data.map(entry => ({
    rank: entry.rank,
    username: entry.username,
    score: entry.score
  }));
};

export default function LeaderboardModal({ isOpen, onClose }: LeaderboardModalProps) {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastRegeneration, setLastRegeneration] = useState<number>(Date.now());

  // Generate initial data when modal opens
  useEffect(() => {
    if (isOpen) {
      setLeaderboardData(convertToModalFormat(generateDailyLeaderboard(20)));
      setLastRegeneration(Date.now());
    }
  }, [isOpen]);

  // Check for daily regeneration
  useEffect(() => {
    if (!isOpen) return;

    const checkRegeneration = () => {
      if (isNewDay(lastRegeneration)) {
        setIsUpdating(true);
        setLeaderboardData(convertToModalFormat(generateDailyLeaderboard(20)));
        setLastRegeneration(Date.now());
        setTimeout(() => setIsUpdating(false), 500);
      }
    };

    // Check immediately when modal opens
    checkRegeneration();

    // Check every hour to see if it's a new day
    const checkInterval = setInterval(checkRegeneration, 60 * 60 * 1000);

    return () => clearInterval(checkInterval);
  }, [isOpen, lastRegeneration]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'text-yellow-400';
      case 2: return 'text-gray-300';
      case 3: return 'text-orange-400';
      default: return 'text-white';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-yellow-400 text-white max-w-2xl w-full mx-4 rounded-2xl shadow-2xl [&>button]:hidden max-h-[80vh] overflow-hidden">
        {/* Header */}
        <DialogHeader className="pb-4 border-b-2 border-yellow-400/50">
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-3 font-retro text-2xl text-yellow-300 tracking-wide">
              <Trophy className="w-7 h-7" />
              Full Leaderboard
              {isUpdating && (
                <div className="flex items-center gap-2 text-green-400 text-sm">
                  <div className="w-3 h-3 border-2 border-green-400/30 border-t-green-400 rounded-full animate-spin"></div>
                  Updating...
                </div>
              )}
            </DialogTitle>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors border-2 border-gray-500 hover:border-yellow-400 bg-gray-800"
            >
              <X className="w-5 h-5 text-gray-300 hover:text-yellow-300" />
            </button>
          </div>
        </DialogHeader>
        
        {/* Leaderboard Content */}
        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
          {leaderboardData.map((entry) => (
            <div 
              key={`${entry.username}-${entry.rank}`}
              className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all duration-300 ${
                entry.rank <= 3 
                  ? 'bg-gradient-to-r from-yellow-900/20 to-yellow-800/10 border-yellow-400/30' 
                  : 'bg-gray-700/30 border-gray-600/30 hover:border-gray-500/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`text-lg font-retro font-bold ${getRankColor(entry.rank)}`}>
                  {getRankIcon(entry.rank)}
                </div>
                <div className="font-retro text-white text-sm truncate max-w-[200px]">
                  {entry.username}
                </div>
              </div>
              <div className="font-retro text-green-400 font-bold text-sm">
                ${entry.score.toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t-2 border-yellow-400/30">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-400 font-retro">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Live Updates
            </div>
            <div className="text-gray-400 font-retro">
              {leaderboardData.length} players
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
