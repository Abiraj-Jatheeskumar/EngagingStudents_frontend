# 🔐 Login Credentials - Quick Reference

## All Test Accounts

The system has **3 test accounts** you can use to login. **All passwords are the same.**

---

## 📝 Login Credentials

### 1. 👨‍🎓 **Student Account**
```
Email:    student@example.com
Password: password123
Role:     Student
```

**What you can access:**
- Student Dashboard (`/dashboard/student`)
- Student Engagement Dashboard (`/dashboard/student/engagement`)
- View courses and sessions
- Answer questions in live sessions
- See your own performance

---

### 2. 👩‍🏫 **Instructor Account**
```
Email:    instructor@example.com
Password: password123
Role:     Instructor
```

**What you can access:**
- Instructor Dashboard (`/dashboard/instructor`)
- Instructor Analytics (`/dashboard/instructor/analytics`)
- Create and manage sessions
- Trigger questions during live sessions
- View student engagement clusters
- See real-time analytics

---

### 3. 👨‍💼 **Admin Account**
```
Email:    admin@example.com
Password: password123
Role:     Admin
```

**What you can access:**
- Admin Dashboard (`/dashboard/admin`)
- All instructor features
- System administration
- User management (when implemented)

---

## 🚀 How to Login

1. **Start the app:**
   ```bash
   npm run dev
   ```

2. **Go to login page:**
   - Open browser: `http://localhost:5173`
   - Or navigate to: `http://localhost:5173/login`

3. **Enter credentials:**
   - Use any of the 3 accounts above
   - Email: `student@example.com` (or instructor/admin)
   - Password: `password123`

4. **Click "Sign in"**

5. **You'll be redirected to:**
   - Student → `/dashboard/student`
   - Instructor → `/dashboard/instructor`
   - Admin → `/dashboard/admin`

---

## 📋 Quick Copy-Paste

### Student:
```
student@example.com
password123
```

### Instructor:
```
instructor@example.com
password123
```

### Admin:
```
admin@example.com
password123
```

---

## ⚠️ Important Notes

- **All passwords are the same:** `password123`
- **No backend authentication** - this is mock/demo data
- **Data is stored in browser localStorage** - persists after refresh
- **You can switch accounts** by logging out and logging in with different credentials

---

## 🧪 Testing Different Roles

### To test as Student:
1. Login with `student@example.com` / `password123`
2. Go to Student Engagement: `/dashboard/student/engagement`
3. Try answering questions

### To test as Instructor:
1. Login with `instructor@example.com` / `password123`
2. Go to a live session
3. Trigger questions and see analytics

### To test as Admin:
1. Login with `admin@example.com` / `password123`
2. Access admin dashboard
3. View system-wide data

---

## 🔍 Where These Are Defined

The credentials are hardcoded in:
**File:** `src/context/AuthContext.tsx`
**Lines:** 35-59

```typescript
const mockUsers = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Student',
    email: 'student@example.com',
    password: 'password123',
    role: 'student',
    status: 1
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Instructor',
    email: 'instructor@example.com',
    password: 'password123',
    role: 'instructor',
    status: 1
  },
  {
    id: '3',
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
    status: 1
  }
];
```

---

## ✅ Summary

| Role | Email | Password | Dashboard URL |
|------|-------|----------|---------------|
| Student | `student@example.com` | `password123` | `/dashboard/student` |
| Instructor | `instructor@example.com` | `password123` | `/dashboard/instructor` |
| Admin | `admin@example.com` | `password123` | `/dashboard/admin` |

**All passwords are: `password123`**

---

**Save this file for quick reference! 📌**


