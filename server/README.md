# Text Prompter Log Server

Backend server for collecting reading session logs from the Text Prompter application.

## Features

- ✅ Receives and stores log files from users
- ✅ Automatic timestamping and user identification
- ✅ CORS enabled for frontend integration
- ✅ Health check endpoint
- ✅ Statistics dashboard endpoint

## Setup

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env if needed (default port is 3000)
```

### 3. Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check
```
GET /health
```
Returns server status.

### Upload Log
```
POST /api/logs
Content-Type: application/json

{
  "logData": { ... },
  "userInfo": {
    "userId": "optional-user-id",
    "email": "optional@email.com"
  }
}
```

### Get Statistics (Admin)
```
GET /api/stats
```
Returns count of logs and recent filenames.

### Get Specific Log (Admin)
```
GET /api/logs/:filename
```
Downloads a specific log file.

## Deployment Options

### Option 1: Deploy to Heroku (Free Tier)

1. Install Heroku CLI
2. Create a new Heroku app:
   ```bash
   heroku create textprompter-logs
   ```
3. Push to Heroku:
   ```bash
   git subtree push --prefix server heroku main
   ```

### Option 2: Deploy to Railway.app

1. Go to [Railway.app](https://railway.app)
2. Create new project from GitHub
3. Select the `server` directory
4. Railway will auto-deploy

### Option 3: Deploy to Render.com

1. Go to [Render.com](https://render.com)
2. Create new Web Service
3. Connect your GitHub repo
4. Set root directory to `server`
5. Build command: `npm install`
6. Start command: `npm start`

### Option 4: Deploy to Your Own VPS

```bash
# On your server
git clone <your-repo>
cd textprompter/server
npm install
npm install -g pm2
pm2 start server.js --name textprompter-logs
pm2 save
```

## Security Notes

- Logs are stored in the `logs/` directory (excluded from git)
- Consider adding authentication for production use
- Set up log rotation for long-term storage
- Add rate limiting to prevent abuse

## Data Privacy

⚠️ **Important**: This server collects user reading data. Make sure to:
- Add a privacy policy to your frontend
- Inform users that logs are being collected
- Comply with GDPR/CCPA if applicable
- Anonymize data where possible

## Viewing Collected Logs

All logs are stored as JSON files in the `server/logs/` directory. Each file contains:
- Session metadata
- Reading activity timeline
- Statistics (time spent, progress, etc.)
- Server metadata (timestamp, IP address)
