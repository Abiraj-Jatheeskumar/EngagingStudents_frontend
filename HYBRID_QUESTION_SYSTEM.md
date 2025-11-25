# Hybrid Question System - Implementation Plan

## Overview

The system supports **TWO types of questions** working together:

1. **Manual Questions** - Instructor-controlled
2. **Automatic Adaptive Questions** - ML-driven, engagement-based

## System Architecture

### Question Types Comparison

| Feature | Manual Questions | Auto Questions |
|---------|-----------------|----------------|
| **Trigger** | Instructor clicks "Push Question" | System timer (background) |
| **Recipients** | ALL students | Individual students by engagement |
| **Frequency** | Instructor decides | Based on engagement level |
| **Purpose** | Check overall understanding | Keep individuals engaged |
| **Difficulty** | Adaptive by cluster | Adaptive by individual |
| **Timing** | During natural breaks | Continuous background |

## How They Work Together

### Example Timeline:

```
10:00 - Class starts
10:05 - 🤖 Auto-question → Low-engagement students (3 students)
10:10 - 👨‍🏫 Manual question → ALL students (25 students)
10:12 - 🤖 Auto-question → Low-engagement students (5 students)
10:15 - 🤖 Auto-question → Medium-engagement students (8 students)
10:20 - 👨‍🏫 Manual question → ALL students (25 students)
10:25 - 🤖 Auto-question → Low-engagement students (4 students)
10:30 - 🤖 Auto-question → High-engagement students (12 students)
```

## Backend Implementation

### 1. Question Queue System

```javascript
// Question types
const QUESTION_TYPES = {
  MANUAL: 'manual',      // Instructor-pushed
  AUTO: 'auto'           // System-generated
};

// Question object structure
{
  id: 'q123',
  type: 'manual' | 'auto',
  question: 'What is photosynthesis?',
  options: ['A', 'B', 'C', 'D'],
  correctAnswer: 'A',
  difficulty: 'easy' | 'medium' | 'hard',
  targetStudents: ['student1', 'student2'], // or 'all'
  sentAt: timestamp,
  expiresAt: timestamp
}
```

### 2. Auto-Question Timer

```javascript
// Background service
class AutoQuestionService {
  constructor(sessionId) {
    this.sessionId = sessionId;
    this.timer = null;
  }

  start() {
    // Check every minute
    this.timer = setInterval(() => {
      this.checkAndSendQuestions();
    }, 60000);
  }

  async checkAndSendQuestions() {
    const students = await getStudentsInSession(this.sessionId);
    
    for (const student of students) {
      const shouldSendQuestion = this.shouldSendAutoQuestion(student);
      
      if (shouldSendQuestion) {
        const question = await this.generateQuestion(student);
        await this.sendQuestion(student.id, question);
      }
    }
  }

  shouldSendAutoQuestion(student) {
    const timeSinceLast = Date.now() - student.lastAutoQuestionTime;
    const interval = this.getIntervalForEngagement(student.engagementLevel);
    
    return timeSinceLast >= interval;
  }

  getIntervalForEngagement(level) {
    const intervals = {
      'red': 5 * 60 * 1000,    // 5 minutes
      'yellow': 10 * 60 * 1000, // 10 minutes
      'green': 15 * 60 * 1000   // 15 minutes
    };
    return intervals[level] || 10 * 60 * 1000;
  }

  async generateQuestion(student) {
    // Use ML model to generate appropriate question
    const difficulty = this.getDifficultyForEngagement(student.engagementLevel);
    return await questionGenerator.generate({
      difficulty,
      topic: getCurrentTopic(this.sessionId),
      previousQuestions: student.answeredQuestions
    });
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
}
```

### 3. Manual Question Handler

```javascript
// API endpoint
app.post('/api/sessions/:sessionId/questions/push', async (req, res) => {
  const { sessionId } = req.params;
  const { questionId } = req.body;
  
  // Get all students in session
  const students = await getStudentsInSession(sessionId);
  
  // Get engagement clusters
  const clusters = await getEngagementClusters(sessionId);
  
  // Send different difficulty to each cluster
  for (const cluster of clusters) {
    const difficulty = getDifficultyForCluster(cluster.level);
    const question = await getQuestionVariant(questionId, difficulty);
    
    // Send to all students in this cluster
    for (const studentId of cluster.students) {
      await sendQuestion(studentId, {
        ...question,
        type: 'manual',
        sentAt: Date.now()
      });
    }
  }
  
  res.json({ success: true, sentTo: students.length });
});
```

## Frontend Implementation

### Student View - Question Display

```tsx
// LiveSession.tsx - Student view

const [manualQuestion, setManualQuestion] = useState(null);
const [autoQuestion, setAutoQuestion] = useState(null);

// Listen for both types of questions
useEffect(() => {
  const handleNewQuestion = (question) => {
    if (question.type === 'manual') {
      setManualQuestion(question);
      // Show prominently - instructor wants everyone to answer
      showNotification('Instructor Question!', 'high-priority');
    } else {
      setAutoQuestion(question);
      // Show less prominently - personal engagement check
      showNotification('Quick Check!', 'normal');
    }
  };
  
  socket.on('new-question', handleNewQuestion);
  return () => socket.off('new-question', handleNewQuestion);
}, []);

// Display priority: Manual questions take precedence
return (
  <div>
    {manualQuestion && (
      <Card className="mb-4 border-4 border-blue-500">
        <div className="bg-blue-100 p-2">
          <Badge variant="primary">Instructor Question - Answer Now!</Badge>
        </div>
        <QuestionDisplay question={manualQuestion} priority="high" />
      </Card>
    )}
    
    {autoQuestion && !manualQuestion && (
      <Card className="mb-4 border-2 border-gray-300">
        <div className="bg-gray-100 p-2">
          <Badge variant="secondary">Quick Engagement Check</Badge>
        </div>
        <QuestionDisplay question={autoQuestion} priority="normal" />
      </Card>
    )}
  </div>
);
```

### Instructor Dashboard - Controls

```tsx
// Instructor controls for both question types

<Card>
  <CardHeader>
    <h3>Question Management</h3>
  </CardHeader>
  <CardContent>
    {/* Manual Questions */}
    <div className="mb-6">
      <h4 className="font-bold mb-2">Manual Questions</h4>
      <Button onClick={handlePushQuestion}>
        Push Question to All Students
      </Button>
      <p className="text-sm text-gray-600 mt-2">
        Sent to all students with adaptive difficulty
      </p>
    </div>
    
    {/* Auto Questions */}
    <div>
      <h4 className="font-bold mb-2">Automatic Questions</h4>
      <div className="space-y-2">
        <label className="flex items-center">
          <input 
            type="checkbox" 
            checked={autoQuestionsEnabled}
            onChange={(e) => setAutoQuestionsEnabled(e.target.checked)}
          />
          <span className="ml-2">Enable automatic questions</span>
        </label>
        
        {autoQuestionsEnabled && (
          <div className="ml-6 space-y-2">
            <div>
              <label>Low Engagement: Every</label>
              <select value={lowInterval} onChange={...}>
                <option value="3">3 minutes</option>
                <option value="5">5 minutes</option>
                <option value="10">10 minutes</option>
              </select>
            </div>
            <div>
              <label>Medium Engagement: Every</label>
              <select value={mediumInterval} onChange={...}>
                <option value="10">10 minutes</option>
                <option value="15">15 minutes</option>
              </select>
            </div>
            <div>
              <label>High Engagement: Every</label>
              <select value={highInterval} onChange={...}>
                <option value="15">15 minutes</option>
                <option value="20">20 minutes</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
    
    {/* Activity Log */}
    <div className="mt-4 p-3 bg-gray-50 rounded">
      <h5 className="font-semibold mb-2">Recent Activity</h5>
      <div className="text-sm space-y-1">
        <div>🤖 Auto-question sent to 3 students (2 min ago)</div>
        <div>👨‍🏫 Manual question sent to all (5 min ago)</div>
        <div>🤖 Auto-question sent to 5 students (7 min ago)</div>
      </div>
    </div>
  </CardContent>
</Card>
```

## Conflict Resolution

### What if both types arrive at same time?

**Priority System:**
1. **Manual questions** always take precedence
2. **Auto-questions** are queued if manual question is active
3. **Auto-questions** are sent after manual question is answered
4. **Maximum 1 active question** per student at a time

```javascript
// Question queue manager
class StudentQuestionQueue {
  constructor(studentId) {
    this.studentId = studentId;
    this.activeQuestion = null;
    this.queuedQuestions = [];
  }

  addQuestion(question) {
    if (!this.activeQuestion) {
      this.activeQuestion = question;
      this.sendToStudent(question);
    } else if (question.type === 'manual') {
      // Manual questions interrupt auto-questions
      if (this.activeQuestion.type === 'auto') {
        this.queuedQuestions.unshift(this.activeQuestion);
        this.activeQuestion = question;
        this.sendToStudent(question);
      }
    } else {
      // Queue auto-questions
      this.queuedQuestions.push(question);
    }
  }

  onQuestionAnswered() {
    this.activeQuestion = null;
    if (this.queuedQuestions.length > 0) {
      const next = this.queuedQuestions.shift();
      this.addQuestion(next);
    }
  }
}
```

## Analytics & Monitoring

### Instructor Dashboard Metrics

```
┌─────────────────────────────────────────────┐
│  Question Activity (Last 30 min)            │
├─────────────────────────────────────────────┤
│  Manual Questions: 5                        │
│  ├─ Avg Response Rate: 92%                  │
│  └─ Avg Time: 45 seconds                    │
│                                             │
│  Auto Questions: 23                         │
│  ├─ Low Engagement: 12 questions            │
│  ├─ Medium Engagement: 8 questions          │
│  └─ High Engagement: 3 questions            │
│                                             │
│  Total Student Engagement: 87%              │
└─────────────────────────────────────────────┘
```

## Implementation Phases

### Phase 1: Manual Questions (Current)
- ✅ Instructor pushes questions
- ✅ Adaptive difficulty by cluster
- ✅ Real-time responses

### Phase 2: Auto-Question Infrastructure
- [ ] Background timer service
- [ ] Question queue system
- [ ] Conflict resolution
- [ ] Instructor controls

### Phase 3: ML Integration
- [ ] Question generation from slides
- [ ] Difficulty adaptation
- [ ] Topic tracking
- [ ] Performance prediction

### Phase 4: Advanced Features
- [ ] Pause auto-questions during important topics
- [ ] Student opt-out for auto-questions
- [ ] Question effectiveness analytics
- [ ] A/B testing different frequencies

## Benefits of Hybrid System

1. **Instructor Control**: Can check understanding at key moments
2. **Continuous Engagement**: Low-engagement students stay active
3. **Personalized**: Each student gets appropriate challenge
4. **Scalable**: Works for 10 or 100 students
5. **Data-Rich**: More response data for ML model
6. **Flexible**: Instructor can disable auto-questions anytime

## Next Steps

1. Implement Phase 2 backend (auto-question timer)
2. Add instructor controls to dashboard
3. Update student UI to handle both types
4. Test with mock data
5. Integrate ML model for question generation
