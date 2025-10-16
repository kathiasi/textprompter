# Text Prompter - Log Collection System

## 🎉 What's Been Set Up

### ✅ Frontend (Already Live)
- **URL:** https://kathiasi.github.io/textprompter/
- **Features:**
  - Text reading interface with sentence navigation
  - Sample text (Knut Hamsun's "Sult") loads automatically
  - Users can upload their own text files
  - Activity logging (navigation, time spent, sentences read)
  - **NEW:** "Upload Log to Server" button

### 🔧 Backend Server (Ready to Deploy)
Located in `/server` directory:
- **Express.js** API server
- Receives and stores user logs
- CORS enabled for frontend access
- Health check endpoint
- Statistics dashboard endpoint

## 📂 Project Structure

```
textprompter/
├── index.html                 # Main application
├── config.js                  # Configuration (UPDATE SERVER URL HERE)
├── Gutenberg_sample_text.txt  # Default sample text
├── DEPLOYMENT_GUIDE.md        # Step-by-step deployment instructions
├── README.md                  # Original readme
└── server/                    # Backend server
    ├── server.js              # Express server
    ├── package.json           # Dependencies
    ├── .env.example           # Environment template
    ├── .gitignore            # Git ignore rules
    └── README.md             # Server documentation
```

## 🚀 Quick Start - Deploy Backend

### Step 1: Choose a Platform
Pick one (all have free tiers):
- **Railway.app** (Easiest - recommended)
- **Render.com** (Also very easy)
- **Heroku** (Requires CLI setup)

### Step 2: Deploy

**Railway.app:**
1. Go to https://railway.app
2. "New Project" → "Deploy from GitHub"
3. Select your repo
4. Set root directory to `server`
5. Deploy!

**Render.com:**
1. Go to https://render.com
2. "New +" → "Web Service"
3. Connect GitHub repo
4. Root directory: `server`
5. Build: `npm install`
6. Start: `npm start`

### Step 3: Update Configuration

1. Get your server URL from the deployment platform
2. Edit `config.js`:
   ```javascript
   const CONFIG = {
       SERVER_URL: 'https://your-server-url.com',  // PUT YOUR URL HERE
       ENABLE_LOG_UPLOAD: true
   };
   ```
3. Commit and push:
   ```bash
   git add config.js
   git commit -m "Update server URL"
   git push origin main
   ```

### Step 4: Test

1. Visit your site: https://kathiasi.github.io/textprompter/
2. Read some text
3. Click "📤 Upload Log to Server"
4. Should see success message!

## 📊 How to Access Collected Logs

### View Statistics
Visit: `https://your-server-url.com/api/stats`

Shows:
- Total number of logs collected
- List of recent log files

### Download Specific Log
Visit: `https://your-server-url.com/api/logs/FILENAME.json`

### Access All Logs
Logs are stored in `server/logs/` directory on your deployed server.

**Railway:** Click deployment → Files tab → Browse to `logs/`
**Render:** Use Render CLI or download via dashboard

## 🔐 Important: Privacy & Ethics

Before collecting user data, you should:

1. **Add a privacy notice** to your site
2. **Inform users** their data is being collected
3. **Explain the purpose** (research, analysis, etc.)
4. **Make it optional** (users can use "Download Log" instead)
5. **Comply with regulations** (GDPR, CCPA if applicable)

## 📝 What Data is Collected?

Each log file contains:
```json
{
  "fileName": "text_file_name.txt",
  "sessionStartTime": "2025-10-16T10:30:00Z",
  "sessionEndTime": "2025-10-16T10:45:00Z",
  "totalSegments": 150,
  "currentPosition": 75,
  "totalDurationSeconds": 900,
  "log": [
    {
      "action": "navigated_next",
      "timestamp": "2025-10-16T10:31:00Z",
      "position": 2
    },
    {
      "action": "marked_read",
      "timestamp": "2025-10-16T10:31:15Z",
      "position": 2
    }
  ],
  "statistics": {
    "totalSentences": 150,
    "sentencesRead": 75,
    "progressPercentage": 50
  },
  "serverMetadata": {
    "receivedAt": "2025-10-16T10:45:10Z",
    "userInfo": {
      "userId": "participant123"
    },
    "clientIP": "xxx.xxx.xxx.xxx"
  }
}
```

## 🛠️ Troubleshooting

### "Failed to upload log" error
1. Check server is running: Visit `https://your-server-url.com/health`
2. Check browser console (F12) for error details
3. Verify server URL in `config.js` is correct

### Server not starting
1. Check deployment platform logs
2. Ensure Node.js version is 18+
3. Verify all files are uploaded correctly

## 📞 Next Steps

1. [ ] Deploy backend server to Railway/Render
2. [ ] Update `config.js` with your server URL
3. [ ] Test upload functionality
4. [ ] Add privacy notice to site
5. [ ] Share link with users
6. [ ] Monitor logs and collect data

## 📚 Documentation

- **Full Deployment Guide:** See `DEPLOYMENT_GUIDE.md`
- **Server Documentation:** See `server/README.md`
- **GitHub Repo:** https://github.com/kathiasi/textprompter

---

**Status:** ✅ Frontend deployed | ⏳ Backend ready to deploy

Good luck with your research! 🎯
