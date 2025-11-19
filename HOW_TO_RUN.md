# How to Run the Project

## 🚀 Quick Start

### Prerequisites
- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

### Step 1: Install Dependencies

First time setup (or if you don't have `node_modules`):

```bash
npm install
```

This will install all required packages listed in `package.json`.

### Step 2: Start the Development Server

```bash
npm run dev
```

This will:
- Start the Vite development server
- Usually run on `http://localhost:5173`
- Open your browser automatically (or you can open it manually)

### Step 3: Access the Application

Open your browser and go to:
```
http://localhost:5173
```

You should see the login page!

---

## 📝 Available Commands

### Development
```bash
npm run dev
```
- Starts development server with hot-reload
- Changes to code will automatically refresh in browser

### Build for Production
```bash
npm run build
```
- Creates optimized production build in `dist/` folder
- Ready to deploy to a web server

### Preview Production Build
```bash
npm run preview
```
- Preview the production build locally
- Must run `npm run build` first

### Lint Code
```bash
npm run lint
```
- Checks code for errors and style issues

---

## 🔐 Test Login Credentials

Since there's no backend, the app uses mock authentication. **All passwords are the same: `password123`**

### 👨‍🎓 Student Account
```
Email:    student@example.com
Password: password123
```
→ Redirects to: `/dashboard/student`

### 👩‍🏫 Instructor Account
```
Email:    instructor@example.com
Password: password123
```
→ Redirects to: `/dashboard/instructor`

### 👨‍💼 Admin Account
```
Email:    admin@example.com
Password: password123
```
→ Redirects to: `/dashboard/admin`

**📌 Quick Reference:** See `LOGIN_CREDENTIALS.md` for detailed information about each account.

---

## 🛠️ Troubleshooting

### "Command not found: npm"
**Solution:** Install Node.js from https://nodejs.org/

### "Port 5173 already in use"
**Solution:** 
- Kill the process using port 5173, OR
- Vite will automatically try the next available port (5174, 5175, etc.)

### "Cannot find module"
**Solution:** Run `npm install` to install dependencies

### "npm ERR! code ENOENT"
**Solution:** Make sure you're in the project root directory (where `package.json` is located)

### Dependencies not installing
**Solution:** 
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 📁 Project Structure

```
project_fyp/
├── src/                    # Source code
│   ├── pages/             # Page components
│   ├── components/        # Reusable components
│   ├── services/          # API services (with fallback mock data)
│   ├── context/           # React context (Auth, Theme)
│   └── index.tsx          # Entry point
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
└── tailwind.config.js     # Tailwind CSS configuration
```

---

## 🌐 Default URLs

- **Development Server:** `http://localhost:5173`
- **Login Page:** `http://localhost:5173/login`
- **Student Dashboard:** `http://localhost:5173/dashboard/student`
- **Instructor Dashboard:** `http://localhost:5173/dashboard/instructor`
- **Admin Dashboard:** `http://localhost:5173/dashboard/admin`

---

## 💡 Tips

1. **Hot Reload:** Changes to your code will automatically refresh in the browser
2. **Console:** Open browser DevTools (F12) to see console logs and debug
3. **No Backend Needed:** The app works completely standalone with mock data
4. **LocalStorage:** User data is stored in browser localStorage (persists after refresh)

---

## 🎯 Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for code issues
npm run lint
```

---

## ✅ Verification

After running `npm run dev`, you should see:

```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Then open `http://localhost:5173` in your browser and you should see the login page!

