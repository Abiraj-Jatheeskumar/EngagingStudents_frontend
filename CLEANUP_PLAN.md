# Project Cleanup Plan

## Files to DELETE ❌

### 1. Unused Components
- `src/components/zoom/ZoomEmbed.tsx` - No longer used (removed embedded Zoom)
- `src/components/zoom/` (entire folder if empty after deletion)

### 2. Redundant Documentation Files

**Keep ONE comprehensive file, delete the rest:**

#### KEEP ✅:
- `HOW_TO_RUN.md` - Essential for running the project
- `LOGIN_CREDENTIALS.md` - Essential for testing
- `HYBRID_QUESTION_SYSTEM.md` - New implementation plan
- `ZOOM_FINAL_IMPLEMENTATION.md` - Current Zoom approach
- `COMPLETE_SYSTEM_WORKFLOW.md` - Overall system documentation

#### DELETE ❌:
- `CURSOR_PROMPT.md` - Development artifact, not needed
- `DASHBOARD_CHANGES_SUMMARY.md` - Outdated, changes already implemented
- `GETTING_ZOOM_KEYS.md` - No longer needed (not using embedded Zoom)
- `HOW_LOGIN_WORKS.md` - Redundant with LOGIN_CREDENTIALS.md
- `HOW_TO_SEE_THE_CHANGES.md` - Temporary guide, not needed
- `HOW_ZOOM_WORKS.md` - Superseded by ZOOM_FINAL_IMPLEMENTATION.md
- `IMPLEMENTATION_COMPLETE.md` - Outdated status file
- `IMPLEMENTATION_STATUS.md` - Outdated status file
- `INSTRUCTOR_ZOOM_START_GUIDE.md` - Redundant with ZOOM_FINAL_IMPLEMENTATION.md
- `LIVE_SESSION_TROUBLESHOOTING.md` - Temporary debug file
- `MISSED_QUESTIONS_NOTIFICATIONS.md` - Implementation details, merge into main docs
- `PROJECT_REQUIREMENTS_PROMPT.md` - Development artifact
- `REAL_TIME_QUESTION_DELIVERY.md` - Implementation details, merge into main docs
- `SESSION_DEBUG.md` - Temporary debug file
- `STUDENT_JOIN_FLOW.md` - Redundant with COMPLETE_SYSTEM_WORKFLOW.md
- `STUDENT_PERSONAL_LEVEL_EXPLANATION.md` - Merge into COMPLETE_SYSTEM_WORKFLOW.md
- `SYSTEM_STATUS.md` - Outdated status file
- `WHAT_YOU_CAN_SEE_NOW.md` - Temporary guide
- `ZOOM_INTEGRATION_GUIDE.md` - Outdated (was for embedded Zoom)

### 3. Unused Dependencies (package.json)

**Remove these packages:**
```bash
npm uninstall @zoom/meetingsdk crypto-js @types/crypto-js
```

These were only needed for embedded Zoom which we removed.

## Files to KEEP ✅

### Essential Configuration
- `package.json` - Project dependencies
- `tsconfig.json` - TypeScript config
- `vite.config.ts` - Build config
- `tailwind.config.js` - Styling config
- `postcss.config.js` - CSS processing
- `.eslintrc.cjs` - Linting rules
- `.gitignore` - Git ignore rules
- `index.html` - Entry point

### Essential Documentation
- `HOW_TO_RUN.md` - How to start the project
- `LOGIN_CREDENTIALS.md` - Test accounts
- `COMPLETE_SYSTEM_WORKFLOW.md` - System overview
- `HYBRID_QUESTION_SYSTEM.md` - Implementation plan
- `ZOOM_FINAL_IMPLEMENTATION.md` - Zoom integration docs

### Source Code (All Keep)
- `src/` - All application code
  - `components/` - All UI components (except zoom folder)
  - `context/` - Auth and theme context
  - `pages/` - All pages
  - `services/` - All services
  - `App.tsx` - Main app
  - `index.css` - Global styles
  - `main.tsx` - Entry point

## Cleanup Actions

### Step 1: Remove Unused Component
```bash
# Remove ZoomEmbed component
rm -rf src/components/zoom
```

### Step 2: Remove Unused Dependencies
```bash
npm uninstall @zoom/meetingsdk crypto-js @types/crypto-js
```

### Step 3: Remove Redundant Documentation
```bash
# Remove all the files listed in DELETE section above
rm CURSOR_PROMPT.md
rm DASHBOARD_CHANGES_SUMMARY.md
rm GETTING_ZOOM_KEYS.md
rm HOW_LOGIN_WORKS.md
rm HOW_TO_SEE_THE_CHANGES.md
rm HOW_ZOOM_WORKS.md
rm IMPLEMENTATION_COMPLETE.md
rm IMPLEMENTATION_STATUS.md
rm INSTRUCTOR_ZOOM_START_GUIDE.md
rm LIVE_SESSION_TROUBLESHOOTING.md
rm MISSED_QUESTIONS_NOTIFICATIONS.md
rm PROJECT_REQUIREMENTS_PROMPT.md
rm REAL_TIME_QUESTION_DELIVERY.md
rm SESSION_DEBUG.md
rm STUDENT_JOIN_FLOW.md
rm STUDENT_PERSONAL_LEVEL_EXPLANATION.md
rm SYSTEM_STATUS.md
rm WHAT_YOU_CAN_SEE_NOW.md
rm ZOOM_INTEGRATION_GUIDE.md
```

### Step 4: Create Consolidated README
Create a single `README.md` that consolidates essential information:
- Project overview
- How to run
- Login credentials
- System workflow
- Links to detailed docs

## After Cleanup

### Project Structure Will Be:
```
project_fyp/
├── src/                          # All source code
│   ├── components/               # UI components
│   │   ├── clustering/
│   │   ├── engagement/
│   │   ├── feedback/
│   │   ├── layout/
│   │   ├── leaderboard/
│   │   ├── privacy/
│   │   ├── questions/
│   │   ├── quiz/
│   │   ├── sessions/
│   │   └── ui/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── node_modules/                 # Dependencies
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── README.md                     # Main documentation
├── HOW_TO_RUN.md                # Quick start guide
├── LOGIN_CREDENTIALS.md         # Test accounts
├── COMPLETE_SYSTEM_WORKFLOW.md  # System overview
├── HYBRID_QUESTION_SYSTEM.md    # Implementation plan
└── ZOOM_FINAL_IMPLEMENTATION.md # Zoom docs
```

### Benefits:
✅ Cleaner project structure
✅ Easier to navigate
✅ Smaller repository size
✅ Less confusion about which docs to read
✅ Ready for backend development

## Verification Checklist

After cleanup, verify:
- [ ] Project still runs: `npm run dev`
- [ ] No import errors
- [ ] All pages load correctly
- [ ] No console errors
- [ ] Documentation is clear and complete
