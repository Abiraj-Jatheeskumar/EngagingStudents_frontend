import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Trophy, Medal, Award, Star, Zap, Target, Clock } from 'lucide-react';

export interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  engagementScore: number;
  correctAnswers: number;
  totalAnswers: number;
  averageResponseTime: number;
  cluster: 'active' | 'moderate' | 'passive';
  achievements: string[];
}

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentStudentId?: string;
  showEmojis?: boolean;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  entries,
  currentStudentId,
  showEmojis = true
}) => {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-6 w-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
    if (rank === 3) return <Award className="h-6 w-6 text-orange-500" />;
    return <span className="text-gray-500 font-bold">{rank}</span>;
  };

  const getRankEmoji = (rank: number) => {
    if (rank === 1) return '🏆';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    if (rank <= 5) return '⭐';
    if (rank <= 10) return '🎯';
    return '📊';
  };

  const getClusterBadge = (cluster: string) => {
    const config = {
      active: { color: 'bg-green-100 text-green-800', emoji: '⚡' },
      moderate: { color: 'bg-blue-100 text-blue-800', emoji: '📈' },
      passive: { color: 'bg-yellow-100 text-yellow-800', emoji: '💪' }
    };
    const c = config[cluster as keyof typeof config] || config.moderate;
    return (
      <Badge className={c.color} size="sm">
        {showEmojis && c.emoji} {cluster.toUpperCase()}
      </Badge>
    );
  };

  const getAchievementEmojis = (achievements: string[]) => {
    const emojiMap: Record<string, string> = {
      'Quick Responder': '⚡',
      'Perfect Score': '💯',
      'Active Participant': '🎯',
      'Consistent': '📊',
      'Improving': '📈',
      'Top Performer': '🏆'
    };
    return achievements.map(ach => emojiMap[ach] || '⭐').join(' ');
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          {showEmojis && '🏆 '}Leaderboard
        </h3>
        <Badge variant="info" size="sm">Live Updates</Badge>
      </div>

      <div className="space-y-3">
        {entries.map((entry) => {
          const isCurrentUser = entry.studentId === currentStudentId;
          const accuracy = entry.totalAnswers > 0 
            ? ((entry.correctAnswers / entry.totalAnswers) * 100).toFixed(0)
            : '0';

          return (
            <div
              key={entry.studentId}
              className={`
                p-4 rounded-lg border-2 transition-all
                ${isCurrentUser 
                  ? 'bg-indigo-50 border-indigo-300 shadow-md' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <div className="flex items-center justify-between">
                {/* Rank */}
                <div className="flex items-center space-x-3 min-w-[60px]">
                  {getRankIcon(entry.rank)}
                  {showEmojis && (
                    <span className="text-xl">{getRankEmoji(entry.rank)}</span>
                  )}
                </div>

                {/* Student Info */}
                <div className="flex-1 ml-4">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`font-semibold ${isCurrentUser ? 'text-indigo-900' : 'text-gray-900'}`}>
                      {entry.studentName}
                      {isCurrentUser && ' (You)'}
                    </span>
                    {getClusterBadge(entry.cluster)}
                  </div>
                  
                  {/* Stats */}
                  <div className="flex items-center space-x-4 text-sm text-gray-600 mt-2">
                    <div className="flex items-center space-x-1">
                      <Target className="h-4 w-4" />
                      <span>{accuracy}% accuracy</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{entry.averageResponseTime.toFixed(1)}s avg</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Zap className="h-4 w-4" />
                      <span>{entry.engagementScore}% engaged</span>
                    </div>
                  </div>

                  {/* Achievements */}
                  {entry.achievements.length > 0 && showEmojis && (
                    <div className="flex items-center space-x-1 mt-2">
                      <span className="text-xs text-gray-500">Achievements:</span>
                      <span className="text-lg">{getAchievementEmojis(entry.achievements)}</span>
                    </div>
                  )}
                </div>

                {/* Engagement Score */}
                <div className="text-right min-w-[80px]">
                  <div className={`text-2xl font-bold ${isCurrentUser ? 'text-indigo-600' : 'text-gray-700'}`}>
                    {entry.engagementScore}
                  </div>
                  <div className="text-xs text-gray-500">points</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {entries.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Trophy className="h-12 w-12 mx-auto mb-2 text-gray-300" />
          <p>No leaderboard data yet</p>
          <p className="text-sm mt-1">Start answering questions to appear on the leaderboard!</p>
        </div>
      )}
    </Card>
  );
};


