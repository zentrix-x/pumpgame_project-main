// Leaderboard utility functions

interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  baseScore: number;
  moneyPerMinute: number;
  lastUpdate: number;
}

// Generate mock leaderboard data for top 3 players
export function generateTopThree(): LeaderboardEntry[] {
  const now = Date.now();
  const mockData = [
    { username: 'jay07', baseScore: 9500, moneyPerMinute: 25 },
    { username: 'ali786', baseScore: 8200, moneyPerMinute: 20 },
    { username: 'sam99', baseScore: 7800, moneyPerMinute: 18 }
  ];

  return mockData.map((entry, index) => ({
    rank: index + 1,
    username: entry.username,
    score: entry.baseScore,
    baseScore: entry.baseScore,
    moneyPerMinute: entry.moneyPerMinute,
    lastUpdate: now
  }));
}

// Generate mock leaderboard data for full leaderboard
export function generateDailyLeaderboard(count: number = 20): LeaderboardEntry[] {
  const now = Date.now();
  const mockData = [];
  
  // First, add the top 3 players (same as generateTopThree)
  const topThreeData = [
    { username: 'jay07', baseScore: 9500, moneyPerMinute: 25 },
    { username: 'ali786', baseScore: 8200, moneyPerMinute: 20 },
    { username: 'sam99', baseScore: 7800, moneyPerMinute: 18 }
  ];

  // Add remaining usernames
  const remainingUsernames = [
    'leo21', 'maxx', 'jenny_4', 'mikeo', 'zara_5', 'tomtom', 'vivi_x',
    'arjun2006', 'jenny_143', 'mohammed786', 'sarah_xoxo', 'david2004', 'priya_07', 'johnny99', 'nisha2005', 'rohit123', 'emily_01',
    'jayjay07', 'ali_xoxo', 'sammy_99', 'leo_420', 'maxx_007', 'jenny_666', 'mikeo_69', 'zara_xx', 'tommy2005', 'vivi_007'
  ];

  // Add top 3 players first
  for (let i = 0; i < 3; i++) {
    mockData.push({
      rank: i + 1,
      username: topThreeData[i].username,
      score: topThreeData[i].baseScore,
      baseScore: topThreeData[i].baseScore,
      moneyPerMinute: topThreeData[i].moneyPerMinute,
      lastUpdate: now
    });
  }

  // Add remaining players
  for (let i = 0; i < Math.min(count - 3, remainingUsernames.length); i++) {
    // Ensure scores are within $2000-$10000 range, but lower than top 3
    const baseScore = Math.max(2000, 7500 - (i * 250) + Math.random() * 200);
    const moneyPerMinute = Math.max(5, 15 - (i * 0.8) + Math.random() * 3);
    
    mockData.push({
      rank: i + 4,
      username: remainingUsernames[i],
      score: Math.floor(baseScore),
      baseScore: Math.floor(baseScore),
      moneyPerMinute: Math.floor(moneyPerMinute * 10) / 10,
      lastUpdate: now
    });
  }

  return mockData;
}

// Check if it's a new day since the last regeneration
export function isNewDay(lastRegeneration: number): boolean {
  const lastDate = new Date(lastRegeneration);
  const currentDate = new Date();
  
  return lastDate.getDate() !== currentDate.getDate() ||
         lastDate.getMonth() !== currentDate.getMonth() ||
         lastDate.getFullYear() !== currentDate.getFullYear();
}

// Get time until next day in milliseconds
export function getTimeUntilNextDay(): number {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  return tomorrow.getTime() - now.getTime();
}
