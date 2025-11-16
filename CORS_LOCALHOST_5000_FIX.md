# 🚨 CORS Error + localhost:5000 Not Working - Solution

## The Real Problem

Your backend server (Express on port 5000) **is not running**.

**Exit Code 130** means: The process was interrupted (you pressed Ctrl+C)
**Exit Code 1** means: The process crashed with an error

When backend is down:
- ❌ CORS error appears (browser can't reach backend)
- ❌ localhost:5000 shows nothing (connection refused)

---

## ✅ Solution: Start Backend Correctly

### Step 1: Check Backend Dependencies

```bash
cd /Users/rohit/Documents/First/emojisecret-server
npm list
```

**Look for these packages:**
- ✅ express
- ✅ cors
- ✅ body-parser
- ✅ mysql2
- ✅ dotenv

If missing, install:
```bash
npm install
```

---

### Step 2: Check .env File

```bash
cat /Users/rohit/Documents/First/emojisecret-server/.env
```

**Should show:**
```
PORT=5000
DB_HOST=localhost
DB_USER=rohit
DB_PASSWORD=rohitsahu
DB_NAME=emojisecret
```

If anything is wrong, update it.

---

### Step 3: Start Backend with Full Output

```bash
cd /Users/rohit/Documents/First/emojisecret-server
npm run dev
```

**You should see one of these:**

### ✅ Success (Good Output):
```
> emojisecret-server@1.0.0 dev
> nodemon server.js

[nodemon] starting `node server.js`
Server running on http://localhost:5000
```

**If you see this:**
- ✅ Backend is running
- ✅ Port 5000 is open
- ✅ CORS is enabled
- ✅ Ready for requests

### ❌ Error (Bad Output):

Look for errors like:
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Means:** MySQL not running

```
Cannot find module 'cors'
```
**Means:** Missing dependency

```
Error: listen EADDRINUSE :::5000
```
**Means:** Port 5000 already in use

---

## 🔧 Fix Common Issues

### Issue 1: "Cannot find module 'cors'"

```bash
cd /Users/rohit/Documents/First/emojisecret-server

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Then start
npm run dev
```

---

### Issue 2: "connect ECONNREFUSED" (MySQL not running)

```bash
# Start MySQL
brew services start mysql-community-server

# Wait 3 seconds
sleep 3

# Then start backend
npm run dev
```

---

### Issue 3: "listen EADDRINUSE" (Port 5000 in use)

```bash
# Find what's using port 5000
lsof -i :5000

# Kill it
kill -9 <PID>

# Then start backend
npm run dev
```

---

### Issue 4: "ENOENT: no such file or directory" (.env)

```bash
# Create .env file
cat > /Users/rohit/Documents/First/emojisecret-server/.env << 'EOF'
PORT=5000
DB_HOST=localhost
DB_USER=rohit
DB_PASSWORD=rohitsahu
DB_NAME=emojisecret
EOF

# Then start
npm run dev
```

---

## 🧪 Test Backend is Working

Once backend shows "Server running on http://localhost:5000":

### Test 1: Health Check
```bash
curl http://localhost:5000/api/health
```

**Should return:**
```json
{"status":"Server is running"}
```

### Test 2: Root Endpoint
```bash
curl http://localhost:5000/
```

**Should return:**
```json
{"message":"EmojiSecret API Server","version":"1.0.0",...}
```

NOT `HTTP ERROR 403`

### Test 3: Encryption
```bash
curl -X POST http://localhost:5000/api/encrypt \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello"}'
```

**Should return:**
```json
{"success":true,"original":"Hello","encrypted":"🔥🎉..."}
```

### All 3 Tests Pass?
✅ Backend is working
✅ CORS is enabled
✅ localhost:5000 is accessible

---

## 📋 Complete Startup Checklist

- [ ] MySQL running: `brew services list | grep mysql`
- [ ] Tables created: `mysql -u rohit -p rohitsahu -e "USE emojisecret; SHOW TABLES;"`
- [ ] .env file exists: `cat emojisecret-server/.env`
- [ ] Dependencies installed: `npm list` shows no red errors
- [ ] Backend starts: `npm run dev` shows "Server running"
- [ ] Health check works: `curl http://localhost:5000/api/health`

---

## 🚀 Full Startup Sequence

### Terminal 1: Backend
```bash
# Navigate to backend
cd /Users/rohit/Documents/First/emojisecret-server

# Start backend
npm run dev

# Should show: "Server running on http://localhost:5000"
# Keep this terminal open and watch for logs
```

### Terminal 2: Frontend
```bash
# Open NEW terminal
cd /Users/rohit/Documents/First/emojisecret-react

# Start frontend
npm start

# Browser should open to http://localhost:3000
# If not, manually go to http://localhost:3000
```

### Terminal 3: Test (Optional)
```bash
# Open another terminal for testing

# Test backend
curl http://localhost:5000/api/health

# Test encryption
curl -X POST http://localhost:5000/api/encrypt \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello"}'
```

---

## 🔍 Why You See CORS Error

```
Sequence of events:

1. You open http://localhost:3000 (Frontend)
   ✅ Frontend loads
   
2. You click "Encrypt" button
   React tries to call: POST http://localhost:5000/api/encrypt
   
3. Backend is NOT running (Exit Code 130)
   Browser can't reach http://localhost:5000
   
4. Browser shows: "CORS error"
   (Hides real "connection refused" for security)
   
5. Root cause: Backend not running!
```

**Fix:** Start backend with `npm run dev`

---

## 🔍 Why localhost:5000 Shows Nothing

```
When you visit http://localhost:5000:

Backend NOT running:
  ❌ Nothing listening on port 5000
  ❌ Browser shows: "ERR_CONNECTION_REFUSED"
  ❌ Or shows: "HTTP ERROR 403"

Backend IS running:
  ✅ Port 5000 listening
  ✅ Root endpoint responds
  ✅ Shows: {"message":"EmojiSecret API Server",...}
```

**Fix:** Start backend with `npm run dev`

---

## ✅ Expected Output When Working

### Backend Terminal (Terminal 1):
```
> npm run dev

> emojisecret-server@1.0.0 dev
> nodemon server.js

[nodemon] 3.0.2
[nodemon] to restart at any time, type `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,json

Server running on http://localhost:5000

2025-11-16T10:30:45.123Z - GET /api/health
2025-11-16T10:30:50.456Z - POST /api/encrypt
2025-11-16T10:30:55.789Z - POST /api/messages
```

### Browser (http://localhost:3000):
```
✅ App loads
✅ Type text in Encrypt page
✅ Click "Encrypt"
✅ See emojis appear

Check Backend Terminal - Should show:
2025-11-16T10:31:00.123Z - POST /api/encrypt
2025-11-16T10:31:00.456Z - POST /api/messages
```

---

## 🎯 Quick Summary

| Problem | Cause | Solution |
|---------|-------|----------|
| CORS error | Backend crashed | `npm run dev` |
| localhost:5000 not working | Backend not running | `npm run dev` |
| MySQL connection error | MySQL not running | `brew services start mysql-community-server` |
| Missing tables | Not created | Create in Workbench (done ✓) |
| Port 5000 in use | Process still running | `kill -9 <PID>` or restart |

---

## 📞 Still Not Working?

### Show me the exact error:
1. Start backend: `npm run dev`
2. Copy the error message
3. Tell me what it says

**Common errors:**
- "Cannot find module X" → Run `npm install`
- "connect ECONNREFUSED" → Start MySQL
- "listen EADDRINUSE" → Kill process on port 5000
- "ENOMEM" → Restart computer

---

**Right now, do this:**

```bash
cd /Users/rohit/Documents/First/emojisecret-server
npm run dev
```

**Watch what it outputs. If you see "Server running on http://localhost:5000" → Everything works!**

If you see an error, copy-paste it here and I'll fix it.
