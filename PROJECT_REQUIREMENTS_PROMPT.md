# Project Requirements Prompt for Cursor AI

## Project Overview

I'm building a **Machine Learning-Driven Student Engagement System** for virtual learning platforms (Zoom-based classrooms). The system needs to:

1. **Collect real-time student behavioral data** during live quiz sessions
2. **Classify students into engagement clusters** using ML models
3. **Adaptively deliver questions** based on student classification

---

## Core Functionality Requirements

### 1. Data Collection System

**When:** During live sessions when instructor triggers questions

**What to Collect:**
- **Response Time** (in seconds): Time from question display to answer submission
- **Answer Correctness** (boolean): Whether the student's answer is correct or incorrect
- **Student ID**: Unique identifier for each student
- **Question ID**: Which question was answered
- **Session ID**: Which live session this occurred in
- **Timestamp**: When the answer was submitted
- **Question Difficulty**: easy, medium, or hard
- **Time Limit**: Maximum time allowed for the question

**Data Structure:**
```typescript
interface StudentResponse {
  studentId: string;
  questionId: string;
  sessionId: string;
  answerIndex: number;        // Which option they selected (0-3)
  isCorrect: boolean;          // Whether answer is correct
  responseTime: number;        // Seconds taken to answer
  timeLimit: number;          // Question time limit
  difficulty: 'easy' | 'medium' | 'hard';
  timestamp: Date;
}
```

**Where to Store:**
- Real-time database (Firebase/PostgreSQL) for persistence
- In-memory cache for real-time ML processing
- Historical data for model training

---

### 2. Machine Learning Classification System

**Objective:** Classify students into engagement clusters based on their behavioral patterns

**Engagement Clusters:**
1. **Active Participants** (High Engagement)
   - Fast response times
   - High correctness rate
   - Consistent participation

2. **Moderate Participants** (Medium Engagement)
   - Moderate response times
   - Moderate correctness rate
   - Occasional participation

3. **At-Risk Students** (Low Engagement)
   - Slow response times or timeouts
   - Low correctness rate
   - Infrequent participation

**ML Model Requirements:**
- **Input Features:**
  - Average response time (last N questions)
  - Correctness percentage (last N questions)
  - Response consistency (variance in response times)
  - Participation rate (questions answered / questions asked)
  - Trend analysis (improving/declining/stable)

- **Model Type:** Deep Learning (PyTorch/TensorFlow)
  - Neural Network classifier
  - Real-time inference capability
  - Retrainable with new data

- **Output:**
  - Cluster assignment (active/moderate/at-risk)
  - Confidence score
  - Engagement score (0-100)

**Classification Logic:**
```python
# Pseudocode
def classify_student(student_responses):
    features = extract_features(student_responses)
    # Features: avg_response_time, correctness_rate, participation_rate, etc.
    
    cluster = ml_model.predict(features)
    # Returns: 'active', 'moderate', or 'at-risk'
    
    return {
        'cluster': cluster,
        'confidence': confidence_score,
        'engagement_score': calculate_engagement_score(features)
    }
```

**When to Classify:**
- After each question answer
- Real-time updates during session
- Batch processing at session end

---

### 3. Adaptive Question Delivery System

**Objective:** Deliver questions tailored to each student's engagement cluster

**Question Selection Logic:**

1. **For Active Participants:**
   - More challenging questions (medium/hard difficulty)
   - Less frequent questions (to avoid over-engagement)
   - Advanced topics

2. **For Moderate Participants:**
   - Balanced difficulty (mix of easy/medium)
   - Regular frequency
   - Core concepts reinforcement

3. **For At-Risk Students:**
   - Easier questions (easy/medium difficulty)
   - More frequent questions (to re-engage)
   - Foundational concepts
   - Encouraging feedback

**Implementation:**
```typescript
function selectQuestionForStudent(
  studentCluster: 'active' | 'moderate' | 'at-risk',
  availableQuestions: Question[]
): Question {
  const filtered = availableQuestions.filter(q => {
    if (studentCluster === 'active') {
      return q.difficulty === 'medium' || q.difficulty === 'hard';
    } else if (studentCluster === 'moderate') {
      return q.difficulty === 'easy' || q.difficulty === 'medium';
    } else { // at-risk
      return q.difficulty === 'easy';
    }
  });
  
  // Select randomly or based on topic coverage
  return filtered[Math.floor(Math.random() * filtered.length)];
}
```

**Question Delivery:**
- Real-time during live sessions
- Personalized question bank per student
- Instructor can override and send general questions

---

## System Architecture

### Frontend (React/TypeScript)

**Student View:**
- Display questions when instructor triggers
- Track response time automatically
- Submit answers
- Show personalized feedback based on cluster

**Instructor View:**
- Trigger questions to all students or specific clusters
- View real-time engagement analytics
- See student clusters visualization
- Monitor participation rates

### Backend (Node.js/Python)

**API Endpoints Needed:**

1. **Data Collection:**
   ```
   POST /api/responses
   - Store student answer with response time
   - Trigger ML classification update
   ```

2. **ML Classification:**
   ```
   GET /api/students/:studentId/cluster
   - Get current cluster assignment
   - Get engagement score
   
   POST /api/classify
   - Trigger classification for a student
   - Update cluster assignment
   ```

3. **Question Delivery:**
   ```
   GET /api/students/:studentId/questions/recommended
   - Get personalized questions based on cluster
   
   POST /api/sessions/:sessionId/questions/trigger
   - Instructor triggers question
   - System selects appropriate questions per cluster
   ```

4. **Analytics:**
   ```
   GET /api/sessions/:sessionId/analytics
   - Get engagement clusters distribution
   - Get participation statistics
   - Get performance metrics
   ```

### ML Service (Python)

**Services:**
- Real-time classification service
- Model training pipeline
- Feature extraction
- Model evaluation

---

## Data Flow

```
1. Instructor triggers question
   ↓
2. Question displayed to all students
   ↓
3. Students answer (response time tracked)
   ↓
4. Answers submitted to backend
   ↓
5. Backend stores response data
   ↓
6. ML service classifies student into cluster
   ↓
7. Cluster assignment updated
   ↓
8. Next question selection based on cluster
   ↓
9. Personalized question delivered
```

---

## Key Features to Implement

### 1. Real-Time Response Tracking
- Start timer when question appears
- Stop timer when answer submitted
- Handle timeouts (no answer = slow response)

### 2. ML Classification Engine
- Feature extraction from response history
- Real-time inference
- Batch processing for accuracy
- Model retraining capability

### 3. Cluster Visualization
- Show distribution of students across clusters
- Real-time updates during session
- Historical trends

### 4. Adaptive Questioning
- Question bank with difficulty tags
- Cluster-based filtering
- Personalized delivery
- Instructor override option

### 5. Analytics Dashboard
- Engagement metrics
- Participation rates
- Performance trends
- Cluster evolution over time

---

## Technical Stack

**Frontend:**
- React + TypeScript
- Real-time updates (WebSocket/SSE)
- State management (Context API/Redux)

**Backend:**
- Node.js/Express OR Python/Flask
- Real-time database (Firebase/PostgreSQL)
- WebSocket for live updates

**ML Service:**
- Python
- PyTorch/TensorFlow
- Scikit-learn for preprocessing
- REST API for inference

**Data Storage:**
- PostgreSQL for structured data
- Redis for real-time cache
- File storage for ML models

---

## Implementation Priority

### Phase 1: Data Collection
1. ✅ Track response time in frontend
2. ✅ Store answer data with timestamps
3. ✅ Create response data structure
4. ✅ API endpoints for data submission

### Phase 2: ML Classification
1. ⏳ Feature extraction pipeline
2. ⏳ ML model development
3. ⏳ Real-time classification service
4. ⏳ Cluster assignment API

### Phase 3: Adaptive Questioning
1. ⏳ Question difficulty tagging
2. ⏳ Cluster-based question selection
3. ⏳ Personalized question delivery
4. ⏳ Instructor controls

### Phase 4: Analytics & Visualization
1. ⏳ Engagement dashboard
2. ⏳ Cluster visualization
3. ⏳ Performance metrics
4. ⏳ Historical trends

---

## Example Use Case

**Scenario:**
1. Instructor starts live session with 30 students
2. Instructor triggers question: "What is backpropagation?"
3. All students see the question
4. System tracks:
   - Student A answers in 5 seconds, correct → Active cluster
   - Student B answers in 20 seconds, incorrect → Moderate cluster
   - Student C doesn't answer (timeout) → At-risk cluster
5. ML model classifies students based on patterns
6. Next question:
   - Student A gets: "Explain gradient descent optimization" (hard)
   - Student B gets: "What is a neural network?" (easy)
   - Student C gets: "What is machine learning?" (easy) + encouraging message
7. Instructor sees cluster distribution: 10 active, 15 moderate, 5 at-risk

---

## Success Metrics

- **Classification Accuracy:** >85% agreement with manual assessment
- **Response Time Tracking:** Accurate to ±0.5 seconds
- **Real-time Performance:** Classification within 1 second
- **Engagement Improvement:** 20% increase in participation for at-risk students
- **System Latency:** <500ms for question delivery

---

## Questions for Implementation

1. Should classification happen after each answer or batch process?
2. How many historical responses needed for accurate classification?
3. Should questions be delivered individually or in batches?
4. How often should clusters be recalculated?
5. Should instructor see individual student clusters or only aggregate?

---

## Next Steps

1. Review current frontend code (LiveSession, TargetedQuiz components)
2. Design database schema for response data
3. Implement response time tracking
4. Create ML classification service
5. Build adaptive question selection logic
6. Add analytics dashboard

---

**This system will enable real-time, privacy-preserving student engagement monitoring and adaptive learning in virtual classrooms.**


