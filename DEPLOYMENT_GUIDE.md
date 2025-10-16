# Text Prompter - Complete Setup Guide

This guide will help you set up both the frontend (GitHub Pages) and backend (log collection server).

## Part 1: Frontend is Already Live! ✅

Your frontend is already deployed at: **https://kathiasi.github.io/textprompter/**

## Part 2: Setting Up the Backend Server

You need to deploy the backend server to collect logs from users.

### Quick Start - Choose Your Deployment Platform

#### Option A: Railway.app (Recommended - Easiest)

1. **Sign up at [Railway.app](https://railway.app)** (free tier available)

2. **Create a new project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account
   - Select the `textprompter` repository

3. **Configure the deployment:**
   - Set Root Directory: `server`
   - Railway will auto-detect Node.js
   - Click "Deploy"

4. **Get your server URL:**
   - After deployment, Railway will give you a URL like: `https://textprompter-logs-production-xxxx.up.railway.app`
   - Copy this URL

5. **Update your frontend:**
   - Edit `config.js` in your repository
   - Change `SERVER_URL` to your Railway URL
   - Commit and push changes

#### Option B: Render.com (Also Free Tier)

1. **Sign up at [Render.com](https://render.com)**

2. **Create a Web Service:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repo
   - Configure:
     - Name: `textprompter-logs`
     - Root Directory: `server`
     - Build Command: `npm install`
     - Start Command: `npm start`
     - Instance Type: Free

3. **Deploy and get URL:**
   - Click "Create Web Service"
   - Get your URL (e.g., `https://textprompter-logs.onrender.com`)
   - Update `config.js` with this URL

#### Option C: Heroku (More Setup Required)

1. **Install Heroku CLI**
   ```bash
   curl https://cli-assets.heroku.com/install.sh | sh
   ```

2. **Login and create app:**
   ```bash
   heroku login
   heroku create textprompter-logs
   ```

3. **Deploy:**
   ```bash
   cd server
   git init
   git add .
   git commit -m "Initial commit"
   heroku git:remote -a textprompter-logs
   git push heroku main
   ```

4. **Get URL:**
   ```bash
   heroku open
   ```
   - Copy the URL
   - Update `config.js`

### Testing Your Setup

1. **Test the server directly:**
   - Visit: `https://your-server-url.com/health`
   - You should see: `{"status":"ok","message":"Text Prompter Log Server is running"}`

2. **Test from your app:**
   - Go to https://kathiasi.github.io/textprompter/
   - Read some text
   - Click "Upload Log to Server"
   - You should see a success message

3. **Check if logs are being saved:**
   - Go to your deployment platform's dashboard
   - Check the logs/console
   - You should see: `✅ Log saved: log_xxx_xxx.json`

## Part 3: Update Configuration

### Edit config.js

```javascript
const CONFIG = {
    // Change this to your deployed server URL
    SERVER_URL: 'https://your-deployed-server-url.com',
    
    ENABLE_LOG_UPLOAD: true
};
```

### Commit and Push

```bash
git add config.js
git commit -m "Update server URL"
git push origin main
```

GitHub Pages will automatically redeploy your site (takes 1-2 minutes).

## Part 4: Accessing Collected Logs

### Option 1: Download from Server (If You Have SSH Access)

```bash
ssh your-server
cd /path/to/textprompter/server/logs
ls -la
```

### Option 2: Use the Stats API

Visit: `https://your-server-url.com/api/stats`

This shows:
- Total number of logs
- List of recent log files

### Option 3: Download Specific Log

Visit: `https://your-server-url.com/api/logs/FILENAME.json`

Replace `FILENAME.json` with actual filename from stats.

### Option 4: Railway/Render Dashboard

Most platforms let you browse files or connect via their CLI.

## Security & Privacy Considerations

### Add a Privacy Notice

Add this to your `index.html` header section:

```html
<div class="privacy-notice" style="background: #2d2d2d; padding: 10px; margin: 10px 0; border-left: 4px solid #007acc;">
    <strong>Privacy Notice:</strong> By using this tool and uploading logs, you consent to sharing your reading session data for research purposes. All data is anonymized unless you choose to provide identifying information.
</div>
```

### Recommended: Add Authentication

For production, consider adding API key authentication to prevent unauthorized uploads.

## Troubleshooting

### "Failed to upload log" Error

1. **Check server is running:**
   - Visit `https://your-server-url.com/health`

2. **Check CORS:**
   - Server should have CORS enabled (already configured)

3. **Check browser console:**
   - Open DevTools (F12)
   - Look for error messages

### Server Not Starting

1. **Check logs on your platform:**
   - Railway: Click on deployment → View logs
   - Render: Check the "Logs" tab
   - Heroku: `heroku logs --tail`

2. **Common issues:**
   - Missing dependencies: Run `npm install`
   - Wrong Node version: Set to Node 18+ in platform settings

## Next Steps

1. ✅ Deploy backend server
2. ✅ Update `config.js` with server URL
3. ✅ Push changes to GitHub
4. ✅ Test upload functionality
5. ✅ Add privacy notice (recommended)
6. 📊 Monitor logs through server dashboard

## Need Help?

Check the server logs for detailed error messages:
- Railway: Dashboard → Your Service → Logs
- Render: Your Service → Logs tab
- Heroku: `heroku logs --tail`

---

**Your frontend:** https://kathiasi.github.io/textprompter/
**Your backend:** (Deploy and update here)
