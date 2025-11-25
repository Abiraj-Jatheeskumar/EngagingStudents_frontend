# ML-Driven Student Engagement System

A real-time student engagement tracking system with ML-driven question generation and adaptive content delivery for online classes.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

## 🔐 Test Accounts

### Instructor Account
- **Email**: `instructor@example.com`
- **Password**: `password123`

### Student Accounts
- **Email**: `student@example.com` | **Password**: `password123`
- **Email**: `student2@example.com` | **Password**: `password123`
- **Email**: `student3@example.com` | **Password**: `password123`

## 📋 Features

### For Instructors
- ✅ Create and manage live sessions
- ✅ Integrate Zoom meetings
- ✅ Push questions to students in real-time
- ✅ View engagement analytics and clusters
- ✅ Track student performance
- ✅ Adaptive question difficulty

### For Students
- ✅ Join live sessions
- ✅ Receive real-time questions
- ✅ Multi-channel notifications (sound, browser, visual)
- ✅ Track personal engagement level
- ✅ View missed questions
- ✅ Access Zoom meetings

### ML-Driven Features
- 🤖 Automatic question generation from slides
- 🤖 Engagement-based student clustering
- 🤖 Adaptive question difficulty
- 🤖 Real-time engagement tracking
- 🤖 Hybrid manual + automatic question delivery

## 📖 Documentation

- **[HOW_TO_RUN.md](HOW_TO_RUN.md)** - Detailed setup instructions
- **[LOGIN_CREDENTIALS.md](LOGIN_CREDENTIALS.md)** - All test accounts
- **[COMPLETE_SYSTEM_WORKFLOW.md](COMPLETE_SYSTEM_WORKFLOW.md)** - System overview
- **[HYBRID_QUESTION_SYSTEM.md](HYBRID_QUESTION_SYSTEM.md)** - Question delivery implementation
- **[ZOOM_FINAL_IMPLEMENTATION.md](ZOOM_FINAL_IMPLEMENTATION.md)** - Zoom integration guide

## 🏗️ Project Structure

```
project_fyp/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── clustering/    # Student clustering visualization
│   │   ├── engagement/    # Engagement metrics
│   │   ├── questions/     # Question bank & display
│   │   ├── quiz/          # Quiz components
│   │   └── ui/            # Base UI components
│   ├── context/           # React context (Auth, Theme)
│   ├── pages/             # Page components
│   │   ├── auth/          # Login/Register
│   │   ├── dashboard/     # Main dashboards
│   │   └── sessions/      # Live session page
│   ├── services/          # API services & mock data
│   └── App.tsx            # Main application
├── public/                # Static assets
└── package.json           # Dependencies
```

## 🔄 System Workflow

### Instructor Workflow
1. Login → Instructor Dashboard
2. Create new session
3. Add Zoom meeting link
4. Start session
5. Push questions to students
6. Monitor real-time engagement
7. View analytics and clusters

### Student Workflow
1. Login → Student Dashboard
2. Join live session
3. Open Zoom meeting (separate window)
4. Receive questions (notifications)
5. Answer questions on website
6. Track personal engagement level

### Two-Window Setup
```
┌─────────────────────┐  ┌─────────────────────┐
│   Zoom Meeting      │  │   Website           │
│   (Video/Audio)     │  │   (Questions)       │
└─────────────────────┘  └─────────────────────┘
     Left Half                Right Half
```

## 🎯 Key Innovations

1. **Hybrid Question System**
   - Manual questions (instructor-controlled)
   - Automatic adaptive questions (ML-driven)
   - Frequency based on engagement level

2. **Real-Time Engagement Tracking**
   - Response time analysis
   - Accuracy tracking
   - K-means clustering

3. **Multi-Channel Notifications**
   - Sound alerts
   - Browser notifications
   - Visual indicators
   - Page title updates

4. **Adaptive Content Delivery**
   - Different difficulty by engagement level
   - Personalized question frequency
   - Targeted interventions

## 🛠️ Technology Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: TailwindCSS
- **State Management**: React Context
- **Routing**: React Router
- **UI Components**: Custom component library
- **Charts**: Recharts
- **Notifications**: Sonner (toast) + Browser API
- **Video**: Zoom (external integration)

## 📊 Current Status

### ✅ Completed
- Full UI/UX for students and instructors
- Authentication system
- Session management
- Question display and answering
- Real-time notifications
- Analytics dashboard
- Zoom integration (standard workflow)
- Engagement clustering visualization

### 🚧 In Progress
- Backend API development
- ML model integration
- Automatic question delivery
- WebSocket for real-time updates

### 📅 Planned
- Question generation from slides
- Advanced analytics
- Export functionality
- Mobile app

## 🤝 Contributing

This is a Final Year Project (FYP) for demonstrating ML-driven student engagement tracking.

## 📝 License

Educational project - Not for commercial use

## 📧 Support

For issues or questions, refer to the documentation files in the project root.

---

**Note**: This project currently uses mock data for demonstration. Backend API integration is in development.
