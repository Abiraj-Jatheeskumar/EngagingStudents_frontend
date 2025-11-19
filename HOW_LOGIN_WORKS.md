# How Login Works in This Project

## 📋 Overview

The login system in this project is **fully client-side** and uses **mock authentication**. There is **NO backend API** for authentication - everything is handled in the frontend using localStorage and mock user data.

---

## 🔄 Login Flow

### Step-by-Step Process:

1. **User visits Login Page** (`/login`)
   - Component: `src/pages/auth/Login.tsx`
   - User enters email and password

2. **Form Validation**
   - Email format validation
   - Password minimum length (6 characters)
   - Client-side validation only

3. **Login Function Called**
   - Calls `login()` from `AuthContext`
   - Located in: `src/context/AuthContext.tsx`

4. **Mock Authentication**
   - Checks against hardcoded mock users array
   - **No API call to backend**
   - Simulates 1-second delay (fake network request)

5. **User Storage**
   - If login successful, user data stored in:
     - React state (`AuthContext`)
     - `localStorage` (key: `'user'`)

6. **Navigation**
   - Redirects to role-based dashboard:
     - Student → `/dashboard/student`
     - Instructor → `/dashboard/instructor`
     - Admin → `/dashboard/admin`

---

## 👥 Mock Users

The system has **3 hardcoded users** for testing:

```typescript
// Located in: src/context/AuthContext.tsx

1. Student:
   Email: student@example.com
   Password: password123
   Role: student

2. Instructor:
   Email: instructor@example.com
   Password: password123
   Role: instructor

3. Admin:
   Email: admin@example.com
   Password: password123
   Role: admin
```

**All users have the same password:** `password123`

---

## 🔐 Authentication Context

### Location: `src/context/AuthContext.tsx`

The `AuthContext` provides:

```typescript
interface AuthContextType {
  user: User | null;                    // Current logged-in user
  isAuthenticated: boolean;             // Whether user is logged in
  isLoading: boolean;                   // Loading state
  login: (email, password) => Promise<boolean>;
  register: (userData) => Promise<boolean>;
  logout: () => void;
  forgotPassword: (email) => Promise<boolean>;
  resetPassword: (token, password) => Promise<boolean>;
  activateAccount: (token) => Promise<boolean>;
}
```

### Key Functions:

#### 1. **Login Function**
```typescript
const login = async (email: string, password: string) => {
  // 1. Simulate API delay (1 second)
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 2. Find user in mockUsers array
  const foundUser = mockUsers.find(
    u => u.email === email && u.password === password
  );
  
  // 3. Check if user exists
  if (!foundUser) {
    toast.error('Invalid email or password');
    return false;
  }
  
  // 4. Check if account is activated
  if (foundUser.status === 0) {
    toast.error('Account not activated');
    return false;
  }
  
  // 5. Store user (without password) in state and localStorage
  const { password: _, ...userWithoutPassword } = foundUser;
  setUser(userWithoutPassword);
  localStorage.setItem('user', JSON.stringify(userWithoutPassword));
  
  return true;
};
```

#### 2. **Logout Function**
```typescript
const logout = () => {
  localStorage.removeItem('user');  // Remove from storage
  setUser(null);                    // Clear state
  toast.success('You have been logged out');
};
```

#### 3. **Auto-Login on Page Load**
```typescript
useEffect(() => {
  // Check localStorage for existing user
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    try {
      setUser(JSON.parse(storedUser));  // Restore user from storage
    } catch (error) {
      localStorage.removeItem('user');  // Clear invalid data
    }
  }
  setIsLoading(false);
}, []);
```

---

## 🛡️ Route Protection

### Protected Routes

All dashboard routes are protected by `DashboardLayout`:

**Location:** `src/components/layout/DashboardLayout.tsx`

```typescript
// Check authentication
if (!isLoading && !isAuthenticated) {
  navigate('/login');  // Redirect to login if not authenticated
  return null;
}
```

### How It Works:

1. **DashboardLayout** checks `isAuthenticated` from `AuthContext`
2. If user is **not authenticated**, redirects to `/login`
3. If user **is authenticated**, shows the dashboard
4. Navigation items are filtered based on user role

---

## 📦 Data Storage

### localStorage Structure

**Key:** `'user'`

**Value:** JSON string containing:
```json
{
  "id": "1",
  "firstName": "John",
  "lastName": "Student",
  "email": "student@example.com",
  "role": "student",
  "status": 1
}
```

**Note:** Password is **NOT stored** in localStorage (removed before storage)

---

## 🔗 Backend Authentication

### Current Status: **NOT CONNECTED**

The backend has an `authMiddleware` but it's **completely permissive**:

**Location:** `backend/src/middleware/auth.middleware.ts`

```typescript
export const authMiddleware = (req, res, next) => {
  // Mock authentication - allows all requests
  // In development, allows requests without auth header
  
  if (!authHeader) {
    // Mock user for development
    (req as any).user = {
      id: 'user123',
      role: 'student',
    };
    return next();
  }
  
  // Even with auth header, it's still mock
  (req as any).user = {
    id: 'user123',
    role: req.headers['x-user-role'] || 'student',
  };
  
  next();
};
```

**Important Points:**
- ✅ Backend routes use `authMiddleware` but it doesn't actually verify anything
- ❌ No JWT token verification
- ❌ No database lookup
- ❌ No real authentication
- ✅ All requests are allowed (development mode)

---

## 🎯 Frontend API Calls

When the frontend makes API calls to the backend, it uses:

**Location:** `src/services/quizService.ts` and `src/services/clusteringService.ts`

```typescript
headers: {
  'Content-Type': 'application/json',
  'Authorization': 'Bearer mock-token',  // Hardcoded mock token
}
```

**This token is:**
- ❌ Not validated by backend
- ❌ Not generated from login
- ❌ Just a placeholder string
- ✅ Always the same: `'Bearer mock-token'`

---

## 🔄 Complete Login Flow Diagram

```
┌─────────────────┐
│  User visits    │
│  /login page    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  User enters    │
│  email/password │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Form validation│
│  (client-side)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Call login()   │
│  from AuthContext│
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Check against  │
│  mockUsers array│
│  (NO API CALL)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  If valid:      │
│  - Store in     │
│    localStorage │
│  - Update state │
│  - Show success │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Navigate to    │
│  /dashboard/    │
│  {role}         │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  DashboardLayout │
│  checks auth     │
│  (from context)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Show dashboard │
│  (role-based)   │
└─────────────────┘
```

---

## 🧪 Testing Login

### Test Credentials:

1. **Student Login:**
   ```
   Email: student@example.com
   Password: password123
   ```

2. **Instructor Login:**
   ```
   Email: instructor@example.com
   Password: password123
   ```

3. **Admin Login:**
   ```
   Email: admin@example.com
   Password: password123
   ```

### Steps to Test:

1. Navigate to `http://localhost:5173/login` (or your frontend URL)
2. Enter one of the test credentials above
3. Click "Sign in"
4. Should redirect to appropriate dashboard
5. Check browser DevTools → Application → Local Storage → `user` key

---

## ⚠️ Important Limitations

### What's Missing:

1. **No Backend API**
   - Login doesn't call any backend endpoint
   - No `/api/auth/login` endpoint exists
   - No JWT token generation

2. **No Real Authentication**
   - Passwords are stored in plain text in code
   - No password hashing
   - No token-based authentication

3. **No Session Management**
   - Uses localStorage (persists across tabs)
   - No server-side session
   - No token expiration

4. **No Security**
   - Anyone can see mock users in source code
   - No rate limiting
   - No CSRF protection
   - No password complexity requirements

5. **No Database**
   - Users are hardcoded
   - No user registration actually creates accounts
   - No password reset actually works

---

## 🚀 How to Add Real Authentication

To implement real authentication, you would need:

### Backend Changes:

1. **Create Auth Routes:**
   ```typescript
   // backend/src/routes/auth.routes.ts
   POST /api/auth/login
   POST /api/auth/register
   POST /api/auth/forgot-password
   POST /api/auth/reset-password
   POST /api/auth/activate
   ```

2. **Add Database:**
   - Store users in database
   - Hash passwords (bcrypt)
   - Store JWT tokens

3. **Implement JWT:**
   - Generate JWT on login
   - Verify JWT in middleware
   - Handle token refresh

4. **Update Middleware:**
   ```typescript
   // Verify JWT token
   // Get user from database
   // Attach user to request
   ```

### Frontend Changes:

1. **Update AuthContext:**
   ```typescript
   // Make real API calls
   const response = await fetch('/api/auth/login', {
     method: 'POST',
     body: JSON.stringify({ email, password })
   });
   const { token, user } = await response.json();
   ```

2. **Store JWT Token:**
   ```typescript
   localStorage.setItem('token', token);
   ```

3. **Update API Services:**
   ```typescript
   // Use real token from localStorage
   headers: {
     'Authorization': `Bearer ${localStorage.getItem('token')}`
   }
   ```

---

## 📝 Summary

| Feature | Status | Details |
|---------|--------|---------|
| Login UI | ✅ Working | Beautiful form with validation |
| Authentication | ⚠️ Mock | Hardcoded users, no backend |
| User Storage | ✅ Working | localStorage + React state |
| Route Protection | ✅ Working | DashboardLayout checks auth |
| Auto-login | ✅ Working | Restores from localStorage |
| Backend API | ❌ Missing | No auth endpoints |
| JWT Tokens | ❌ Missing | Uses mock token string |
| Password Security | ❌ Missing | Plain text in code |
| Database | ❌ Missing | Hardcoded users only |

---

## 🎯 Quick Reference

- **Login Page:** `src/pages/auth/Login.tsx`
- **Auth Context:** `src/context/AuthContext.tsx`
- **Protected Routes:** `src/components/layout/DashboardLayout.tsx`
- **Backend Middleware:** `backend/src/middleware/auth.middleware.ts`
- **Storage Key:** `localStorage.getItem('user')`
- **Test Users:** See "Mock Users" section above

---

## 💡 Key Takeaway

**The login system is fully functional for development/demo purposes, but uses mock authentication. There is no backend API for authentication - everything is handled client-side with hardcoded users.**


