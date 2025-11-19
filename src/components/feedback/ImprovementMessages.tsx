import React from 'react';
import { Card } from '../ui/Card';
import { TrendingUp, TrendingDown, Target, Zap, Award, Lightbulb } from 'lucide-react';

export interface ImprovementMessage {
  id: string;
  type: 'improvement' | 'achievement' | 'encouragement' | 'suggestion';
  message: string;
  emoji: string;
  timestamp: string;
  cluster?: 'active' | 'moderate' | 'passive';
}

interface ImprovementMessagesProps {
  messages: ImprovementMessage[];
  currentCluster?: 'active' | 'moderate' | 'passive';
}

export const ImprovementMessages: React.FC<ImprovementMessagesProps> = ({
  messages,
  currentCluster
}) => {
  const getMessageIcon = (type: string) => {
    switch (type) {
      case 'improvement':
        return <TrendingUp className="h-5 w-5 text-green-600" />;
      case 'achievement':
        return <Award className="h-5 w-5 text-yellow-600" />;
      case 'encouragement':
        return <Zap className="h-5 w-5 text-blue-600" />;
      case 'suggestion':
        return <Lightbulb className="h-5 w-5 text-purple-600" />;
      default:
        return <Target className="h-5 w-5 text-gray-600" />;
    }
  };

  const getMessageColor = (type: string) => {
    switch (type) {
      case 'improvement':
        return 'bg-green-50 border-green-200';
      case 'achievement':
        return 'bg-yellow-50 border-yellow-200';
      case 'encouragement':
        return 'bg-blue-50 border-blue-200';
      case 'suggestion':
        return 'bg-purple-50 border-purple-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  // Generate dynamic messages based on cluster
  const generateClusterMessage = (): ImprovementMessage | null => {
    if (!currentCluster) return null;

    const clusterMessages = {
      active: {
        message: "Excellent! You're maintaining high engagement. Keep up the great work! 🎯",
        emoji: '⚡',
        type: 'achievement' as const
      },
      moderate: {
        message: "You're doing well! Try to respond a bit faster to improve your engagement score. 📈",
        emoji: '💪',
        type: 'encouragement' as const
      },
      passive: {
        message: "Let's boost your engagement! Try answering questions more quickly. You've got this! 💪",
        emoji: '🚀',
        type: 'suggestion' as const
      }
    };

    const msg = clusterMessages[currentCluster];
    return {
      id: 'cluster-current',
      ...msg,
      timestamp: 'Just now',
      cluster: currentCluster
    };
  };

  const allMessages = [
    ...(generateClusterMessage() ? [generateClusterMessage()!] : []),
    ...messages
  ].slice(0, 5); // Show max 5 messages

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          💬 Improvement Messages
        </h3>
        <span className="text-xs text-gray-500">Real-time feedback</span>
      </div>

      <div className="space-y-3">
        {allMessages.map((message) => (
          <div
            key={message.id}
            className={`p-4 rounded-lg border ${getMessageColor(message.type)} transition-all hover:shadow-sm`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-0.5">
                {getMessageIcon(message.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-xl">{message.emoji}</span>
                  <p className="text-sm font-medium text-gray-900">
                    {message.message}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">{message.timestamp}</span>
                  {message.cluster && (
                    <span className="text-xs px-2 py-1 bg-white rounded-full text-gray-600">
                      {message.cluster.toUpperCase()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {allMessages.length === 0 && (
        <div className="text-center py-6 text-gray-500">
          <Lightbulb className="h-8 w-8 mx-auto mb-2 text-gray-300" />
          <p className="text-sm">No messages yet</p>
          <p className="text-xs mt-1">Keep participating to receive personalized feedback!</p>
        </div>
      )}
    </Card>
  );
};


