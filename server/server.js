const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, 'logs');
fs.mkdir(logsDir, { recursive: true }).catch(console.error);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'Text Prompter Log Server is running' });
});

// Endpoint to receive log files
app.post('/api/logs', async (req, res) => {
    try {
        const { logData, userInfo } = req.body;

        if (!logData) {
            return res.status(400).json({ error: 'No log data provided' });
        }

        // Generate unique filename with timestamp
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const userId = userInfo?.userId || 'anonymous';
        const filename = `log_${userId}_${timestamp}.json`;
        const filepath = path.join(logsDir, filename);

        // Add server-side metadata
        const enrichedLog = {
            ...logData,
            serverMetadata: {
                receivedAt: new Date().toISOString(),
                userInfo: userInfo || {},
                clientIP: req.ip || req.connection.remoteAddress
            }
        };

        // Save log file
        await fs.writeFile(filepath, JSON.stringify(enrichedLog, null, 2));

        console.log(`✅ Log saved: ${filename}`);
        
        res.status(201).json({ 
            success: true, 
            message: 'Log uploaded successfully',
            filename: filename
        });

    } catch (error) {
        console.error('Error saving log:', error);
        res.status(500).json({ 
            error: 'Failed to save log',
            details: error.message 
        });
    }
});

// Get statistics endpoint (optional - for admin dashboard)
app.get('/api/stats', async (req, res) => {
    try {
        const files = await fs.readdir(logsDir);
        const logFiles = files.filter(f => f.endsWith('.json'));
        
        res.json({
            totalLogs: logFiles.length,
            latestLogs: logFiles.slice(-10).reverse()
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to get statistics' });
    }
});

// Download specific log (optional - for admin)
app.get('/api/logs/:filename', async (req, res) => {
    try {
        const filename = req.params.filename;
        
        // Security: prevent directory traversal
        if (filename.includes('..') || filename.includes('/')) {
            return res.status(400).json({ error: 'Invalid filename' });
        }

        const filepath = path.join(logsDir, filename);
        const data = await fs.readFile(filepath, 'utf8');
        
        res.json(JSON.parse(data));
    } catch (error) {
        res.status(404).json({ error: 'Log not found' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Text Prompter Log Server running on port ${PORT}`);
    console.log(`📁 Logs directory: ${logsDir}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health`);
});
