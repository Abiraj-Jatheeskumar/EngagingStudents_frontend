# Copy-Paste Prompt for Cursor AI

---

## Project: ML-Driven Student Engagement System for Virtual Learning

I'm building a **Machine Learning-driven student engagement system** for virtual classrooms (Zoom-based). Here's what I need:

### Core Functionality:

**1. Data Collection During Live Sessions:**
- When instructor triggers a question during a live session, I need to collect:
  - **Response time** (seconds from question display to answer submission)
  - **Answer correctness** (correct/incorrect)
  - **Student ID, Question ID, Session ID**
  - **Question metadata** (difficulty, time limit)
  - **Timestamp**

**2. Machine Learning Classification:**
- Use collected data to classify students into 3 engagement clusters:
  - **Active Participants** (high engagement): fast responses, high correctness
  - **Moderate Participants** (medium engagement): moderate responses, mixed correctness
  - **At-Risk Students** (low engagement): slow responses, low correctness, timeouts
  
- ML model should analyze:
  - Average response time (rolling window)
  - Correctness percentage
  - Participation rate
  - Response consistency
  - Engagement trends

- Classification should happen **real-time** after each answer submission

**3. Adaptive Question Delivery:**
- Based on student's cluster, deliver personalized questions:
  - **Active students**: Harder questions (medium/hard), less frequent
  - **Moderate students**: Balanced difficulty (easy/medium), regular frequency
  - **At-Risk students**: Easier questions (easy), more frequent, with encouraging feedback

### Current State:
- Frontend React app with LiveSession component
- Quiz system with TargetedQuiz component
- Mock data for clusters
- No backend (deleted, need to rebuild)
- No real data collection
- No ML classification

### What I Need:
1. **Backend API** to:
   - Store student responses with response time tracking
   - Run ML classification service
   - Return cluster assignments
   - Provide personalized question recommendations

2. **ML Service** (Python) to:
   - Extract features from response history
   - Classify students into clusters
   - Update classifications in real-time
   - Provide engagement scores

3. **Frontend Updates** to:
   - Accurately track response time (start when question appears, stop on submit)
   - Display cluster-based personalized questions
   - Show real-time engagement analytics for instructors

4. **Database Schema** for:
   - Student responses (response time, correctness, metadata)
   - Student cluster assignments
   - Question bank with difficulty tags
   - Session data

### Technical Requirements:
- Real-time classification (<1 second latency)
- Privacy-preserving (no video/audio, only behavioral data)
- Scalable to 50+ students per session
- Historical data for model training
- RESTful API for frontend-backend communication

### Project Context:
This is for a research project: "Enhancing Student Engagement in Virtual Platforms Using a Machine Learning–Driven Learning Approach". The system should help instructors identify disengaged students in real-time and automatically deliver adaptive questions to re-engage them.

**Please help me design and implement this system, starting with the data collection and storage architecture, then the ML classification service, and finally the adaptive question delivery system.**

---


