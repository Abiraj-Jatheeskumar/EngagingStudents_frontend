# Missed Questions & Notification System

## ✅ Problem Solved!

**Question:** "If students miss questions because the model triggers frequently, how do they know?"

**Answer:** Students now receive **multiple notification methods** to ensure they never miss a question, even if they're focused on Zoom or the tab is inactive!

---

## 🔔 Notification Methods

### 1. **Browser Notifications** (Even When Tab is Inactive!)
- ✅ Works even when tab is in background
- ✅ Shows system notification popup
- ✅ Click to focus on tab
- ✅ Auto-closes after 5 seconds

### 2. **Sound Notification**
- ✅ Beep sound when question arrives
- ✅ Can be toggled ON/OFF
- ✅ Works even when tab is inactive

### 3. **Page Title Blinking**
- ✅ Tab title changes to "🎯 New Question!"
- ✅ Blinks 3 times to catch attention
- ✅ Works even when tab is minimized

### 4. **Toast Notification**
- ✅ In-app toast message
- ✅ Shows question preview
- ✅ Stays visible for 5 seconds

### 5. **Missed Questions Alert**
- ✅ Tracks questions that arrived while tab was inactive
- ✅ Shows alert card with missed questions
- ✅ Displays count and preview

---

## 🎯 How It Works

### When Instructor Triggers Question:

```
Instructor clicks "Trigger Question"
         ↓
Question stored (backend/localStorage)
         ↓
Student's tab polls every 2 seconds
         ↓
Question detected!
         ↓
┌─────────────────────────────────────┐
│  MULTIPLE NOTIFICATIONS FIRED:      │
│                                     │
│  1. Browser Notification (popup)   │
│  2. Sound Beep                      │
│  3. Page Title Blinks               │
│  4. Toast Message                   │
│  5. Question Displayed              │
└─────────────────────────────────────┘
```

---

## 📋 Features

### 1. Browser Notifications

**What it does:**
- Shows system notification even when tab is inactive
- Works when student is in Zoom tab
- Click notification to return to system tab

**How to enable:**
- System automatically requests permission on first visit
- Or click "Enable" button in notification controls

**What you see:**
```
┌─────────────────────────────┐
│  New Question! 🎯            │
│                              │
│  What is the primary        │
│  purpose of backpropagation │
│  in neural networks?        │
└─────────────────────────────┘
```

---

### 2. Sound Notification

**What it does:**
- Plays beep sound when question arrives
- Works even when tab is inactive
- Can be toggled ON/OFF

**Toggle button:**
- Located in notification controls panel
- Green = Sound ON 🔊
- Gray = Sound OFF 🔇

---

### 3. Page Title Blinking

**What it does:**
- Tab title changes to "🎯 New Question!"
- Blinks 3 times (1.5 seconds)
- Catches attention even when minimized

**Example:**
```
Normal:  "Live Session - ML101"
Blinking: "🎯 New Question! - Live Session - ML101"
         "Live Session - ML101"
         "🎯 New Question! - Live Session - ML101"
         ... (3 times)
```

---

### 4. Toast Notification

**What it does:**
- In-app toast message
- Shows question preview
- Stays for 5 seconds

**What you see:**
```
┌─────────────────────────────────────┐
│  ✅ New question! 🎯                 │
│  What is the primary purpose of...  │
└─────────────────────────────────────┘
```

---

### 5. Missed Questions Tracking

**What it does:**
- Tracks questions that arrived while tab was inactive
- Shows alert card with count
- Displays preview of missed questions

**When it appears:**
- Question arrives while tab is inactive
- Question is older than 5 seconds when detected
- Student returns to tab

**What you see:**
```
┌─────────────────────────────────────┐
│  ⚠️ Missed Questions (2)             │
│                                      │
│  You may have missed 2 questions   │
│  while the tab was inactive.        │
│                                      │
│  Q: What is the primary purpose...  │
│  Q: Which activation function...    │
│                                      │
│  [Dismiss]                           │
└─────────────────────────────────────┘
```

---

## 🎨 UI Components

### Notification Controls Panel

**Location:** Top of live session page (students only)

**Features:**
- Sound toggle button (ON/OFF)
- Browser notification status
- Enable/disable buttons

**What you see:**
```
┌─────────────────────────────────────┐
│  🔔 Notifications                   │
│  [🔊] [Enable] [ON]                │
└─────────────────────────────────────┘
```

---

## 🧪 Testing

### Test Scenario 1: Browser Notification

1. **Login as student**
2. **Open live session**
3. **Allow notification permission** (if prompted)
4. **Switch to Zoom tab** (or minimize browser)
5. **Instructor triggers question**
6. **System notification appears!** ✅
7. **Click notification** → Returns to system tab

### Test Scenario 2: Sound Notification

1. **Login as student**
2. **Open live session**
3. **Ensure sound is ON** (green button)
4. **Instructor triggers question**
5. **Hear beep sound!** ✅

### Test Scenario 3: Missed Questions

1. **Login as student**
2. **Open live session**
3. **Switch to Zoom tab** (make tab inactive)
4. **Instructor triggers question**
5. **Wait 10 seconds**
6. **Return to system tab**
7. **See "Missed Questions" alert!** ✅

### Test Scenario 4: Page Title Blinking

1. **Login as student**
2. **Open live session**
3. **Minimize browser** (or switch tabs)
4. **Instructor triggers question**
5. **Check tab title** → Blinks "🎯 New Question!" ✅

---

## 📝 Implementation Details

### Code Location

**File:** `src/pages/sessions/LiveSession.tsx`

**Key Functions:**

1. **`playNotificationSound()`** - Plays beep sound
2. **`showBrowserNotification()`** - Shows browser notification
3. **`useEffect` for page title** - Blinks tab title
4. **Polling logic** - Detects missed questions
5. **Missed questions state** - Tracks missed questions

### State Variables

```typescript
const [missedQuestions, setMissedQuestions] = useState<Question[]>([]);
const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
const [soundEnabled, setSoundEnabled] = useState(true);
```

---

## 🎯 Usage Instructions

### For Students:

1. **First Time:**
   - Allow browser notification permission when prompted
   - Or click "Enable" in notification controls

2. **During Class:**
   - Keep system tab open (can be in background)
   - Switch to Zoom tab freely
   - **You'll be notified** when questions arrive!

3. **If You Miss a Question:**
   - Check "Missed Questions" alert card
   - Review missed questions
   - Click "Dismiss" when done

4. **Toggle Notifications:**
   - Click sound button to toggle sound ON/OFF
   - Browser notifications are always on (if enabled)

---

## ⚙️ Settings

### Sound Notification
- **Default:** ON
- **Toggle:** Click 🔊/🔇 button
- **Location:** Notification controls panel

### Browser Notifications
- **Default:** Request permission on first visit
- **Enable:** Click "Enable" button
- **Status:** Shows ON/OFF badge

---

## 🚀 Benefits

### ✅ Never Miss Questions
- Multiple notification methods
- Works even when tab is inactive
- Browser notifications work across tabs

### ✅ Flexible Usage
- Can focus on Zoom
- System alerts you automatically
- No need to constantly check

### ✅ Clear Feedback
- Know when questions arrive
- Track missed questions
- Easy to catch up

---

## 📊 Notification Priority

When a question arrives, notifications fire in this order:

1. **Browser Notification** (if enabled) - Most visible
2. **Sound Beep** (if enabled) - Audible alert
3. **Page Title Blink** - Visual indicator
4. **Toast Message** - In-app notification
5. **Question Display** - Actual question shown

---

## 🎯 Summary

**Question:** "How do students know if they miss questions?"

**Answer:**
- ✅ **Browser notifications** (even when tab inactive)
- ✅ **Sound alerts** (beep when question arrives)
- ✅ **Page title blinking** (tab indicator)
- ✅ **Toast messages** (in-app notification)
- ✅ **Missed questions tracking** (shows what was missed)

**Result:** Students are **never left in the dark** - they'll know immediately when questions arrive, even if they're focused on Zoom! 🎯

---

**Status:** ✅ **FULLY IMPLEMENTED!**

All notification methods are working. Students will be alerted through multiple channels to ensure they never miss a question!

