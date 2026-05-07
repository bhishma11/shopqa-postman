const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Load environment variables
require('dotenv').config();

// Serve static files
app.use(express.static('portal'));

// API endpoint to get DeepSeek key (without exposing in browser)
app.get('/api/config', (req, res) => {
    res.json({
        deepseekApiKey: process.env.DEEPSEEK_API_KEY || ''
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    console.log(`DeepSeek API Key loaded: ${process.env.DEEPSEEK_API_KEY ? '✅ Yes' : '❌ No'}`);
});