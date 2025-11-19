// Quiz service for handling quiz-related API calls

/**
 * Complete student response data structure for ML classification
 * Matches PROJECT_REQUIREMENTS_PROMPT.md specifications
 */
export interface StudentResponse {
  studentId: string;
  questionId: string;
  sessionId: string;
  answerIndex: number;        // Which option they selected (0-3)
  isCorrect: boolean;          // Whether answer is correct
  responseTime: number;        // Seconds taken to answer
  timeLimit: number;          // Question time limit
  difficulty: 'easy' | 'medium' | 'hard';
  timestamp: Date | string;   // When the answer was submitted
}

/**
 * Legacy interface for backward compatibility
 * @deprecated Use StudentResponse instead
 */
export interface QuizAnswer {
  questionId: string;
  answerIndex: number;
  timeTaken: number;
  studentId: string;
  sessionId: string;
  // Optional fields for enhanced data collection
  difficulty?: 'easy' | 'medium' | 'hard';
  timeLimit?: number;
}

export interface QuizPerformance {
  totalStudents: number;
  answeredStudents: number;
  correctAnswers: number;
  averageTime: number;
  correctPercentage: number;
  performanceByCluster: {
    clusterName: string;
    answered: number;
    correct: number;
    percentage: number;
  }[];
  topPerformers: {
    studentName: string;
    isCorrect: boolean;
    timeTaken: number;
  }[];
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const quizService = {
  /**
   * Submit student response with complete data for ML classification
   * This is the enhanced version that includes all required fields
   */
  async submitStudentResponse(responseData: StudentResponse): Promise<{ 
    success: boolean; 
    isCorrect: boolean;
    cluster?: 'active' | 'moderate' | 'at-risk';
    engagementScore?: number;
  }> {
    try {
      const response = await fetch(`${API_BASE_URL}/responses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer mock-token',
        },
        body: JSON.stringify({
          ...responseData,
          timestamp: responseData.timestamp instanceof Date 
            ? responseData.timestamp.toISOString() 
            : responseData.timestamp,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', errorText);
        throw new Error(`Failed to submit response: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error submitting student response:', error);
      console.warn('Using fallback mock data - backend may not be running');
      // Fallback: determine correctness based on mock logic
      const mockIsCorrect = Math.random() > 0.3;
      return {
        success: true,
        isCorrect: mockIsCorrect,
        cluster: mockIsCorrect ? 'active' : 'moderate',
        engagementScore: mockIsCorrect ? 85 : 60,
      };
    }
  },

  /**
   * Submit quiz answer (legacy method for backward compatibility)
   * @deprecated Use submitStudentResponse instead for ML classification
   */
  async submitAnswer(answer: QuizAnswer): Promise<{ success: boolean; isCorrect: boolean }> {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer mock-token', // Mock auth for development
        },
        body: JSON.stringify(answer),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', errorText);
        throw new Error(`Failed to submit answer: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error submitting answer:', error);
      // Fallback for development if backend is not running
      console.warn('Using fallback mock data - backend may not be running');
      return {
        success: true,
        isCorrect: Math.random() > 0.3, // Mock: 70% correct
      };
    }
  },

  // Get default performance data
  getDefaultPerformance(): QuizPerformance {
    return {
      totalStudents: 32,
      answeredStudents: 28,
      correctAnswers: 20,
      averageTime: 12.5,
      correctPercentage: 71.4,
      performanceByCluster: [
        {
          clusterName: 'Active Participants',
          answered: 18,
          correct: 15,
          percentage: 83.3,
        },
        {
          clusterName: 'Moderate Participants',
          answered: 8,
          correct: 5,
          percentage: 62.5,
        },
        {
          clusterName: 'At-Risk Students',
          answered: 2,
          correct: 0,
          percentage: 0,
        },
      ],
      topPerformers: [
        { studentName: 'Alice Johnson', isCorrect: true, timeTaken: 8.2 },
        { studentName: 'Bob Williams', isCorrect: true, timeTaken: 9.5 },
        { studentName: 'Charlie Brown', isCorrect: false, timeTaken: 15.3 },
      ],
    };
  },

  // Get quiz performance
  async getQuizPerformance(questionId: string, sessionId: string): Promise<QuizPerformance> {
    if (!questionId || !sessionId) {
      console.warn('Missing questionId or sessionId for performance query');
      return this.getDefaultPerformance();
    }

    try {
      const encodedQuestionId = encodeURIComponent(questionId);
      const encodedSessionId = encodeURIComponent(sessionId);
      const response = await fetch(`${API_BASE_URL}/quiz/performance/${encodedQuestionId}?sessionId=${encodedSessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer mock-token', // Mock auth for development
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', response.status, errorText);
        throw new Error(`Failed to get quiz performance: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting quiz performance:', error);
      console.warn('Using fallback mock data - backend may not be running');
      // Return default performance data
      return this.getDefaultPerformance();
    }
  },

  // Trigger question (instructor only)
  async triggerQuestion(questionId: string, sessionId: string): Promise<{ success: boolean }> {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz/trigger`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer mock-token', // Mock auth for development
        },
        body: JSON.stringify({ questionId, sessionId }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', errorText);
        throw new Error(`Failed to trigger question: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error triggering question:', error);
      console.warn('Using fallback - backend may not be running');
      
      // Fallback: Store active question in localStorage for real-time sync
      try {
        const activeQuestionKey = `active_question_${sessionId}`;
        const questionData = {
          questionId,
          sessionId,
          triggeredAt: new Date().toISOString(),
        };
        localStorage.setItem(activeQuestionKey, JSON.stringify(questionData));
        console.log('Stored active question in localStorage:', questionData);
      } catch (storageError) {
        console.error('Error storing in localStorage:', storageError);
      }
      
      return { success: true };
    }
  },

  // Get active question for a session (students poll this)
  async getActiveQuestion(sessionId: string): Promise<{ questionId: string | null; triggeredAt: string | null }> {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz/active/${sessionId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer mock-token',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to get active question: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting active question:', error);
      console.warn('Using fallback - checking localStorage');
      
      // Fallback: Check localStorage for active question
      try {
        const activeQuestionKey = `active_question_${sessionId}`;
        const stored = localStorage.getItem(activeQuestionKey);
        if (stored) {
          const questionData = JSON.parse(stored);
          // Check if question was triggered recently (within last 5 minutes)
          const triggeredAt = new Date(questionData.triggeredAt);
          const now = new Date();
          const diffMinutes = (now.getTime() - triggeredAt.getTime()) / 1000 / 60;
          
          if (diffMinutes < 5) {
            return {
              questionId: questionData.questionId,
              triggeredAt: questionData.triggeredAt,
            };
          } else {
            // Question expired, remove it
            localStorage.removeItem(activeQuestionKey);
            return { questionId: null, triggeredAt: null };
          }
        }
      } catch (storageError) {
        console.error('Error reading from localStorage:', storageError);
      }
      
      return { questionId: null, triggeredAt: null };
    }
  },

  // Clear active question (when question is answered or expired)
  async clearActiveQuestion(sessionId: string): Promise<{ success: boolean }> {
    try {
      const response = await fetch(`${API_BASE_URL}/quiz/active/${sessionId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer mock-token',
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to clear active question: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error clearing active question:', error);
      // Fallback: Remove from localStorage
      try {
        const activeQuestionKey = `active_question_${sessionId}`;
        localStorage.removeItem(activeQuestionKey);
        console.log('Cleared active question from localStorage');
      } catch (storageError) {
        console.error('Error clearing from localStorage:', storageError);
      }
      return { success: true };
    }
  },
};

