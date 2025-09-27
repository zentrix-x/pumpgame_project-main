import { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import { generateTopThree, isNewDay, getTimeUntilNextDay } from '@/lib/leaderboardUtils';

interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  baseScore: number;
  moneyPerMinute: number;
  lastUpdate: number;
}

interface LeaderboardProps {
  onViewFull: () => void;
}

export default function Leaderboard({ onViewFull }: LeaderboardProps) {
  const [topThree, setTopThree] = useState<LeaderboardEntry[]>([]);
  const [lastRegeneration, setLastRegeneration] = useState<number>(Date.now());

  // Generate initial data
  useEffect(() => {
    setTopThree(generateTopThree());
    setLastRegeneration(Date.now());
  }, []);

  // Check for daily regeneration and update timer
  useEffect(() => {
    const checkRegeneration = () => {
      if (isNewDay(lastRegeneration)) {
        setTopThree(generateTopThree());
        setLastRegeneration(Date.now());
      }
    };

    // Check immediately
    checkRegeneration();

    // Check every hour to see if it's a new day
    const checkInterval = setInterval(checkRegeneration, 60 * 60 * 1000); // Check every hour

    return () => clearInterval(checkInterval);
  }, [lastRegeneration]);

  // Update scores gradually every second
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setTopThree(prevTopThree => {
        const now = Date.now();
        return prevTopThree.map(entry => {
          const timePassed = (now - entry.lastUpdate) / 1000 / 60; // Convert to minutes
          const moneyGained = timePassed * entry.moneyPerMinute;
          const newScore = Math.floor(entry.baseScore + moneyGained);
          
          return {
            ...entry,
            score: newScore,
            lastUpdate: now
          };
        }).sort((a, b) => b.score - a.score).map((entry, index) => ({
          ...entry,
          rank: index + 1
        }));
      });
    }, 1000); // Update every second

    return () => clearInterval(updateInterval);
  }, []);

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
    <div className="bg-gray-800 p-3 border-2 border-gray-600 flex flex-col self-start">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-yellow-400 text-sm font-retro flex items-center">
          <Trophy className="w-4 h-4 mr-1" />
          Leaderboard
        </h3>
      </div>
      
      <div className="text-white text-xs space-y-1 font-retro mb-3">
        {topThree.map((entry) => (
          <div key={`${entry.username}-${entry.rank}`} className="flex justify-between items-center">
            <span className="truncate flex items-center gap-1">
              <span className={getRankColor(entry.rank)}>{getRankIcon(entry.rank)}</span>
              <span className="truncate max-w-[100px]">{entry.username}</span>
            </span>
            <span style={{color: '#53d493'}}>${entry.score.toLocaleString()}</span>
          </div>
        ))}
      </div>
      
      <button 
        onClick={onViewFull}
        className="bg-gray-700 text-white px-2 py-1 text-sm border-2 border-gray-600 hover:bg-gray-600 font-retro w-full transition-colors"
      >
        View Full Board
      </button>
    </div>
  );
}
