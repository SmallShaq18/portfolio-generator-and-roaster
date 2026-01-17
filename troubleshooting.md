# Troubleshooting Guide

## Common Issues and Fixes

### TypeScript Errors

#### Error: 'MinimalTemplate' refers to a value, but is being used as a type
**Fix**: Use `type` import for types:
```typescript
import type { PortfolioData, Template, Theme } from '../types/portfolio';
```

#### Error: Module can only be default-imported using the 'esModuleInterop' flag
**Fix**: Already fixed in `backend/tsconfig.json`. If still seeing this:
1. Delete `backend/node_modules` and `backend/dist`
2. Run `cd backend && npm install`
3. Restart your editor/IDE

### Build Errors

#### Frontend won't build
```bash
cd frontend
rm -rf node_modules dist
npm install
npm run dev
```

#### Backend won't start
```bash
cd backend
rm -rf node_modules dist
npm install
npm run dev
```

### Runtime Errors

#### CORS errors in browser console
Make sure both servers are running:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`

Check that `VITE_API_URL` in frontend `.env` matches backend URL.

#### Export button doesn't work
1. Check backend is running: `curl http://localhost:3001/health`
2. Check browser console for errors
3. Verify CORS is not blocking requests

#### localStorage not persisting
- Check browser privacy settings
- Try incognito mode to test
- Clear browser cache and localStorage

### Module Resolution

#### Cannot find module errors
This usually means TypeScript config needs updating. Make sure:

**Frontend** (`frontend/tsconfig.json`):
```json
{
  "compilerOptions": {
    "moduleResolution": "bundler"
  }
}
```

**Backend** (`backend/tsconfig.json`):
```json
{
  "compilerOptions": {
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "esModuleInterop": true
  }
}
```

### Port Conflicts

#### Port 3000 or 3001 already in use

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9
```

### Environment Variables

Create `.env` files if they don't exist:

**frontend/.env**
```
VITE_API_URL=http://localhost:3001
```

**backend/.env**
```
PORT=3001
```

### IDE Issues

#### VSCode showing type errors that aren't real
1. Reload window: `Cmd/Ctrl + Shift + P` → "Reload Window"
2. Restart TypeScript server: `Cmd/Ctrl + Shift + P` → "TypeScript: Restart TS Server"

#### Imports showing as errors
Make sure you're using the correct TypeScript version:
```bash
npm install -D typescript@5.3.3
```

### Clean Slate Reset

If all else fails, start fresh:

```bash
# Frontend
cd frontend
rm -rf node_modules dist .vite
npm install
npm run dev

# Backend
cd backend
rm -rf node_modules dist
npm install
npm run dev
```

## Still Having Issues?

1. Check that Node.js version is 18+: `node --version`
2. Clear npm cache: `npm cache clean --force`
3. Make sure all files are in correct locations
4. Verify no typos in import paths
5. Check console for specific error messages

## Common TypeScript Fixes

### Fix 1: Type vs Value imports
```typescript
// ❌ Wrong
import { PortfolioData } from './types';

// ✅ Correct (when using only as type)
import type { PortfolioData } from './types';

// ✅ Also correct (importing both type and value)
import { MinimalTemplate, type PortfolioData } from './types';
```

### Fix 2: Default imports
```typescript
// ❌ Wrong (without esModuleInterop)
import express from 'express';

// ✅ Correct (with esModuleInterop: true)
import express from 'express';

// ✅ Alternative (always works)
import * as express from 'express';
```

### Fix 3: Module resolution
Make sure `tsconfig.json` has correct settings:
- Frontend: `"moduleResolution": "bundler"`
- Backend: `"moduleResolution": "NodeNext"`

## Quick Checklist

- [ ] Node.js 18+ installed
- [ ] Both `node_modules` directories exist
- [ ] Frontend `.env` file exists
- [ ] Backend `.env` file exists
- [ ] Frontend running on port 3000
- [ ] Backend running on port 3001
- [ ] No TypeScript errors in editor
- [ ] Browser console has no CORS errors
- [ ] `tsconfig.json` files are correct

---

**If you're still stuck, check the error message carefully - it usually tells you exactly what's wrong!**